///|
test "a saved question can be rechecked without copying private notes into a dated answer" {
  let search = search_test_result()
  let (saving, effects) = question_reduce(question_initial(), Remember(search))
  assert_true(
    effects
    is [
      QuestionRequest(
        _,
        { "question": String("Lunar"), "operation": String("save"), .. },
      ),
    ],
  )
  let snapshot : Json = {
    "question": "Lunar",
    "page": 0,
    "captured_at": "1797081667295",
    "answer": "Earlier reading",
    "revisions": { "wiki/sources/notice.md": "sha256:original" },
    "decisions": [
      {
        "public_summary": "Check the effective date",
        "summary": "Private historical sentence",
        "status": "pending",
        "review_id": "notice",
        "reason": "private note",
      },
    ],
  }
  let saved = question_reduce(
      saving,
      Answered(saving.sequence, Ok({ "id": "one", "snapshot": snapshot })),
    ).0
  let checking = question_reduce(saved, Recheck("one")).0
  assert_true(
    question_reduce(checking, Answered(saving.sequence, Err("late"))).0.busy,
  )
  let ready = question_reduce(
      checking,
      Answered(
        checking.sequence,
        Ok({
          "snapshot": snapshot,
          "id": "one",
          "now": "New evidence",
          "changed": ["wiki/sources/notice.md"],
          "decisions_changed": true,
        }),
      ),
    ).0
  let html = book_test_render_component(
    test_pure_component(model=ready, update=fn(_msg : Msg, old) { old }, view=fn(
      emit,
      model,
    ) {
      question_panel(emit, model, search_test_ready())
    }),
  )
  for
    label in [
      "New evidence", "Earlier reading", "Download this snapshot", "Decision context changed",
      "Preview answer",
    ] {
    assert_true(html.contains(label))
  }
  let brief = question_brief(snapshot)
  assert_true(
    brief.contains("pending") && brief.contains("Check the effective date"),
  )
  assert_false(
    brief.contains("private note") || brief.contains("Private historical"),
  )
}

///|
test "an edited proposal invalidates its previous preview" {
  let active = { ..question_initial(), record: { "id": "one" }, }
  let chosen = question_reduce(active, Cite("wiki/sources/a.md")).0
  let preview = question_reduce(chosen, Propose("")).0
  let ready = question_reduce(
      preview,
      Answered(preview.sequence, Ok({ "expected_digest": "token" })),
    ).0
  let (_, send) = question_reduce(ready, Propose("token"))
  assert_true(
    send
    is [
      QuestionRequest(
        _,
        {
          "citations": Array([String("wiki/sources/a.md")]),
          "expected_digest": String("token"),
          ..
        },
      ),
    ],
  )
  let changed = question_reduce(ready, Draft("scope", "Only in July")).0
  assert_true(question_reduce(changed, Propose("token")).1.is_empty())
}

///|
test "a shared change opens the exact citation and a scoped approval requires public wording" {
  let item : Json = {
    "source": "wiki/sources/a.md",
    "edition": "wiki/sources/b.md",
    "id": "use",
  }
  let pending = passage_reduce(passage_initial(), CompareUse(item)).0
  let response : Json = {
    "before": "wiki/sources/a.md",
    "direct": [
      {
        "entry": {
          "id": "use",
          "source": { "page": "wiki/sources/a.md", "excerpt": "14 days" },
          "target": {
            "page": "wiki/concepts/checkout.md",
            "excerpt": "Old rule",
          },
        },
      },
    ],
  }
  let loaded = passage_reduce(pending, Received(pending.sequence, Ok(response))).0
  assert_eq(loaded.fields["sentence"], "Old rule")
  assert_eq(loaded.fields["edition"], "wiki/sources/b.md")
  let choice = { ..wiki_review_test_choice(), disposition: "unresolved", }
  let ready = wiki_review_reduce(wiki_review_test_ready(), Prepare(choice)).0
  let replace = wiki_review_reduce(ready, ScopeMode("replace")).0
  assert_false(
    wiki_review_choice_is_current(replace, replace.confirmation.unwrap()),
  )
  let scoped = wiki_review_reduce(replace, ScopeText("Online from July")).0
  let confirmed = scoped.confirmation.unwrap()
  assert_true(wiki_review_choice_is_current(scoped, confirmed))
  assert_true(
    wiki_review_resolve_body(confirmed)
    is {
      "condition": String("Online from July"),
      "disposition": String("replace"),
      ..
    },
  )
}
