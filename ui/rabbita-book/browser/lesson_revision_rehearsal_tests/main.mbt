///|
using @values {type V, v, truthy, number, obj}

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let transition : V = v(@bridges.lesson_revision_rehearsal_transition_json)

///|
let run : V = v((x : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(transition, [@web.call(@web.global("JSON"), "stringify", [x])]),
  ])
})

///|
let ctx : V = v(() => {
  obj([
    ("eligible", v(true)),
    ("original_guidance", v("Original rule")),
    (
      "binding",
      obj([
        ("change_id", v("draft-1")),
        ("rehearsal_epoch", v("epoch-1")),
        (
          "original",
          obj([
            ("record_id", v("lesson")),
            ("record_version", v("2")),
            ("record_digest", v("exact")),
          ]),
        ),
        ("head", v("review2")),
        ("current", v("lesson2")),
        ("reviews", @host.sequence([v("human2")])),
        ("accepted_reviews", @host.sequence([v("human1"), v("human2")])),
        (
          "fields",
          obj([
            ("title", v("Title")),
            ("version", v("3")),
            ("guidance", v("Revised rule")),
            ("reason", v("Improve the adverse case")),
            ("applicability", v("customer=A")),
            ("invalidation", v("state=stale")),
          ]),
        ),
      ]),
    ),
  ])
})

///|
let step : V = v((state : V, action : V, arg_2 : V, arg_3 : V) => {
  let context : V = @host.default_value(arg_2, () => @host.invoke(ctx, []))
  let pending : V = @host.default_value(arg_3, () => v(false))
  @host.invoke(run, [
    obj([
      ("state", state),
      (
        "action",
        @host.merge([
          obj([
            (
              "expected_change",
              @web.opt(@web.opt(context, "binding"), "change_id"),
            ),
            (
              "expected_epoch",
              @web.opt(@web.opt(context, "binding"), "rehearsal_epoch"),
            ),
            (
              "expected_revision",
              @host.coalesce(@web.opt(state, "revision"), () => @values.absent),
            ),
          ]),
          action,
          obj([]),
        ]),
      ),
      ("context", context),
      ("pending", pending),
    ]),
  ])
})

///|
let change : V = v((s : V, a : V, c : V) => {
  let r : V = @host.invoke(step, [s, a, c])
  @web.call(assertion, "equal", [@web.opt(r, "error"), @web.undef()]) |> ignore
  return @web.opt(r, "state")
})

///|
fn ready() -> V {
  let mut s : V = @host.invoke(change, [
    @values.absent,
    obj([("kind", v("begin"))]),
  ])
  for
    element_1360 in @host.entries(
      @host.sequence([
        @host.sequence([
          v("case-1"),
          obj([
            ("name", v("Useful <&> 東京")),
            ("input", v("Routine task")),
            ("original", v("Source: correct")),
            ("revised", v("Source: correct")),
            ("required", v("Source:")),
            ("forbidden", v("invented")),
          ]),
        ]),
        @host.sequence([
          v("case-2"),
          obj([
            ("name", v("Adverse")),
            ("input", v("Ambiguous task")),
            ("original", v("invented")),
            ("revised", v("Source: uncertainty")),
            ("required", v("Source:\nuncertainty")),
            ("forbidden", v("invented")),
          ]),
        ]),
      ]),
    ) {
    let group_1360 : V = element_1360
    let id : V = @web.opt(group_1360, "0")
    let fields : V = @web.opt(group_1360, "1")
    for
      element_1690 in @host.entries(
        @web.call(@web.global("Object"), "entries", [fields]),
      ) {
      let group_1690 : V = element_1690
      let field : V = @web.opt(group_1690, "0")
      let value : V = @web.opt(group_1690, "1")
      ({
        s = @host.invoke(change, [
          s,
          obj([
            ("kind", v("edit")),
            ("case_id", id),
            ("field", field),
            ("value", value),
          ]),
        ])
        s
      })
      |> ignore
    }
  }
  return s
}

