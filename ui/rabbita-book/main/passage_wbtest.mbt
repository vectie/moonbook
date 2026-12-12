///|
test "editing a preview removes its confirmation and stale responses cannot restore it" {
  let (draft, _) = passage_reduce(
    passage_initial(),
    EditField("reason", "July edition"),
  )
  let (checking, effects) = passage_reduce(draft, Preview("keep"))
  assert_true(effects is [PassageRequest(1, _)])
  let (ignored, _) = passage_reduce(
    checking,
    Received(0, Ok({ "expected_digest": "bad" })),
  )
  assert_eq(ignored.token, "")
  let (ready, _) = passage_reduce(
    checking,
    Received(1, Ok({ "expected_digest": "valid" })),
  )
  let (_, save) = passage_reduce(ready, Save("valid"))
  assert_true(
    save
    is [
      PassageRequest(
        2,
        {
          "reason": String("July edition"),
          "expected_digest": String("valid"),
          ..
        },
      ),
    ],
  )
  let (changed, _) = passage_reduce(
    ready,
    EditField("reason", "different scope"),
  )
  let (_, stale) = passage_reduce(changed, Save("valid"))
  assert_true(stale.is_empty())
}

///|
test "review panel distinguishes direct uses, downstream questions and escaped source text" {
  let entry : Json = {
    "source": {
      "page": "wiki/sources/policy.md",
      "excerpt": "<script>bad()</script>",
      "line": 2,
    },
    "target": {
      "page": "wiki/concepts/checkout.md",
      "excerpt": "Return in 14 days.",
    },
    "scope": "online",
    "owner": "local",
    "kind": "assertion",
    "relation": "supports",
  }
  let response : Json = {
    "coverage": "Explicit Book citations only",
    "diff": { "lines": [{ "kind": "add", "text": "July change" }] },
    "direct": [{ "entry": entry, "status": "changed", "candidate_lines": [] }],
    "downstream": [entry],
  }
  let panel = { ..passage_initial(), expanded: true, response, }
  let html = guided_book_panel({ ..wiki_review_test_ready(), passages: panel, })
  assert_true(html.contains("Direct uses"))
  assert_true(html.contains("Possible downstream uses"))
  assert_true(html.contains("July change"))
  assert_true(html.contains("Research · inspect disagreement"))
  assert_false(html.contains("<script>bad()"))
  assert_true(html.contains("Return in 14 days."))
}

///|
test "choosing a different source clears the prior decision target" {
  let entry : Json = {
    "id": "A",
    "source": { "page": "one" },
    "target": { "page": "two" },
  }
  let (selected, _) = passage_reduce(passage_initial(), InspectUse(entry))
  assert_eq(selected.fields.get("id"), Some("A"))
  let (changed, _) = passage_reduce(selected, EditField("source", "other"))
  assert_eq(changed.fields.get("id"), None)
}

///|
test "capture preserves the exact selected range and manual edits detach its snapshot" {
  let page = collection_test_page(content="Atlas\r\n海风 Atlas")
  let (captured, _) = passage_reduce(
    passage_initial(),
    Capture("source", page, 10, 15),
  )
  assert_eq(captured.fields.get("excerpt"), Some("Atlas"))
  assert_eq(captured.fields.get("excerpt_offset"), Some("10"))
  assert_eq(captured.fields.get("excerpt_snapshot"), Some(page.content))
  let (edited, _) = passage_reduce(captured, EditField("excerpt", "海风"))
  assert_eq(edited.fields.get("excerpt_snapshot"), None)
  let (invalid, _) = passage_reduce(edited, Capture("target", page, -1, 0))
  assert_true(invalid.error is Some(_))
}

///|
test "shared choices require a fresh preview and stay visible" {
  let response : Json = {
    "preview": {},
    "peers": [
      { "id": "abc", "source": { "excerpt": "Counter hours" }, "scope": "desk" },
    ],
  }
  let initial = {
    ..passage_initial(),
    expanded: true,
    operation: "revise",
    response,
    token: "old",
  }
  let (changed, _) = passage_reduce(initial, EditField("peer_abc", "retain"))
  assert_eq(changed.token, "")
  assert_true(passage_reduce(changed, Save("old")).1.is_empty())
  let html = guided_book_panel({
    ..wiki_review_test_ready(),
    passages: changed,
  })
  assert_true(html.contains("Counter hours"))
  assert_true(html.contains("Preview updated choices"))
  let (_, effects) = passage_reduce(changed, Preview("revise"))
  assert_true(
    effects is [PassageRequest(_, { "peer_abc": String("retain"), .. })],
  )
}

///|
test "check history distinguishes attempted verified and changed timestamps" {
  let response : Json = {
    "schema": "moonbook.watch-status.v1",
    "checks": 2,
    "baseline_digest": "sha256:example",
    "last_attempt": {
      "time": "1660000000000",
      "decision": "failed",
      "verification": "mismatch",
    },
    "last_verified": null,
    "last_knowledge_change": null,
  }
  let panel = { ..passage_initial(), expanded: true, response, }
  let html = guided_book_panel({ ..wiki_review_test_ready(), passages: panel, })
  assert_true(html.contains("failed · baseline mismatch"))
  assert_true(html.contains("Last check against a matching baseline"))
  assert_true(html.contains("No record"))
}
