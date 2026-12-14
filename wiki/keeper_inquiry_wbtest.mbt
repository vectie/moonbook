///|
test "taste may reverse priorities without rewriting weights, or decline to act" {
  let a : InquiryAnalysis = {
    quote: "sample",
    lesson: "compare arrivals",
    verdict: "first",
    reason: "why",
    outcome: "arrival",
    variables: [
      { name: "timing", effect: "earlier", contrast: "before", importance: 8, },
      { name: "route", effect: "shorter", contrast: "distance", importance: 7, },
    ],
  }
  let b : InquiryBasis = {
    book_id: "a",
    source: "raw/log",
    extent: 2,
    sha256: "fixture",
    result_id: "origin",
    parent: "",
    route: "r",
    analysis: a,
  }
  let r : InquiryReading = {
    quote: "sample",
    verdict: "first",
    reason: "why",
    hypothesis: "door was shut",
    interest: "timing",
    question: "when?",
    experiment: "record time",
    refutation: "open",
    taste: "small comparisons",
    intuition: "time first",
    switch_if: "switch if the route is blocked",
    adjustments: [0, 0],
    choice: 1,
    action: "check",
    disposition: "act",
  }
  let first = inquiry_transition(
    { basis: b, reading: r, },
    None,
    "a sample",
    "ev",
    "digest",
  )
  let next : InquiryInput = {
    basis: {
      ..b,
      parent: "origin",
      result_id: "next",
      analysis: { ..a, verdict: "reject", },
    },
    reading: {
      ..r,
      interest: "alternative",
      hypothesis: "wrong street",
      verdict: "reject",
      adjustments: [-1, 1],
      choice: 2,
      disposition: "decline",
    },
  }
  let retired = inquiry_transition(next, Some(first), "sample", "ev2", "digest")
  assert_eq(retired.priorities, [7, 8])
  assert_eq(retired.input.basis.analysis.variables[0].importance, 8)
  assert_eq(retired.input.reading.disposition, "decline")
  assert_eq(retired.compared_to, r.hypothesis)
  for
    bad in [
      { ..next, basis: b, },
      { ..next, basis: { ..next.basis, route: "other", }, },
      { ..next, reading: { ..next.reading, quote: "old", }, },
      { ..next, reading: { ..next.reading, hypothesis: r.hypothesis, }, },
      { ..next, reading: { ..next.reading, choice: 1, }, },
      { ..next, reading: { ..next.reading, adjustments: [0], }, },
      { ..next, reading: { ..next.reading, taste: "", }, },
      { ..next, reading: { ..next.reading, disposition: "publish", }, },
    ] {
    try inquiry_transition(bad, Some(first), "sample", "ev", "digest") catch {
      _ => ()
    } noraise {
      _ => fail("Invalid update")
    }
  }
  let memory : InquiryMemory = {
    contract: "test",
    book_id: "a",
    source: b.source,
    revisions: 1,
    episodes: [first],
  }
  let p = inquiry_choice_context(next.basis, memory, "sample").stringify()
  let learned = { ..memory, revisions: 2, episodes: [first, retired], }
  assert_true(
    inquiry_state(learned)
    is {
      "tendencies": {
        "observations": 2,
        "act": 1,
        "decline": 1,
        "challenged": 1,
        "explored_lower_weight": 1,
        "explorations_checked": 0,
        ..
      },
      "mood": { "confidence": -8, "curiosity": 8, "frustration": 8, .. },
      ..
    },
  )
  assert_true(
    inquiry_choice_context(next.basis, memory, "sample")
    is {
      "行为记录": { "observations": 1, "challenged": 0, .. },
      "短期感受": { "confidence": -8, .. },
      ..
    },
  )
  assert_true(
    inquiry_mood(learned.episodes, "support")
    is { "confidence": 4, "excitement": 8, "frustration": 4, .. },
  )
  let unrelated = {
    ..retired,
    input: {
      ..next,
      basis: { ..next.basis, analysis: { ..a, verdict: "unrelated", }, },
    },
  }
  let unresolved = {
    ..retired,
    input: {
      ..next,
      basis: { ..next.basis, analysis: { ..a, verdict: "open", }, },
    },
  }
  assert_true(
    inquiry_mood([retired, unrelated, unrelated, unrelated], "unrelated")
    is {
      "confidence": 0,
      "excitement": 0,
      "frustration": 0,
      "curiosity": 0,
      "fatigue": 0,
      ..
    },
  )
  assert_true(
    inquiry_mood([unresolved, unresolved], "open")
    is { "confidence": 0, "fatigue": 8, .. },
  )
  assert_true(
    inquiry_mood([unresolved, unresolved], "unrelated")
    is { "confidence": 0, "fatigue": 0, .. },
  )
  assert_true(
    inquiry_state({ ..learned, book_id: "different", }) ==
    inquiry_state(learned),
  )
  assert_true(p.contains("small comparisons"))
  let logic = inquiry_prompt("sample")
  let compare = inquiry_comparison(memory, "sample")
  assert_false(
    compare.contains("短期感受") || compare.contains("行为记录"),
  )
  assert_false(
    logic.contains("small comparisons") || logic.contains("compare arrivals"),
  )
  assert_true(
    compare.contains("compare arrivals") &&
    !compare.contains("small comparisons"),
  )
  assert_false(p.contains("compare arrivals"))
  assert_true(
    compare.contains("[\"timing\",8]") && !compare.contains("time first"),
  )
  assert_false(logic.contains("timing") || logic.contains("door was shut"))
  let duplicate = { ..a, variables: [a.variables[0], a.variables[0]], }
  try
    check_inquiry_basis({ ..b, analysis: duplicate, }, None, "a sample")
  catch {
    _ => ()
  } noraise {
    _ => fail("Duplicate variable")
  }
}