///|
/// real production reducer compares contrasting outputs and stages exact ordinary fields
fn check_real_production_reducer_compares_contrasting_outputs_and_stages() -> V {
  let input : V = ready()
  let before : V = @web.call(@web.global("JSON"), "stringify", [input])
  let preview : V = @host.invoke(change, [input, obj([("kind", v("compare"))])])
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [input]),
    before,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(preview, "preview"), "ready"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(@web.opt(preview, "preview"), "cases"), "map", [
      v((c : V) => {
        @host.sequence([
          @web.opt(c, "original_passed"),
          @web.opt(c, "revised_passed"),
          @web.opt(c, "total"),
        ])
      }),
    ]),
    @host.sequence([
      @host.sequence([v(2), v(2), v(2)]),
      @host.sequence([v(0), v(3), v(3)]),
    ]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(preview, "preview"), "model_executed"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(preview, "preview"), "activation_authorized"),
    v(false),
  ])
  |> ignore
  let result : V = @host.invoke(step, [preview, obj([("kind", v("stage"))])])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(result, "stage"), "guidance"),
    v("Revised rule"),
  ])
  |> ignore
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(
      @web.call(
        @web.call(@web.opt(@web.opt(result, "stage"), "reason"), "split", [
          v("\n"),
        ]),
        "slice",
        [v(1)],
      ),
      "join",
      [v("\n")],
    ),
  ])
  @web.call(assertion, "equal", [
    @web.opt(report, "operator_rationale"),
    v("Improve the adverse case"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(report, "factual_review_complete"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(0)), "input"),
    v("Routine task"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(1)), "original_output"),
    v("invented"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(report, "source_lesson"),
    @web.opt(@web.opt(@host.invoke(ctx, []), "binding"), "original"),
  ])
  |> ignore
  let c : V = @host.invoke(ctx, [])
  @host.put(
    @web.opt(c, "binding"),
    "fields",
    @host.merge([
      obj([]),
      @web.opt(@web.opt(c, "binding"), "fields"),
      obj([]),
      @web.opt(result, "stage"),
      obj([]),
    ]),
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        @web.opt(result, "state"),
        obj([("kind", v("inspect"))]),
        c,
      ]),
      "current",
    ),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        @web.opt(result, "state"),
        obj([("kind", v("stage"))]),
        c,
      ]),
      "stage",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// guidance, checks, outputs, case edits and rationale invalidate prior preview
fn check_guidance_checks_outputs_case_edits_and_rationale_invalidate() -> V {
  for
    a in @host.entries(
      @host.sequence([
        obj([
          ("field", v("guidance")),
          ("value", v("  Exact new <&> 東京\n ")),
        ]),
        obj([("field", v("rationale")), ("value", v("More context"))]),
        obj([
          ("case_id", v("case-1")),
          ("field", v("input")),
          ("value", v("New task")),
        ]),
        obj([
          ("case_id", v("case-1")),
          ("field", v("revised")),
          ("value", v("Source: retained")),
        ]),
        obj([
          ("case_id", v("case-1")),
          ("field", v("required")),
          ("value", v("Source:")),
        ]),
      ]),
    ) {
    let s : V = @host.invoke(change, [
      @host.invoke(change, [ready(), obj([("kind", v("compare"))])]),
      @host.merge([obj([("kind", v("edit"))]), a, obj([])]),
    ])
    @web.call(assertion, "equal", [@web.opt(s, "preview"), @values.absent])
    |> ignore
    @web.call(assertion, "match", [
      @web.opt(@host.invoke(step, [s, obj([("kind", v("stage"))])]), "error"),
      @web.create("RegExp", [v("Compare this exact"), v("")]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// iterative correction shows regression, blocks stage, then accepts exact corrected guidance
fn check_iterative_correction_shows_regression_blocks_stage_then_accepts() -> V {
  let mut s : V = @host.invoke(change, [
    ready(),
    obj([
      ("kind", v("edit")),
      ("case_id", v("case-1")),
      ("field", v("revised")),
      ("value", v("invented")),
    ]),
  ])
  ({
    s = @host.invoke(change, [s, obj([("kind", v("compare"))])])
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(s, "preview"), "ready"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(s, "preview"), "cases"), v(0)),
      "regressions",
    ),
    v(2),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("stage"))])]), "error"),
    @web.create("RegExp", [v("Preserve all"), v("")]),
  ])
  |> ignore
  ({
    s = @host.invoke(change, [
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-1")),
        ("field", v("revised")),
        ("value", v("Source: correct")),
      ]),
    ])
    s
  })
  |> ignore
  ({
    s = @host.invoke(change, [
      s,
      obj([
        ("kind", v("edit")),
        ("field", v("guidance")),
        ("value", v("  Exact revised\n東京 <&>  ")),
      ]),
    ])
    s
  })
  |> ignore
  ({
    s = @host.invoke(change, [s, obj([("kind", v("compare"))])])
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@host.invoke(step, [s, obj([("kind", v("stage"))])]), "stage"),
      "guidance",
    ),
    v("  Exact revised\n東京 <&>  "),
  ])
  |> ignore
  @web.undef()
}

