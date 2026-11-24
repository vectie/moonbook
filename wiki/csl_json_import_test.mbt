///|
async test "CSL JSON import supports searchable reference pages and exact source retention" {
  let root = @fs.tmpdir(prefix="moonbook-csl-")
  ignore(@wiki.init_workspace(root))
  let text =
    #|[
    #| {"id":"aurora-26","type":"article-journal","title":"Aurora onboarding 跨团队",
    #|  "author":[{"family":"Rivera","given":"Ana"},{"literal":"Synthetic Research Group"}],
    #|  "issued":{"date-parts":[[2026,10,20]],"season":4},
    #|  "DOI":"10.0000/synthetic.aurora","URL":"https://example.invalid/aurora",
    #|  "abstract":"Eight teams completed guided setup. ``` <script>inert()</script>",
    #|  "custom":{"nested":["preserved detail",{"outcome":"provisional"}]}},
    #| {"id":42,"type":"report","title":"Capacity counterstudy",
    #|  "author":[{"family":"Chen","given":"Li"}],
    #|  "issued":{"date-parts":[[2025],[2026]],"circa":true},
    #|  "abstract":"Only five teams received follow-up support."}
    #|]
  let bytes = @utf8.encode("\u{FEFF}" + text.replace_all(old="\n", new="\r\n"))
  let input = root + "/library.json"
  @fsx.write_bytes(input, bytes, create=0o644)
  let imported = @wiki.import_csl_json(root, input)
  assert_eq(imported.references.length(), 2)
  assert_eq(imported.references[0].reference_id, "aurora-26")
  assert_eq(imported.references[1].reference_id, "42")
  assert_eq(@fsx.read_bytes(imported.raw_path), bytes)
  let first = imported.references[0]
  let second = imported.references[1]
  for
    (term, reference) in [
      ("Rivera", first),
      ("guided setup", first),
      ("跨团队", first),
      ("preserved detail", first),
      ("follow-up support", second),
    ] {
    assert_true(
      @wiki.query_wiki(root, term).citations.contains(reference.citation),
      msg=term,
    )
  }
  let page = @fsx.read_file(first.page_path)
  assert_true(page.contains("````text\n"))
  assert_true(page.contains("date-parts"))
  assert_true(page.contains("synthetic.aurora"))
  assert_true(page.contains("provisional"))
  assert_false(page.contains("Only five teams"))
  let repeated = @wiki.import_csl_json(root, input)
  assert_false(repeated.raw_path == imported.raw_path)
  assert_false(repeated.references[0].page_path == first.page_path)
  assert_eq(@fsx.read_file(first.page_path), page)
}

///|
async test "CSL JSON malformed later reference retains input without partial pages" {
  let root = @fs.tmpdir(prefix="moonbook-csl-invalid-")
  ignore(@wiki.init_workspace(root))
  let before = @fsx.list_directory(root + "/wiki/sources")
  let summary = @fsx.read_file(root + "/wiki/SUMMARY.md")
  let index = @fsx.read_file(root + "/wiki/index.md")
  let raw = "[{\"id\":\"good\",\"type\":\"report\",\"title\":\"Good\"},{\"id\":\"bad\",\"type\":\"report\"}]"
  let input = root + "/bad.json"
  @fsx.write_to_file(input, raw, create=0o644)
  try @wiki.import_csl_json(root, input) catch {
    error => {
      assert_true("\{error}".contains("original retained at"))
      assert_true("\{error}".contains("record 2"))
    }
  } noraise {
    _ => fail("expected missing title failure")
  }
  assert_eq(@fsx.read_file(root + "/raw/imported/references.csl.json"), raw)
  assert_eq(@fsx.list_directory(root + "/wiki/sources"), before)
  assert_eq(@fsx.read_file(root + "/wiki/SUMMARY.md"), summary)
  assert_eq(@fsx.read_file(root + "/wiki/index.md"), index)
}
