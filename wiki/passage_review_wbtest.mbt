///|
async fn passage_test_request(
  root : String,
  body : Json,
  status~ : Int32 = 200,
) -> Json {
  let (actual, result) = review_operator_request(
    root, "POST", "/api/wiki/reviews/passages", body,
  )
  assert_eq(actual, status, msg=result.stringify())
  result
}

///|
async fn passage_test_commit(root : String, body : Json) -> Json {
  let preview = passage_test_request(root, body)
  guard body is Object(fields) else { fail("expected request") }
  fields["expected_digest"] = Json::string(
    review_operator_text(preview, "expected_digest"),
  )
  ignore(passage_test_request(root, body))
  assert_true(passage_test_request(root, body) is { "replayed": True, .. })
  preview
}

///|
async test "scoped correction follows explicit uses, retains history and refuses stale previews" {
  let root = @fs.realpath(@fs.tmpdir(prefix="book-passage-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let a = "wiki/sources/april.md"
  let b = "wiki/sources/july.md"
  let c = "wiki/concepts/checkout.md"
  let d = "wiki/concepts/lesson.md"
  let old = "Returns within 14 days."
  let sentence = "Return in 14 days."
  let revised = "Online orders from July have 30 days."
  for
    (page, body) in [
      (a, old),
      (b, revised),
      (c, sentence + "\n\nMy notes"),
      (d, "Ask about the return window."),
    ] {
    @fsx.write_to_file(
      root + "/" + page,
      "# Policy\n\n" + body + "\n",
      create=0o644,
    )
  }
  let first : Json = {
    "operation": "cite",
    "source": a,
    "target": c,
    "excerpt": old,
    "sentence": sentence,
    "scope": "online",
    "kind": "assertion",
    "relation": "supports",
    "owner": "local",
  }
  let pending = passage_test_request(root, first)
  assert_false(@fs.exists(root + "/.moonbook/passages.json"))
  guard first is Object(fields) else { fail("object") }
  fields["expected_digest"] = Json::string(
    review_operator_text(pending, "expected_digest"),
  )
  let other = @fs.realpath(@fs.tmpdir(prefix="book-other-"))
  defer @fs.rmdir(other, recursive=true)
  ignore(init_workspace(other))
  for page in [a, c] {
    @fsx.write_to_file(
      other + "/" + page,
      query_page_text(root, page),
      create=0o644,
    )
  }
  ignore(passage_test_request(other, first, status=409))
  ignore(passage_test_request(root, first))
  let id = read_passages(root).current()[0].id
  ignore(
    passage_test_commit(root, {
      "operation": "cite",
      "source": c,
      "target": d,
      "excerpt": sentence,
      "sentence": "Ask about the return window.",
      "scope": "training",
      "kind": "inference",
      "relation": "assumes",
      "owner": "external",
    }),
  )
  let impact = passage_test_request(root, {
    "operation": "impact",
    "source": a,
    "edition": b,
  })
  assert_true(
    impact
    is {
      "direct": Array([{ "status": String("changed"), .. }]),
      "downstream": Array([_]),
      ..
    },
  )
  let decision : Json = {
    "operation": "revise",
    "id": id,
    "reason": "July terms",
    "edition": b,
    "new_excerpt": revised,
    "replacement": revised,
  }
  let original = query_page_text(root, c)
  let preview = passage_test_request(root, decision)
  guard decision is Object(options) else { fail("object") }
  options["expected_digest"] = Json::string(
    review_operator_text(preview, "expected_digest"),
  )
  @fsx.write_to_file(root + "/" + c, original + "Another note\n")
  ignore(passage_test_request(root, decision, status=409))
  options.remove("expected_digest")
  ignore(passage_test_commit(root, decision))
  assert_eq(
    query_page_text(root, c),
    "# Policy\n\n" + revised + "\n\nMy notes\nAnother note\n",
  )
  let reopened = read_passages(root)
  assert_eq(reopened.events.length(), 4)
  assert_eq(reopened.events[0].entry.source.excerpt, old)
  assert_eq(reopened.events[3].entry.reason, "July terms")
  assert_eq(reopened.events[3].entry.action, "confirmed")
  ignore(
    passage_test_commit(root, {
      "operation": "outcome",
      "id": id,
      "reason": "Checkout matches the revised policy",
    }),
  )
  let revisit = passage_test_request(root, {
    "operation": "impact",
    "source": b,
    "edition": b,
  })
  assert_true(revisit is { "downstream": Array([_]), .. })
  assert_false(
    ToJson::to_json(generate_knowledge_bundle(root))
    .stringify()
    .contains("Checkout matches the revised policy"),
  )
  let external = reopened.events[1].entry.id
  ignore(
    passage_test_commit(root, {
      "operation": "defer",
      "id": external,
      "reason": "Need the training owner",
    }),
  )
  assert_eq(
    read_passages(root).events.last().unwrap().entry.source.excerpt,
    sentence,
  )
  let offer : Json = {
    "operation": "propose",
    "id": external,
    "reason": "Update exercise",
    "edition": c,
    "new_excerpt": revised,
    "replacement": "Check the July change.",
  }
  ignore(passage_test_commit(root, offer))
  assert_eq(
    read_passages(root)
    .dependencies()
    .iter()
    .find_first(e => e.id == external)
    .unwrap().source.excerpt,
    sentence,
  )
  let confirm : Json = { "operation": "confirm", "id": external }
  ignore(passage_test_request(root, confirm, status=409))
  assert_true(query_page_text(root, d).contains("Ask about"))
  @fsx.write_to_file(root + "/" + d, "# Policy\n\nCheck the July change.\n")
  ignore(passage_test_commit(root, confirm))
  assert_eq(
    read_passages(root).events.last().unwrap().entry.target.excerpt,
    "Check the July change.",
  )
}

///|
test "moved and ambiguous passages provide bounded candidate locations" {
  assert_eq(passage_locations("first\nnext\nfirst", "first"), [1, 3])
  assert_eq(passage_locations("中文\nnew\n中文", "中文"), [1, 3])
  assert_eq(passage_locations("abc", "missing").length(), 0)
}

///|
async test "keep is bound to both editions and only the chosen scope" {
  let root = @fs.realpath(@fs.tmpdir(prefix="book-scope-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let a = "wiki/sources/old.md"
  let b = "wiki/sources/new.md"
  let c = "wiki/concepts/desk.md"
  for
    (page, body) in [
      (a, "14 days"),
      (b, "14 days in store. 30 days online."),
      (c, "Use 14 days."),
    ] {
    @fsx.write_to_file(root + "/" + page, body, create=0o644)
  }
  let preview = passage_test_commit(root, {
    "operation": "cite",
    "source": a,
    "excerpt": "14 days",
    "target": c,
    "sentence": "Use 14 days.",
    "owner": "local",
    "scope": "store",
    "kind": "question",
    "relation": "contradicts",
  })
  guard preview is { "preview": { "id": String(id), .. }, .. } else {
    fail("missing preview")
  }
  let keep : Json = {
    "operation": "keep",
    "id": id,
    "reason": "In-store window unchanged",
    "edition": b,
    "new_excerpt": "14 days in store.",
  }
  let before = passage_test_request(root, keep)
  guard keep is Object(fields) else { fail("request") }
  fields["expected_digest"] = Json::string(
    review_operator_text(before, "expected_digest"),
  )
  @fsx.write_to_file(root + "/" + a, "14 days\nArchive")
  ignore(passage_test_request(root, keep, status=409))
  fields.remove("expected_digest")
  ignore(passage_test_commit(root, keep))
  assert_eq(query_page_text(root, c), "Use 14 days.")
  assert_eq(read_passages(root).current()[0].source.page, b)
  assert_true(
    passage_test_request(root, { "operation": "metadata", "source": a })
    is { "saved": False, .. },
  )
  assert_eq(query_page_text(root, a), "14 days\nArchive")
}

///|
async test "capture a repeated imported quotation and reattach a shared use after one edit" {
  let root = @fs.realpath(@fs.tmpdir(prefix="book-peers-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let a = "wiki/sources/april.md"
  let b = "wiki/sources/october.md"
  let c = "wiki/concepts/route.md"
  let sentence = "Visit Atlas."
  let quote = "Atlas is open."
  for name in ["April", "October"] {
    let raw = root + "/raw/" + name + ".md"
    @fsx.write_to_file(raw, "# " + name + "\n\n" + quote + "\n", create=0o644)
    ignore(ingest_source(root, raw))
  }
  let content = "# Route\n\nVisit Atlas.\nVisit Atlas.\n"
  @fsx.write_to_file(root + "/" + c, content, create=0o644)
  let impact = passage_test_request(root, {
    "operation": "impact",
    "source": a,
    "edition": b,
  })
  assert_true(
    impact
    is {
      "suggestions": Array([String("Atlas :: open")]),
      "direct": Array([]),
      ..
    },
  )
  let start = content.rev_find(sentence).unwrap().to_string()
  let ids = []
  for
    (source, scope) in [
      (a, "weekday"),
      (b, "weekend"),
      (b, "staff"),
      (a, "guest"),
    ] {
    let body : Json = {
      "operation": "cite",
      "source": source,
      "target": c,
      "sentence": sentence,
      "excerpt": quote,
      "scope": scope,
      "owner": "local",
      "kind": "inference",
      "relation": "supports",
      "sentence_offset": start,
      "sentence_snapshot": content,
    }
    guard body is Object(fields) else { fail("body") }
    fields["sentence_snapshot"] = Json::string("stale")
    ignore(passage_test_request(root, body, status=409))
    fields["sentence_snapshot"] = Json::string(content)
    let preview = passage_test_commit(root, body)
    guard preview is { "preview": { "id": String(id), .. }, .. } else {
      fail("preview")
    }
    ids.push(id)
  }
  let update : Json = {
    "operation": "revise",
    "id": ids[0],
    "reason": "Weekend rules differ",
    "edition": b,
    "new_excerpt": quote,
    "replacement": "Call Atlas.",
  }
  guard update is Object(fields) else { fail("request") }
  fields["peer_" + ids[2]] = Json::string("retain")
  fields["peer_" + ids[3]] = Json::string("retire")
  let choice = passage_test_commit(root, update)
  assert_true(choice is { "peers": Array([_, _, _]), .. })
  assert_eq(query_page_text(root, c), "# Route\n\nVisit Atlas.\nCall Atlas.\n")
  let ledger = read_passages(root)
  assert_eq(ledger.dependencies().length(), 2)
  assert_true(ledger.dependencies().all(e => e.target.excerpt == "Call Atlas."))
  assert_true(ledger.current().any(e => e.action == "unresolved"))
  assert_true(ledger.current().any(e => e.action == "retired"))
  assert_eq(ledger.events[1].entry.target.excerpt, sentence)
  ignore(
    passage_test_commit(root, {
      "operation": "repair",
      "id": ids[1],
      "replacement": "Call Atlas.",
      "reason": "Confirmed by phone",
    }),
  )
  assert_eq(read_passages(root).dependencies().length(), 3)
  @fsx.write_to_file(root + "/" + c, "Edited outside MoonBook.\n")
  ignore(
    passage_test_commit(root, {
      "operation": "repair",
      "id": ids[1],
      "replacement": "Edited outside MoonBook.",
      "reason": "Checked updated text",
    }),
  )
  assert_true(
    read_passages(root)
    .dependencies()
    .any(e => e.target.excerpt == "Edited outside MoonBook."),
  )
}

///|
test "original v1 anchors without offsets remain readable and require unique text" {
  let legacy : Json = {
    "page": "wiki/concepts/route.md",
    "excerpt": "Go.",
    "line": 1,
    "digest": "legacy",
    "revision": "legacy",
  }
  let anchor : PassageAnchor = @json.from_json(legacy)
  assert_eq(anchor.offset, None)
  assert_eq(current_passage(anchor, "Go.").offset, Some(0))
  let refused = try {
    ignore(current_passage(anchor, "Go. Go."))
    false
  } catch {
    _ => true
  }
  assert_true(refused)
}