///|
/// unknown-useful baseline and no adverse improvement cannot be staged
fn check_unknown_useful_baseline_and_no_adverse_improvement_cannot() -> V {
  for
    element_4237 in @host.entries(
      @host.sequence([
        @host.sequence([v("case-1"), v("invented")]),
        @host.sequence([v("case-2"), v("Source: uncertainty")]),
      ]),
    ) {
    let group_4237 : V = element_4237
    let id : V = @web.opt(group_4237, "0")
    let value : V = @web.opt(group_4237, "1")
    let mut s : V = @host.invoke(change, [
      ready(),
      obj([
        ("kind", v("edit")),
        ("case_id", id),
        ("field", v("original")),
        ("value", value),
      ]),
    ])
    ({
      s = @host.invoke(change, [s, obj([("kind", v("compare"))])])
      s
    })
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(s, "preview"), "ready"),
      v(false),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@host.invoke(step, [s, obj([("kind", v("stage"))])]), "stage"),
      @web.undef(),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// stale lesson, history, current, review, fields and reopened draft block stage without losing edits
fn check_stale_lesson_history_current_review_fields_and_reopened() -> V {
  let s : V = @host.invoke(change, [ready(), obj([("kind", v("compare"))])])
  for
    mutate in @host.entries(
      @host.sequence([
        v((c : V) => @host.put(c, "eligible", v(false))),
        v((c : V) => {
          @host.put(
            @web.opt(@web.opt(c, "binding"), "original"),
            "record_digest",
            v("changed"),
          )
        }),
        v((c : V) => @host.put(@web.opt(c, "binding"), "current", v("old"))),
        v((c : V) => @host.put(@web.opt(c, "binding"), "head", v("head3"))),
        v((c : V) => {
          @host.put(
            @web.opt(c, "binding"),
            "reviews",
            @host.sequence([v("other")]),
          )
        }),
        v((c : V) => {
          @host.put(
            @web.opt(@web.opt(c, "binding"), "fields"),
            "version",
            v("4"),
          )
        }),
        v((c : V) => @host.put(@web.opt(c, "binding"), "change_id", v("new"))),
      ]),
    ) {
    let c : V = @host.invoke(ctx, [])
    @host.invoke(mutate, [c]) |> ignore
    let r : V = @host.invoke(step, [s, obj([("kind", v("stage"))]), c])
    @web.call(assertion, "ok", [@web.opt(r, "error")]) |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(r, "state"), s]) |> ignore
    @web.call(assertion, "equal", [@web.opt(r, "stage"), @web.undef()])
    |> ignore
  }
  @web.undef()
}

