///|
async fn Suite::diff(
  self : Suite,
  name : String,
  before : String,
  after : String,
  roots? : Array[String],
  cwd? : String,
) -> (Int32, Int32) {
  let args = [
    "wiki",
    self.action,
    ..roots.unwrap_or([self.book]),
    before,
    after,
    "--json",
  ]
  let result = @json.parse(self.call(name, args, cwd?))
  assert_eq(str(result, "schema"), "moonbook.wiki-page-comparison.v1")
  let left = self.check_page(field(result, "before"), before)
  let right = self.check_page(field(result, "after"), after)
  let old = StringBuilder()
  let current = StringBuilder()
  let mut old_line = 0
  let mut new_line = 0
  let mut adds = 0
  let mut removes = 0
  let diff = field(result, "diff")
  let lines = rows(diff, "lines")
  if left == "" && right == "" {
    assert_true(lines.is_empty())
  }
  for line in lines {
    let kind = str(line, "kind")
    let text = str(line, "text")
    if kind != "add" {
      old.write_string(text)
      old_line += 1
      assert_eq(field(line, "before_line"), ToJson::to_json(old_line))
    } else {
      adds += 1
      assert_false(fields(line).contains("before_line"))
    }
    if kind != "remove" {
      current.write_string(text)
      new_line += 1
      assert_eq(field(line, "after_line"), ToJson::to_json(new_line))
    } else {
      removes += 1
      assert_false(fields(line).contains("after_line"))
    }
  }
  assert_eq(old.to_string(), left)
  assert_eq(current.to_string(), right)
  assert_eq(field(diff, "added"), ToJson::to_json(adds))
  assert_eq(field(diff, "removed"), ToJson::to_json(removes))
  if name == "compare-imported" {
    assert_true(
      lines.any(row => {
        str(row, "kind") == "add" && str(row, "text").contains("30 days")
      }),
    )
    assert_true(
      lines.any(row => {
        str(row, "kind") == "remove" && str(row, "text").contains("14 days")
      }),
    )
  }
  (adds, removes)
}

///|
async fn compare(s : Suite) -> Unit {
  let original = "# Aurora refund policy\nWindow: 14 days\nContact support\n"
  let first = s.ingest("before", "policy-before.md", original)
  let second = s.ingest(
    "after", "policy-after.md", "# Aurora refund policy\nWindow: 30 days\nKeep receipt\nContact support\n東京 🌙\n",
  )
  assert_true(
    s
    .call("query", ["wiki", "query", s.book, "Aurora refund policy"])
    .contains("Aurora"),
  )
  s.fixtures(
    {
      "one.md": "a\r\nb\n",
      "two.md": "a\nb\n",
      "empty.md": "",
      "large.md": "x".repeat(262145),
      "many.md": "x\n".repeat(1001),
      "final.md": "a",
      "final-lf.md": "a\n",
      "control.md": "<script>alert(1)</script>\u001b[31m\n",
    },
    "policy-before.md",
  )
  let prior = snapshot(s.book)
  let (adds, removes) = s.diff("compare-imported", first, second)
  assert_true(adds >= 3 && removes >= 1)
  s.diff("reverse", second, first) |> ignore
  assert_eq(s.diff("same", first, first), (0, 0))
  s.diff("implicit-root", first, second, roots=[], cwd=s.book) |> ignore
  s.diff("dot-root", first, second, roots=["."], cwd=s.book) |> ignore
  let base = "wiki/concepts/"
  assert_eq(s.diff("newline-change", base + "one.md", base + "two.md"), (1, 1))
  assert_eq(
    s.diff("final-newline", base + "final.md", base + "final-lf.md"),
    (1, 1),
  )
  s.diff("empty", base + "empty.md", base + "empty.md") |> ignore
  let control = s.call("text-control", [
    "wiki",
    s.action,
    s.book,
    base + "empty.md",
    base + "control.md",
  ])
  assert_true(!control.contains("\u001b") && control.contains("\\u001b"))
  assert_true(
    s
    .call("text", ["wiki", s.action, s.book, first, second])
    .contains("Metadata before:"),
  )
  let path = s.out + "/policy-before.md"
  s.reject_paths(first, [
    ("traversal", "wiki/../policy-before.md"),
    ("absolute", path),
    ("symlink", base + "outside.md"),
    ("missing", base + "missing.md"),
    ("excluded", "wiki/Home.md"),
    ("too-large", base + "large.md"),
    ("too-many-lines", base + "many.md"),
  ])
  s.call("bad-arguments", ["wiki", s.action], reject=true) |> ignore
  assert_true(snapshot(s.book) == prior)
  assert_eq(@fs.read_file(path).binary(), @utf8.encode(original))
  receipt(s.out, "receipt", {
    "result": "PASS",
    "calls": ToJson::to_json(s.calls),
    "source_citations": ToJson::to_json([first, second]),
    "book_before_and_after_sha256": ToJson::to_json(prior),
    "checks": [
      "ordinary ingest/query/comparison", "both-sides reconstruction", "line provenance",
      "reverse/identical/empty", "absolute/dot/implicit roots", "Unicode", "CRLF/final newline",
      "terminal controls quoted", "path refusals", "size bounds", "entire book unchanged",
    ],
  })
  println("PASS \{s.calls.length()} native invocations")
}
