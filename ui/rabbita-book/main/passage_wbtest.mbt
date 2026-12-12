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