///|
/// old controls, duplicate starts, pending actions and interruptions preserve ownership
fn check_old_controls_duplicate_starts_pending_actions_and_interruptions() -> V {
  let s : V = ready()
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("begin"))])]), "state"),
    s,
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([
          ("kind", v("edit")),
          ("expected_revision", v(0)),
          ("field", v("guidance")),
          ("value", v("stale")),
        ]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("draft or request changed"), v("")]),
  ])
  |> ignore
  for
    kind in @host.entries(
      @host.sequence([v("edit"), v("compare"), v("stage"), v("discard")]),
    ) {
    @web.call(assertion, "deepEqual", [
      @web.opt(
        @host.invoke(step, [
          s,
          obj([("kind", kind)]),
          @host.invoke(ctx, []),
          v(true),
        ]),
        "state",
      ),
      s,
    ])
    |> ignore
  }
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("discard"))]),
        @host.invoke(ctx, []),
      ]),
      "state",
    ),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("discard"))]),
        obj([
          ("eligible", v(false)),
          (
            "binding",
            obj([("change_id", v("draft-1")), ("rehearsal_epoch", v("epoch-1"))]),
          ),
        ]),
      ]),
      "state",
    ),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("stage")), ("expected_change", v("closed-draft"))]),
      ]),
      "stage",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// six-case bound and remove permit continued work with stable identities
fn check_six_case_bound_and_remove_permit_continued_work() -> V {
  let mut s : V = ready()
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("remove")), ("case_id", v("case-1"))]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("at least two"), v("")]),
  ])
  |> ignore
  for n = v(0); truthy(v(number(n) < number(v(4)))); n = v(number(n) + 1.0) {
    ({
      s = @host.invoke(change, [
        s,
        obj([
          ("kind", v("add")),
          (
            "case_kind",
            if truthy(v(number(n) % number(v(2)))) {
              v("useful")
            } else {
              v("adverse")
            },
          ),
        ]),
      ])
      s
    })
    |> ignore
  }
  @web.call(assertion, "equal", [@web.opt(@web.opt(s, "cases"), "length"), v(6)])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("add")), ("case_kind", v("useful"))]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("2–6"), v("")]),
  ])
  |> ignore
  ({
    s = @host.invoke(change, [
      s,
      obj([("kind", v("remove")), ("case_id", v("case-3"))]),
    ])
    s
  })
  |> ignore
  ({
    s = @host.invoke(change, [
      s,
      obj([("kind", v("add")), ("case_kind", v("adverse"))]),
    ])
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(s, "cases"), v(5)), "id"),
    v("case-7"),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("remove")), ("case_id", v("case-3"))]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("no longer"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// edits reject oversize without truncation and unknown fields or cases
fn check_edits_reject_oversize_without_truncation_and_unknown_fields() -> V {
  let s : V = ready()
  for
    a in @host.entries(
      @host.sequence([
        obj([
          ("field", v("guidance")),
          ("value", @web.call(v("x"), "repeat", [v(8193)])),
        ]),
        obj([
          ("case_id", v("case-1")),
          ("field", v("required")),
          ("value", @web.call(v("x"), "repeat", [v(5141)])),
        ]),
        obj([
          ("case_id", v("case-1")),
          ("field", v("name")),
          ("value", @web.call(v("x"), "repeat", [v(257)])),
        ]),
        obj([("field", v("invented")), ("value", v("x"))]),
        obj([
          ("case_id", v("missing")),
          ("field", v("input")),
          ("value", v("x")),
        ]),
      ]),
    ) {
    let r : V = @host.invoke(step, [
      s,
      @host.merge([obj([("kind", v("edit"))]), a, obj([])]),
    ])
    @web.call(assertion, "ok", [@web.opt(r, "error")]) |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(r, "state"), s]) |> ignore
  }
  @web.undef()
}

