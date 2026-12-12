///|
async fn refund_case(root : String) -> String {
  ignore(init_workspace(root))
  let page = "wiki/concepts/checkout.md"
  let words = "Tell online customers to return their purchases within 14 days."
  @fsx.write_to_file(
    root + "/" + page,
    "# Checkout\n\n" + words + "\n",
    create=0o644,
  )
  for (month, days) in [("April", "14"), ("July", "30")] {
    let path = root + "/raw/" + month + ".md"
    @fsx.write_to_file(
      path,
      "# " +
      month +
      "\n\nThe online return window is " +
      days +
      " days.\nThe store return window is 14 days.\n",
      create=0o644,
    )
    ignore(ingest_source(root, path))
    if month == "April" {
      ignore(
        passage_test_commit(root, {
          "operation": "cite",
          "source": "wiki/sources/april.md",
          "target": page,
          "sentence": words,
          "excerpt": "The online return window is 14 days.",
          "kind": "assertion",
          "relation": "supports",
          "scope": "online orders",
          "owner": "local",
        }),
      )
    }
  }
  let items = list_pending_reviews(root)
  assert_eq(items.length(), 1)
  items[0].review_id
}

///|
async test "return window follows checkout and leaves store and unknown order dates alone" {
  let root = @fs.realpath(@fs.tmpdir(prefix="quantity-"))
  defer @fs.rmdir(root, recursive=true)
  let id = refund_case(root)
  for
    q in [
      "checkout", "online return window", "Can I return my June online order in July?",
    ] {
    let result = query_wiki(root, q)
    assert_true(
      result.answer.contains("Tell online customers") &&
      result.answer.contains("30 days"),
    )
    assert_true(
      result.decisions
      is [{ "scope_open": True, "comparisons": Array([_]), .. }],
    )
  }
  for q in ["store", "store return window"] {
    let result = query_wiki(root, q)
    assert_true(result.decisions.is_empty())
    assert_true(
      result.excerpts.any(e => e.excerpt.contains("store return window is 14")),
    )
  }
  let rejected = try {
    ignore(approve_review(root, id, disposition="replace"))
    false
  } catch {
    _ => true
  }
  assert_true(rejected)
  ignore(approve_review(root, id, reason="internal guidance"))
  let response = query_wiki(root, "checkout")
  assert_true(response.answer.contains("Applicability unresolved"))
  assert_false(response.answer.contains("internal guidance"))
  let register = review_operator_page(root, "synthesis/claims.md")
  assert_true(live_claim(register, "### online return window :: 14 days"))
}

///|
async test "only an explicit scoped replacement retires a comparable quantity" {
  for mode in ["coexist", "replace"] {
    let root = @fs.realpath(@fs.tmpdir(prefix="conditions-"))
    defer @fs.rmdir(root, recursive=true)
    let id = refund_case(root)
    let condition = if mode == "coexist" {
      "14 days for June orders, 30 days for July orders. Check unknown dates."
    } else {
      "30 days applies to all online orders including June."
    }
    ignore(approve_review(root, id, disposition=mode, condition~))
    let register = review_operator_page(root, "synthesis/claims.md")
    assert_eq(
      live_claim(register, "### online return window :: 14 days"),
      mode == "coexist",
    )
    assert_true(live_claim(register, "### store return window :: 14 days"))
    let response = query_wiki(root, "checkout")
    assert_true(response.answer.contains(condition))
    assert_true(response.decisions is [{ "scope_open": False, .. }])
  }
}

///|
test "quantities keep units, qualifiers and ambiguity" {
  let register = "### Test :: 14 days\n- Status: `active`\n"
  for predicate in ["30 hours", "30 days on weekends", "30", "thirty days"] {
    assert_true(
      comparable_quantity(register, {
        subject: "Test",
        predicate,
        confidence: "medium",
      })
      is None,
    )
  }
  assert_true(
    comparable_quantity(
      register + "### Test :: 28 days\n- Status: `approved`\n",
      { subject: "Test", predicate: "30 days", confidence: "medium", },
    )
    is None,
  )
}

///|
async test "a changed claim decision invalidates a proposed answer even with identical cited pages" {
  let root = @fs.realpath(@fs.tmpdir(prefix="claim-recheck-"))
  defer @fs.rmdir(root, recursive=true)
  let review = refund_case(root)
  let saved = question_dispatch(root, {
    "operation": "save",
    "question": "checkout",
  })
  let id = review_operator_text(saved, "id")
  let body : Json = {
    "operation": "propose",
    "id": id,
    "conclusion": "Compare notices",
    "scope": "Online orders",
    "next_check": "Transition clause",
    "uncertainty": "Order date or return date",
    "citations": ["wiki/sources/april.md", "wiki/sources/july.md"],
  }
  let preview = question_dispatch(root, body)
  guard body is Object(fields) else { fail("Expected proposal") }
  fields["expected_digest"] = Json::string(
    review_operator_text(preview, "expected_digest"),
  )
  let proposed = question_dispatch(root, body)
  ignore(
    approve_review(
      root,
      review,
      disposition="coexist",
      condition="July orders have 30 days. Check the order date.",
    ),
  )
  let failed = try {
    ignore(approve_review(root, review_operator_text(proposed, "review_id")))
    false
  } catch {
    _ => true
  }
  assert_true(failed)
  let comparison = question_dispatch(root, { "operation": "recheck", "id": id })
  assert_true(comparison is { "decisions_changed": True, .. })
  assert_true(
    read_question(root, id).answer.contains("Applicability unresolved"),
  )
  assert_true(
    review_operator_text(comparison, "now").contains("Check the order date"),
  )
}
