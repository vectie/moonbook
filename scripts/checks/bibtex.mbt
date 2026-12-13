///|
fn frontmatter(text : String) -> (Map[String, String], String) raise {
  guard text.split_once("\n---\n") is Some((meta, body)) else {
    fail("Missing source metadata")
  }
  let attrs : Map[String, String] = Map([])
  for row in meta.split("\n") {
    if row.split_once(":") is Some((key, value)) {
      attrs[key.to_owned()] = value.to_owned()
    }
  }
  (attrs, body.to_owned())
}

///|
fn changes(
  before : Map[String, String],
  after : Map[String, String],
) -> Array[Json] raise {
  assert_eq(before.length(), after.length())
  let result : Array[Json] = []
  for path, old in before {
    guard after.get(path) is Some(current) else { fail("Lost source " + path) }
    if current == old {
      continue
    }
    if path.has_prefix("wiki/sources/bibtex-") {
      let (left, body) = frontmatter(old)
      let (right, revised) = frontmatter(current)
      assert_eq(body, revised)
      assert_eq(left.length(), right.length())
      let changed = []
      for name, value in left {
        assert_true(right.contains(name))
        if right[name] != value {
          assert_true(name == "tags" || name == "updated_at")
          changed.push(name)
        }
      }
      result.push({
        "path": ToJson::to_json(path),
        "changed_metadata_fields": ToJson::to_json(changed),
      })
    } else {
      assert_eq(path, "wiki/synthesis/map.md")
      result.push({
        "path": ToJson::to_json(path),
        "generated_coverage_map_refreshed": true,
      })
    }
  }
  result
}

///|
async fn bibtex(s : Suite, fixture : String) -> Unit {
  let raw = @utf8.encode(
    "\ufeff" + @fs.read_file(fixture).text().replace_all(old="\n", new="\r\n"),
  )
  @fs.write_file(s.book + "/library.bib", raw, create_mode=CreateNew)
  let imports : Array[Json] = []
  let sources : Set[String] = Set([])
  let citations : Set[String] = Set([])
  for i, prefix in [[], ["."], [s.book]] {
    let args = ["wiki", s.action, ..prefix, "library.bib"]
    let imported = @json.parse(
      s.call("import-\{i}", args, cwd=if i == 2 { s.out } else { s.book }),
    )
    let refs = rows(imported, "references")
    assert_eq(refs.length(), 2)
    assert_eq(str(refs[0], "citation_key"), "Aurora2026")
    let path = str(imported, "raw_path")
    assert_eq(@fs.read_file(path).binary(), raw)
    sources.insert(path)
    citations.insert(str(refs[0], "citation"))
    imports.push(imported)
    // Repeat imports can crowd the CLI's first three query hits.
    if i == 0 {
      for
        j, (term, expected) in [
          ("guided setup", 0),
          ("capacity counterstudy", 1),
          ("Aurora2026", 0),
          ("跨团队复盘", 0),
        ] {
        let query = s.call("query-\{j}", ["wiki", "query", s.book, term])
        assert_true(query.contains(str(refs[expected], "citation")))
      }
    }
  }
  assert_eq(sources.length(), 3)
  assert_eq(citations.length(), 3)
  receipt(s.out, "cli-import-results", ToJson::to_json(imports))
  let before = snapshot(s.book, path="wiki", contents=true)
  let raw_before = snapshot(s.book, path="raw")
  s.call("build", ["build", s.book]) |> ignore
  for i, reference in rows(imports[0], "references") {
    guard str(reference, "citation").strip_prefix("wiki/") is Some(name) &&
      name.strip_suffix(".md") is Some(path) else {
      fail("Expected wiki source")
    }
    let html = @fs.read_file(s.book + "/book/" + path.to_owned() + ".html").text()
    assert_true(html.contains(str(reference, "citation_key")))
    assert_true(html.contains("Supplied reference metadata and abstract"))
    assert_false(html.contains("<script>unsafe()</script>"))
    assert_true(
      html.contains(
        if i == 0 {
          "Eight teams completed guided setup."
        } else {
          "Only five teams received follow-up support."
        },
      ),
    )
  }
  let after = snapshot(s.book, path="wiki", contents=true)
  receipt(
    s.out,
    "inherited-build-normalization",
    ToJson::to_json(changes(before, after)),
  )
  assert_true(snapshot(s.book, path="raw") == raw_before)
  let digests = snapshot(s.book, path="wiki")
  assert_eq(@fs.read_file(s.book + "/library.bib").binary(), raw)
  let bad = b"@article{ok,title={Good}}\n@article{bad,title={Unclosed}"
  @fs.write_file(s.book + "/bad.bib", bad, create_mode=CreateNew)
  let failure = s.call(
    "malformed",
    ["wiki", s.action, "bad.bib"],
    cwd=s.book,
    reject=true,
  )
  assert_true(
    failure.contains("original retained at") && failure.contains("BibTeX line"),
  )
  assert_eq(
    @fs.read_file(s.book + "/raw/imported/references-3.bib").binary(),
    bad,
  )
  assert_true(snapshot(s.book, path="wiki") == digests)
  let result : Json = {
    "cli_forms": ["omitted", "dot", "absolute"],
    "references_per_import": 2,
    "query_terms": 4,
    "static_render_verified": true,
    "reference_bodies_and_raw_bytes_preserved": true,
    "inherited_source_metadata_normalization_recorded": true,
    "malformed_later_entry_retained_without_partial_pages": true,
    "original_sha256": ToJson::to_json(sha(raw)),
  }
  receipt(s.out, "cli-smoke-receipt", result)
  println(result.stringify(indent=2))
}