///|
/// malformed JSON and forged previews fail closed
fn check_malformed_json_and_forged_previews_fail_closed() -> V {
  @web.call(assertion, "ok", [
    @web.opt(
      @web.call(@web.global("JSON"), "parse", [
        @host.invoke(transition, [v("{")]),
      ]),
      "error",
    ),
  ])
  |> ignore
  let s : V = @host.invoke(change, [ready(), obj([("kind", v("compare"))])])
  @host.put(
    @host.lookup(@web.opt(@web.opt(s, "preview"), "cases"), v(0)),
    "original_passed",
    v(0),
  )
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("stage"))])]), "error"),
    @web.create("RegExp", [v("Recompare"), v("")]),
  ])
  |> ignore
  let malformed : V = @host.merge([
    obj([]),
    ready(),
    obj([("cases", @values.absent)]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [malformed, obj([("kind", v("discard"))])]),
      "state",
    ),
    @values.absent,
  ])
  |> ignore
  @web.undef()
}

///|
/// object key order is immaterial and original input remains immutable
fn check_object_key_order_is_immaterial_and_original_input() -> V {
  let s : V = ready()
  let c : V = @host.invoke(ctx, [])
  @host.put(
    @web.opt(c, "binding"),
    "fields",
    @web.call(@web.global("Object"), "fromEntries", [
      @web.call(
        @web.call(@web.global("Object"), "entries", [
          @web.opt(@web.opt(c, "binding"), "fields"),
        ]),
        "reverse",
        [],
      ),
    ]),
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @web.opt(
          @host.invoke(step, [s, obj([("kind", v("compare"))]), c]),
          "state",
        ),
        "preview",
      ),
      "ready",
    ),
    v(true),
  ])
  |> ignore
  @web.undef()
}

///|
/// all six cases are evaluated and exact boundary text is retained
fn check_all_six_cases_are_evaluated_and_exact_boundary() -> V {
  let mut s : V = ready()
  for i = v(3); truthy(v(number(i) <= number(v(6)))); i = v(number(i) + 1.0) {
    ({
      s = @host.invoke(change, [
        s,
        obj([("kind", v("add")), ("case_kind", v("adverse"))]),
      ])
      s
    })
    |> ignore
    for
      element_8661 in @host.entries(
        @web.call(@web.global("Object"), "entries", [
          obj([
            ("name", @host.combine(v("Extra "), i)),
            ("input", @host.combine(v("Input "), i)),
            ("original", v("invented")),
            ("revised", v("Source: fixed")),
            ("required", v("Source:")),
            ("forbidden", v("invented")),
          ]),
        ]),
      ) {
      let group_8661 : V = element_8661
      let field : V = @web.opt(group_8661, "0")
      let value : V = @web.opt(group_8661, "1")
      ({
        s = @host.invoke(change, [
          s,
          obj([
            ("kind", v("edit")),
            ("case_id", @host.combine(v("case-"), i)),
            ("field", field),
            ("value", value),
          ]),
        ])
        s
      })
      |> ignore
    }
  }
  ({
    s = @host.invoke(change, [
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-6")),
        ("field", v("revised")),
        (
          "value",
          @host.combine(v("Source: "), @web.call(v("x"), "repeat", [v(8184)])),
        ),
      ]),
    ])
    s
  })
  |> ignore
  ({
    s = @host.invoke(change, [s, obj([("kind", v("compare"))])])
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(s, "preview"), "cases"), "length"),
    v(6),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(s, "preview"), "ready"),
    v(true),
  ])
  |> ignore
  let result : V = @host.invoke(step, [s, obj([("kind", v("stage"))])])
  @web.call(assertion, "ok", [@web.opt(result, "stage")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @host.lookup(
          @web.opt(
            @web.call(@web.global("JSON"), "parse", [
              @web.call(
                @web.call(
                  @web.call(
                    @web.opt(@web.opt(result, "stage"), "reason"),
                    "split",
                    [v("\n")],
                  ),
                  "slice",
                  [v(1)],
                ),
                "join",
                [v("\n")],
              ),
            ]),
            "cases",
          ),
          v(5),
        ),
        "revised_output",
      ),
      "length",
    ),
    v(8192),
  ])
  |> ignore
  @web.undef()
}

