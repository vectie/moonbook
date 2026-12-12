///|
async test "remembering a question leaves the book, memory, and baseline alone" {
  let root = @fs.realpath(@fs.tmpdir(prefix="reading-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let path = root + "/wiki/concepts/checkout.md"
  let text = "# Checkout\n\nAsk for the order date.\n"
  @fsx.write_to_file(path, text, create=0o644)
  let baseline = watch_baseline(root)
  let memory = @fsx.read_file(root + "/keeper/MEMORY.md")
  for question in ["checkout", "checkout", "zephyrcabbage"] {
    let result = query_wiki(root, question, save=true)
    assert_true(result.saved_page is Some(_))
    assert_true(result.related_pages.is_empty())
  }
  assert_eq(watch_baseline(root), baseline)
  assert_eq(@fsx.read_file(path), text)
  assert_eq(@fsx.read_file(root + "/keeper/MEMORY.md"), memory)
  assert_true(list_pending_reviews(root).is_empty())
  let listing = question_dispatch(root, { "operation": "list" })
  guard listing is { "items": Array(items), .. } else {
    fail("Expected question list")
  }
  assert_true(items.length() >= 2)
  let watch = persist_result_payload(
    root,
    watch_fixture("after-save", "no_change", baseline),
  )
  assert_false(watch.review_queued)
  assert_true(
    contradiction_findings({
      "wiki/queries/old.md": "> Example is old.\n> Example is new.",
    }).is_empty(),
  )
}

///|
async test "two proposals resolve independently, selected evidence is rechecked, and captures survive" {
  let root = @fs.realpath(@fs.tmpdir(prefix="answer-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let path = "wiki/concepts/checkout.md"
  @fsx.write_to_file(
    root + "/" + path,
    "# Checkout\n\nAsk for the order date.\n",
    create=0o644,
  )
  let saved = question_dispatch(root, {
    "operation": "save",
    "question": "checkout",
  })
  let id = review_operator_text(saved, "id")
  let keys = []
  for conclusion in ["Ask first", "Second proposal", "Check the window"] {
    let body : Json = {
      "operation": "propose",
      "id": id,
      "conclusion": conclusion,
      "citations": [path],
      "scope": "Online orders",
      "next_check": "July notice",
      "uncertainty": "Effective date",
    }
    let preview = question_dispatch(root, body)
    let key = review_operator_text(preview, "expected_digest")
    guard body is Object(fields) else { fail("Expected object") }
    fields["expected_digest"] = Json::string(key)
    assert_true(question_dispatch(root, body) is { "queued": True, .. })
    assert_true(question_dispatch(root, body) is { "replayed": True, .. })
    keys.push(key)
  }
  assert_eq(list_pending_reviews(root).length(), 3)
  ignore(approve_review(root, keys[0], reason="Private memo"))
  ignore(reject_review(root, keys[1]))
  let answer = query_wiki(root, "checkout").answer
  assert_true(answer.contains("Ask first"))
  assert_false(answer.contains("Private memo"))
  let overview = @fsx.read_file(root + "/wiki/synthesis/overview.md")
  assert_true(overview.contains("Ask first") && overview.contains(path))
  assert_false(
    overview.contains("strongest matches") || overview.contains("Private memo"),
  )
  @fsx.write_to_file(
    root + "/" + path,
    "# Checkout\n\nJuly policy applies.\n",
    create=0o644,
  )
  let refused = try {
    ignore(approve_review(root, keys[2]))
    false
  } catch {
    _ => true
  }
  assert_true(refused)
  assert_eq(list_pending_reviews(root).length(), 1)
  let compared = question_dispatch(root, { "operation": "recheck", "id": id })
  assert_true(
    compared is { "changed": Array([String("wiki/concepts/checkout.md")]), .. },
  )
  assert_true(read_question(root, id).answer.contains("Ask for the order date"))
  assert_true(review_operator_text(compared, "now").contains("Recheck changed"))
}
