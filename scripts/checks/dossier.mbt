///|
async fn Suite::pages(
  self : Suite,
  name : String,
  selected : Array[String],
  dot~ : Bool = false,
) -> Array[Json] {
  let root = if dot { "." } else { self.book }
  let cwd = if dot { self.book } else { self.out }
  let result = @json.parse(
    self.call(name, ["wiki", self.action, root, ..selected, "--json"], cwd~),
  )
  assert_eq(str(result, "schema"), "moonbook.wiki-page-dossier.v1")
  let pages = rows(result, "pages")
  assert_eq(pages.length(), selected.length())
  for i, page in pages {
    assert_eq(str(page, "content"), self.check_page(page, selected[i]))
  }
  pages
}

///|
fn check_fences(markdown : String) -> Unit raise {
  assert_true(markdown.contains("``````text\n"))
  assert_false(markdown.contains("UNSELECTED_PRIVATE_SENTINEL"))
  let mut fence = ""
  for row in markdown.split("\n") {
    let line = row.trim_end(chars="\r")
    if fence == "" &&
      line.strip_suffix("text") is Some(ticks) &&
      ticks.length() >= 3 &&
      ticks.trim(chars="`").is_empty() {
      fence = ticks.to_owned()
    } else if fence != "" && line == fence[:] {
      fence = ""
    } else if line.contains("<img") || line.contains("<script>") {
      assert_true(fence != "")
    }
  }
  assert_eq(fence, "")
}

///|
async fn dossier(s : Suite) -> Unit {
  let first = s.ingest(
    "policy", "policy.md", "# Travel policy\nKeep receipts\n",
  )
  let second = s.ingest(
    "handbook", "handbook.md", "# New hire handbook\nWelcome 東京 🌙\n",
  )
  s.call("discover", ["wiki", "query", s.book, "Travel policy"]) |> ignore
  let status = "s".repeat(191)
  let fixtures : Map[String, String] = {
    "literal.md": "---\nstatus: <img src=x onerror=alert(1)>\n---\n# raw\n`````\n<script>bad()</script>\r\nfinal 🌙",
    "empty.md": "",
    "private.md": "UNSELECTED_PRIVATE_SENTINEL",
    "oversize.md": "x".repeat(262145),
    "long-status.md": "---\nstatus: " + status + "\n---\nBody\n",
    "crlf-status.md": "---\r\nstatus: pending review  \r\n---\r\nBody\r\n",
  }
  let base = "wiki/concepts/"
  let large = Array::makei(5, i => "large\{i}.md")
  for name in large {
    fixtures[name] = "a".repeat(262144)
  }
  s.fixtures(fixtures, "policy.md")
  let prior = snapshot(s.book)
  s.pages("selected-imports", [first, second]) |> ignore
  s.pages("reversed", [second, first]) |> ignore
  s.pages("dot-root", [first, second], dot=true) |> ignore
  let selected = [base + "literal.md", base + "empty.md"]
  let pages = s.pages("exact-content", selected)
  assert_true(str(pages[0], "metadata_status").has_prefix("<img"))
  check_fences(s.call("markdown", ["wiki", s.action, s.book, ..selected]))
  let metadata = s.pages("full-metadata", [
    base + "long-status.md",
    base + "crlf-status.md",
  ])
  assert_eq(str(metadata[0], "metadata_status"), status)
  assert_eq(str(metadata[1], "metadata_status"), "pending review  ")
  let paths = large.map(name => base + name)
  s.pages("single-boundary", [paths[0]]) |> ignore
  s.pages("aggregate-boundary", paths[:4].to_owned()) |> ignore
  s.reject_paths(first, [
    ("traversal", "wiki/../policy.md"),
    ("absolute", s.out + "/policy.md"),
    ("symlink", base + "outside.md"),
    ("missing", base + "missing.md"),
    ("excluded", "wiki/Home.md"),
    ("size", base + "oversize.md"),
    ("duplicate", first),
  ])
  let absent = Array::makei(33, i => base + "absent\{i}.md")
  for
    (name, items) in [
      ("aggregate-limit", paths),
      ("page-count-limit", absent),
      ("empty-selection", []),
    ] {
    s.call(name, ["wiki", s.action, s.book, ..items, "--json"], reject=true)
    |> ignore
  }
  s.call("no-args", ["wiki", s.action], reject=true) |> ignore
  assert_true(snapshot(s.book) == prior)
  receipt(s.out, "receipt", {
    "result": "PASS",
    "calls": ToJson::to_json(s.calls),
    "book_unchanged": ToJson::to_json(prior),
    "checks": [
      "import/query/select/export", "exact content/hash/order", "Unicode/CRLF/no-final-newline/empty",
      "literal Markdown including malicious metadata/fences", "unselected scope excluded",
      "all-or-error", "duplicates/path/size/count rejection", "read-only entire Book",
    ],
  })
  println("PASS \{s.calls.length()} native CLI invocations")
}