///|
/// rehearsal owner epoch rejects old input, discard, stage and begin despite matching ordinary revision and reset counter
fn check_rehearsal_owner_epoch_rejects_old_input_discard_stage() -> V {
  let old : V = @host.invoke(ctx, [])
  let first : V = @host.invoke(change, [
    @values.absent,
    obj([("kind", v("begin"))]),
    old,
  ])
  let fresh : V = @host.invoke(ctx, [])
  @host.put(@web.opt(fresh, "binding"), "rehearsal_epoch", v("epoch-2"))
  |> ignore
  let next : V = @host.invoke(change, [
    @values.absent,
    obj([("kind", v("begin"))]),
    fresh,
  ])
  @web.call(assertion, "equal", [
    @web.opt(first, "revision"),
    @web.opt(next, "revision"),
  ])
  |> ignore
  for
    kind in @host.entries(
      @host.sequence([
        v("edit"),
        v("discard"),
        v("stage"),
        v("compare"),
        v("add"),
        v("remove"),
        v("begin"),
      ]),
    ) {
    let result : V = @host.invoke(step, [
      next,
      obj([
        ("kind", kind),
        (
          "expected_epoch",
          @web.opt(@web.opt(old, "binding"), "rehearsal_epoch"),
        ),
        ("field", v("guidance")),
        ("value", v("detached")),
      ]),
      fresh,
    ])
    @web.call(assertion, "match", [
      @web.opt(result, "error"),
      @web.create("RegExp", [v("draft or request changed"), v("")]),
    ])
    |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(result, "state"), next])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(result, "stage"), @web.undef()])
    |> ignore
  }
  let delayed_start : V = @host.invoke(step, [
    @values.absent,
    obj([
      ("kind", v("begin")),
      ("expected_epoch", @web.opt(@web.opt(old, "binding"), "rehearsal_epoch")),
    ]),
    fresh,
  ])
  @web.call(assertion, "ok", [@web.opt(delayed_start, "error")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(delayed_start, "state"),
    @values.absent,
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "real production reducer compares contrasting outputs and stages exact ordinary fields",
    ),
    v(check_real_production_reducer_compares_contrasting_outputs_and_stages),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "guidance, checks, outputs, case edits and rationale invalidate prior preview",
    ),
    v(check_guidance_checks_outputs_case_edits_and_rationale_invalidate),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "iterative correction shows regression, blocks stage, then accepts exact corrected guidance",
    ),
    v(check_iterative_correction_shows_regression_blocks_stage_then_accepts),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("unknown-useful baseline and no adverse improvement cannot be staged"),
    v(check_unknown_useful_baseline_and_no_adverse_improvement_cannot),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "stale lesson, history, current, review, fields and reopened draft block stage without losing edits",
    ),
    v(check_stale_lesson_history_current_review_fields_and_reopened),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "old controls, duplicate starts, pending actions and interruptions preserve ownership",
    ),
    v(check_old_controls_duplicate_starts_pending_actions_and_interruptions),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("six-case bound and remove permit continued work with stable identities"),
    v(check_six_case_bound_and_remove_permit_continued_work),
  ])
  |> ignore
  for
    element_6286 in @host.entries(
      @host.sequence([
        @host.sequence([
          v("contradictory exact"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "forbidden",
              v("Source:"),
            )
          }),
          @web.create("RegExp", [v("Contradictory"), v("")]),
        ]),
        @host.sequence([
          v("contradictory substring"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "forbidden",
              v("Source"),
            )
          }),
          @web.create("RegExp", [v("Contradictory"), v("")]),
        ]),
        @host.sequence([
          v("duplicate checks"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "required",
              v("Source:\nSource:"),
            )
          }),
          @web.create("RegExp", [v("unique"), v("")]),
        ]),
        @host.sequence([
          v("no checks"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "required",
              v(""),
            )
            |> ignore
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "forbidden",
              v(""),
            )
            |> ignore
            @web.undef()
          }),
          @web.create("RegExp", [v("1–20"), v("")]),
        ]),
        @host.sequence([
          v("too many checks"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "required",
              @web.call(
                @web.call(@web.global("Array"), "from", [
                  obj([("length", v(21))]),
                  v((__value : V, i : V) => @host.combine(v("check"), i)),
                ]),
                "join",
                [v("\n")],
              ),
            )
          }),
          @web.create("RegExp", [v("1–20"), v("")]),
        ]),
        @host.sequence([
          v("long fragment"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "required",
              @web.call(v("x"), "repeat", [v(257)]),
            )
          }),
          @web.create("RegExp", [v("256"), v("")]),
        ]),
        @host.sequence([
          v("oversized stored output"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "original",
              @web.call(v("x"), "repeat", [v(8193)]),
            )
          }),
          @web.create("RegExp", [v("8192"), v("")]),
        ]),
        @host.sequence([
          v("blank input"),
          v((s : V) => {
            @host.put(@host.lookup(@web.opt(s, "cases"), v(0)), "input", v(" "))
          }),
          @web.create("RegExp", [v("supply"), v("")]),
        ]),
        @host.sequence([
          v("duplicate inputs"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(1)),
              "input",
              @web.opt(@host.lookup(@web.opt(s, "cases"), v(0)), "input"),
            )
          }),
          @web.create("RegExp", [v("distinct"), v("")]),
        ]),
        @host.sequence([
          v("no useful case"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "kind",
              v("adverse"),
            )
          }),
          @web.create("RegExp", [v("known-useful"), v("")]),
        ]),
        @host.sequence([
          v("no adverse case"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(1)),
              "kind",
              v("useful"),
            )
          }),
          @web.create("RegExp", [v("known-useful"), v("")]),
        ]),
        @host.sequence([
          v("unchanged guidance"),
          v((s : V) => @host.put(s, "guidance", v("Original rule"))),
          @web.create("RegExp", [v("Revise the guidance"), v("")]),
        ]),
        @host.sequence([
          v("blank rationale"),
          v((s : V) => @host.put(s, "rationale", v(" "))),
          @web.create("RegExp", [v("rationale"), v("")]),
        ]),
        @host.sequence([
          v("bad shape"),
          v((s : V) => {
            @host.put(
              @host.lookup(@web.opt(s, "cases"), v(0)),
              "input",
              @values.absent,
            )
          }),
          @web.create("RegExp", [v("malformed"), v("")]),
        ]),
        @host.sequence([
          v("too few cases"),
          v((s : V) => @web.call(@web.opt(s, "cases"), "pop", [])),
          @web.create("RegExp", [v("malformed"), v("")]),
        ]),
      ]),
    ) {
    let group_6286 : V = element_6286
    let name : V = @web.opt(group_6286, "0")
    let mutate : V = @web.opt(group_6286, "1")
    let pattern : V = @web.opt(group_6286, "2")
    @host.invoke(test_value, [
      name,
      v(() => {
        let s : V = ready()
        @host.invoke(mutate, [s]) |> ignore
        @web.call(assertion, "match", [
          @web.opt(
            @host.invoke(step, [s, obj([("kind", v("compare"))])]),
            "error",
          ),
          pattern,
        ])
        |> ignore
        @web.undef()
      }),
    ])
    |> ignore
  }
  @host.invoke(test_value, [
    v("edits reject oversize without truncation and unknown fields or cases"),
    v(check_edits_reject_oversize_without_truncation_and_unknown_fields),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("malformed JSON and forged previews fail closed"),
    v(check_malformed_json_and_forged_previews_fail_closed),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("object key order is immaterial and original input remains immutable"),
    v(check_object_key_order_is_immaterial_and_original_input),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("all six cases are evaluated and exact boundary text is retained"),
    v(check_all_six_cases_are_evaluated_and_exact_boundary),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "rehearsal owner epoch rejects old input, discard, stage and begin despite matching ordinary revision and reset counter",
    ),
    v(check_rehearsal_owner_epoch_rejects_old_input_discard_stage),
  ])
  |> ignore
}
