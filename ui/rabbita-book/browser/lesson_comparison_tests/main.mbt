///|
using @values {type V, v, string, obj}

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let transition : V = v(@bridges.lesson_comparison_transition_json)

///|
let run : V = v((request : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(transition, [
      @web.call(@web.global("JSON"), "stringify", [request]),
    ]),
  ])
})

///|
let reference_for : V = v((id : V) => {
  obj([
    ("record_id", id),
    ("record_version", v("1")),
    ("record_digest", v("sha256:" + string(id))),
  ])
})

///|
let clone : V = v((v_value : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @web.call(@web.global("JSON"), "stringify", [v_value]),
  ])
})

///|
let condition : V = obj([("key", v("customer_id")), ("value", v("customer-a"))])

///|
let match_value : V = v((id : V) => {
  obj([
    (
      "lesson",
      obj([
        ("record", @host.invoke(reference_for, [id])),
        ("title", v("Approach " + string(id))),
        ("stage", v("DeliverableAcceptance")),
        (
          "payload",
          obj([
            ("candidate_schema", v("outcome_lesson.v1")),
            (
              "outcome_lesson",
              obj([
                ("lesson_id", id),
                ("guidance", v("Use " + string(id) + " then check sources.")),
                ("applicability", @host.sequence([condition])),
                (
                  "invalidation",
                  @host.sequence([
                    obj([
                      ("key", v("evidence_state")),
                      ("value", v("superseded")),
                    ]),
                  ]),
                ),
                ("outcome", @host.invoke(reference_for, [v("outcome")])),
                ("assessment", @host.invoke(reference_for, [v("assessment")])),
                (
                  "assessment_review",
                  @host.invoke(reference_for, [v("source-review")]),
                ),
              ]),
            ),
          ]),
        ),
      ]),
    ),
    (
      "review",
      obj([
        ("subject", @host.invoke(reference_for, [id])),
        ("receipt", @host.invoke(reference_for, [v("review-" + string(id))])),
        ("stage", v("DeliverableAcceptance")),
        ("disposition", v("Accept")),
        ("requested", v("Accept")),
        ("review_complete", v(true)),
        ("reviewer_kind", v("Human")),
        (
          "reviewer",
          obj([("authorized", v(true)), ("reviewer_id", v("named-reviewer"))]),
        ),
        ("side_effects_applied", v(false)),
        ("issues", @host.sequence([])),
      ]),
    ),
    ("selection_review", @values.absent),
  ])
})

///|
let context : V = v(() => {
  let query : V = obj([
    ("contract_version", v("moonbook.outcome-lesson-query.v1")),
    ("target_task", @host.invoke(reference_for, [v("task")])),
    ("conditions", @host.sequence([condition])),
  ])
  return obj([
    ("query", query),
    (
      "retrieval",
      obj([
        ("contract_version", v("moonbook.outcome-lesson-retrieval.v1")),
        ("query", @host.invoke(clone, [query])),
        (
          "matches",
          @web.call(
            @host.sequence([v("a"), v("b"), v("c"), v("d"), v("e")]),
            "map",
            [match_value],
          ),
        ),
        ("exclusions", @host.sequence([])),
        ("activation_authorized", v(false)),
        ("external_side_effects_applied", v(false)),
      ]),
    ),
  ])
})

///|
let empty : V = v(() => {
  @web.opt(
    @host.invoke(run, [
      obj([
        ("action", obj([("kind", v("inspect"))])),
        ("context", @host.invoke(context, [])),
      ]),
    ]),
    "state",
  )
})

///|
let step : V = v((state : V, action : V, arg_2 : V, arg_3 : V) => {
  let ctx : V = @host.default_value(arg_2, () => @host.invoke(context, []))
  let extra : V = @host.default_value(arg_3, () => obj([]))
  @host.invoke(run, [
    @host.merge([
      obj([
        ("state", state),
        ("context", ctx),
        (
          "action",
          @host.merge([
            obj([("expected_revision", @web.opt(state, "revision"))]),
            action,
            obj([]),
          ]),
        ),
      ]),
      extra,
      obj([]),
    ]),
  ])
})

///|
let change : V = v((state : V, action : V, ctx : V) => {
  let result : V = @host.invoke(step, [state, action, ctx])
  @web.call(assertion, "equal", [@web.opt(result, "error"), @web.undef()])
  |> ignore
  return @web.opt(result, "state")
})

///|
fn ready(arg_0 : V) -> V {
  let outputs : V = @host.default_value(arg_0, () => {
    @host.sequence([v("Source: A"), v("Source: B. Counterexample: retained.")])
  })
  let mut s : V = @host.invoke(empty, [])
  for id in @host.entries(@host.sequence([v("a"), v("b")])) {
    ({
      s = @host.invoke(change, [
        s,
        obj([
          ("kind", v("add")),
          ("reference", @host.invoke(reference_for, [id])),
        ]),
      ])
      s
    })
    |> ignore
  }
  ({
    s = @host.invoke(change, [
      s,
      obj([
        ("kind", v("edit")),
        ("field", v("input")),
        ("value", v("Compare this fresh task, same input for both.")),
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
        ("field", v("checks")),
        ("value", v(" Source: \nCounterexample: retained.\n")),
      ]),
    ])
    s
  })
  |> ignore
  for
    element_2577 in @host.entries(
      @web.call(@host.sequence([v("a"), v("b")]), "entries", []),
    ) {
    let group_2577 : V = element_2577
    let i : V = @web.opt(group_2577, "0")
    let id : V = @web.opt(group_2577, "1")
    ({
      s = @host.invoke(change, [
        s,
        obj([
          ("kind", v("edit")),
          ("field", v("output")),
          ("reference", @host.invoke(reference_for, [id])),
          ("value", @host.lookup(outputs, i)),
        ]),
      ])
      s
    })
    |> ignore
  }
  return s
}

///|
/// two accepted approaches compare exact shared checks without selecting a winner
fn check_two_accepted_approaches_compare_exact_shared_checks_without() -> V {
  let input : V = ready(@web.undef())
  let before : V = @web.call(@web.global("JSON"), "stringify", [input])
  let result : V = @host.invoke(step, [input, obj([("kind", v("compare"))])])
  @web.call(assertion, "equal", [@web.opt(result, "error"), @web.undef()])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(result, "preview_current"), v(true)])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@web.opt(@web.opt(result, "state"), "preview"), "rows"),
    @host.sequence([
      obj([
        ("text", v("Source:")),
        ("passed", @host.sequence([v(true), v(true)])),
      ]),
      obj([
        ("text", v("Counterexample: retained.")),
        ("passed", @host.sequence([v(false), v(true)])),
      ]),
    ]),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@web.opt(@web.opt(result, "state"), "preview"), "scores"),
    @host.sequence([
      obj([
        ("reference", @host.invoke(reference_for, [v("a")])),
        ("passed", v(1)),
        ("total", v(2)),
      ]),
      obj([
        ("reference", @host.invoke(reference_for, [v("b")])),
        ("passed", v(2)),
        ("total", v(2)),
      ]),
    ]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(result, "state"), "preview"), "all_pass_count"),
    v(1),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(result, "state"), "preview"), "model_executed"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(result, "state"), "preview"),
      "activation_authorized",
    ),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(result, "selection"), @web.undef()])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [input]),
    before,
  ])
  |> ignore
  @web.undef()
}

///|
/// explicit choice returns only exact selected reference; failing output cannot be chosen
fn check_explicit_choice_returns_only_exact_selected_reference_failing() -> V {
  let state : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([("kind", v("compare"))]),
  ])
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        state,
        obj([
          ("kind", v("use")),
          ("reference", @host.invoke(reference_for, [v("a")])),
        ]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("does not pass"), v("")]),
  ])
  |> ignore
  let result : V = @host.invoke(step, [
    state,
    obj([
      ("kind", v("use")),
      ("reference", @host.invoke(reference_for, [v("b")])),
    ]),
  ])
  @web.call(assertion, "deepEqual", [
    @web.opt(result, "selection"),
    @host.invoke(reference_for, [v("b")]),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [@web.opt(result, "state"), state])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(result, "selection"), "guidance"),
    @web.undef(),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(result, "selection"), "output"),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// ties remain explicit choices; equal failure is not a winner
fn check_ties_remain_explicit_choices_equal_failure_is_not() -> V {
  let same_value : V = v("Source: B. Counterexample: retained.")
  let tied : V = @host.invoke(change, [
    ready(@host.sequence([same_value, same_value])),
    obj([("kind", v("compare"))]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(tied, "preview"), "all_pass_count"),
    v(2),
  ])
  |> ignore
  for id in @host.entries(@host.sequence([v("a"), v("b")])) {
    @web.call(assertion, "deepEqual", [
      @web.opt(
        @host.invoke(step, [
          tied,
          obj([
            ("kind", v("use")),
            ("reference", @host.invoke(reference_for, [id])),
          ]),
        ]),
        "selection",
      ),
      @host.invoke(reference_for, [id]),
    ])
    |> ignore
  }
  let failed : V = @host.invoke(change, [
    ready(@host.sequence([v("Source: A"), v("Source: B")])),
    obj([("kind", v("compare"))]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(failed, "preview"), "all_pass_count"),
    v(0),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        failed,
        obj([
          ("kind", v("use")),
          ("reference", @host.invoke(reference_for, [v("b")])),
        ]),
      ]),
      "selection",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// all four candidates are compared; duplicate addition is idempotent and a fifth is rejected
fn check_all_four_candidates_are_compared_duplicate_addition_is() -> V {
  let mut state : V = ready(@web.undef())
  @web.call(assertion, "deepEqual", [
    @host.invoke(change, [
      state,
      obj([
        ("kind", v("add")),
        ("reference", @host.invoke(reference_for, [v("a")])),
      ]),
    ]),
    state,
  ])
  |> ignore
  for id in @host.entries(@host.sequence([v("c"), v("d")])) {
    ({
      state = @host.invoke(change, [
        state,
        obj([
          ("kind", v("add")),
          ("reference", @host.invoke(reference_for, [id])),
        ]),
      ])
      state
    })
    |> ignore
    ({
      state = @host.invoke(change, [
        state,
        obj([
          ("kind", v("edit")),
          ("field", v("output")),
          ("reference", @host.invoke(reference_for, [id])),
          ("value", v("Source: retained. Counterexample: retained.")),
        ]),
      ])
      state
    })
    |> ignore
  }
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        state,
        obj([
          ("kind", v("add")),
          ("reference", @host.invoke(reference_for, [v("e")])),
        ]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("at most four"), v("")]),
  ])
  |> ignore
  ({
    state = @host.invoke(change, [state, obj([("kind", v("compare"))])])
    state
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @host.lookup(@web.opt(@web.opt(state, "preview"), "rows"), v(0)),
        "passed",
      ),
      "length",
    ),
    v(4),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(state, "preview"), "all_pass_count"),
    v(3),
  ])
  |> ignore
  @web.undef()
}

///|
/// shortlist, input, check and output edits invalidate the exact preview
fn check_shortlist_input_check_and_output_edits_invalidate_the() -> V {
  let state : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([("kind", v("compare"))]),
  ])
  for
    action in @host.entries(
      @host.sequence([
        obj([
          ("kind", v("add")),
          ("reference", @host.invoke(reference_for, [v("c")])),
        ]),
        obj([
          ("kind", v("remove")),
          ("reference", @host.invoke(reference_for, [v("a")])),
        ]),
        obj([
          ("kind", v("edit")),
          ("field", v("input")),
          ("value", v("changed")),
        ]),
        obj([
          ("kind", v("edit")),
          ("field", v("checks")),
          ("value", v("Source:")),
        ]),
        obj([
          ("kind", v("edit")),
          ("field", v("output")),
          ("reference", @host.invoke(reference_for, [v("b")])),
          ("value", v("changed")),
        ]),
      ]),
    ) {
    let edited : V = @host.invoke(change, [state, action])
    @web.call(assertion, "equal", [@web.opt(edited, "preview"), @values.absent])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(
        @host.invoke(step, [
          edited,
          obj([
            ("kind", v("use")),
            ("reference", @host.invoke(reference_for, [v("b")])),
          ]),
        ]),
        "selection",
      ),
      @web.undef(),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// changed exact task, conditions, guidance, review or current-selection reference blocks reuse and preserves outputs
fn check_changed_exact_task_conditions_guidance_review_or_current() -> V {
  let state : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([("kind", v("compare"))]),
  ])
  let changes : V = @host.sequence([
    v((c : V) => {
      @host.put(
        @web.opt(@web.opt(c, "query"), "target_task"),
        "record_digest",
        v("changed"),
      )
      |> ignore
      @host.put(
        @web.opt(c, "retrieval"),
        "query",
        @host.invoke(clone, [@web.opt(c, "query")]),
      )
      |> ignore
      @web.undef()
    }),
    v((c : V) => {
      @web.call(@web.opt(@web.opt(c, "query"), "conditions"), "push", [
        obj([("key", v("new")), ("value", v("scope"))]),
      ])
      |> ignore
      @host.put(
        @web.opt(c, "retrieval"),
        "query",
        @host.invoke(clone, [@web.opt(c, "query")]),
      )
      |> ignore
      @web.undef()
    }),
    v((c : V) => {
      @host.put(
        @web.opt(
          @web.opt(
            @web.opt(
              @host.lookup(@web.opt(@web.opt(c, "retrieval"), "matches"), v(1)),
              "lesson",
            ),
            "payload",
          ),
          "outcome_lesson",
        ),
        "guidance",
        v("changed"),
      )
      |> ignore
      @web.undef()
    }),
    v((c : V) => {
      @host.put(
        @web.opt(
          @host.lookup(@web.opt(@web.opt(c, "retrieval"), "matches"), v(1)),
          "review",
        ),
        "receipt",
        @host.invoke(reference_for, [v("new-review")]),
      )
      |> ignore
      @web.undef()
    }),
    v((c : V) => {
      @host.put(
        @host.lookup(@web.opt(@web.opt(c, "retrieval"), "matches"), v(1)),
        "selection_review",
        @host.invoke(reference_for, [v("new-head")]),
      )
      |> ignore
      @web.undef()
    }),
    v((c : V) => {
      @web.call(@web.opt(@web.opt(c, "retrieval"), "matches"), "splice", [
        v(1),
        v(1),
      ])
      |> ignore
      @web.undef()
    }),
  ])
  for alter in @host.entries(changes) {
    let ctx : V = @host.invoke(context, [])
    @host.invoke(alter, [ctx]) |> ignore
    let result : V = @host.invoke(step, [
      state,
      obj([
        ("kind", v("use")),
        ("reference", @host.invoke(reference_for, [v("b")])),
      ]),
      ctx,
    ])
    @web.call(assertion, "equal", [@web.opt(result, "selection"), @web.undef()])
    |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(result, "state"), state])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(
        @host.invoke(step, [state, obj([("kind", v("inspect"))]), ctx]),
        "preview_current",
      ),
      v(false),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// missing or untrusted retrieval cannot seed a shortlist
fn check_missing_or_untrusted_retrieval_cannot_seed_a_shortlist() -> V {
  let state : V = @host.invoke(empty, [])
  for
    alter in @host.entries(
      @host.sequence([
        v((c : V) => {
          @host.put(@web.opt(c, "retrieval"), "activation_authorized", v(true))
          |> ignore
          @web.undef()
        }),
        v((c : V) => {
          @host.put(
            @web.opt(c, "retrieval"),
            "external_side_effects_applied",
            v(true),
          )
          |> ignore
          @web.undef()
        }),
        v((c : V) => {
          @host.put(
            @web.opt(@web.opt(c, "retrieval"), "query"),
            "target_task",
            @host.invoke(reference_for, [v("other")]),
          )
          |> ignore
          @web.undef()
        }),
        v((c : V) => {
          @web.call(@web.opt(@web.opt(c, "retrieval"), "matches"), "push", [
            @host.invoke(clone, [
              @host.lookup(@web.opt(@web.opt(c, "retrieval"), "matches"), v(0)),
            ]),
          ])
          |> ignore
          @web.undef()
        }),
        v((c : V) => {
          @web.call(@web.opt(@web.opt(c, "query"), "conditions"), "push", [
            condition,
          ])
          |> ignore
          @host.put(
            @web.opt(c, "retrieval"),
            "query",
            @host.invoke(clone, [@web.opt(c, "query")]),
          )
          |> ignore
          @web.undef()
        }),
      ]),
    ) {
    let ctx : V = @host.invoke(context, [])
    @host.invoke(alter, [ctx]) |> ignore
    @web.call(assertion, "ok", [
      @web.opt(
        @host.invoke(step, [
          state,
          obj([
            ("kind", v("add")),
            ("reference", @host.invoke(reference_for, [v("a")])),
          ]),
          ctx,
        ]),
        "error",
      ),
    ])
    |> ignore
  }
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        state,
        obj([
          ("kind", v("add")),
          ("reference", @host.invoke(reference_for, [v("a")])),
        ]),
        @values.absent,
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        state,
        obj([
          ("kind", v("add")),
          ("reference", @host.invoke(reference_for, [v("not-returned")])),
        ]),
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.undef()
}

///|
/// incomplete, rejected, automated, unauthorized and wrong-subject reviews never enter comparison
fn check_incomplete_rejected_automated_unauthorized_and_wrong_subject_reviews() -> V {
  for
    change in @host.entries(
      @host.sequence([
        v((r : V) => {
          @host.put(
            @web.opt(@web.opt(r, "lesson"), "payload"),
            "candidate_schema",
            v("ordinary-artifact"),
          )
        }),
        v((r : V) => @host.put(r, "review", @values.absent)),
        v((r : V) => {
          @host.put(@web.opt(r, "review"), "disposition", v("Reject"))
        }),
        v((r : V) => {
          @host.put(@web.opt(r, "review"), "review_complete", v(false))
        }),
        v((r : V) => {
          @host.put(@web.opt(r, "review"), "review_complete", v("true"))
        }),
        v((r : V) => @host.put(@web.opt(r, "review"), "requested", v("Reject"))),
        v((r : V) => {
          @host.put(@web.opt(r, "review"), "reviewer_kind", v("Agent"))
        }),
        v((r : V) => {
          @host.put(
            @web.opt(@web.opt(r, "review"), "reviewer"),
            "authorized",
            v(false),
          )
        }),
        v((r : V) => {
          @host.put(
            @web.opt(r, "review"),
            "subject",
            @host.invoke(reference_for, [v("other")]),
          )
        }),
        v((r : V) => {
          @host.put(
            @web.opt(r, "review"),
            "issues",
            @host.sequence([v("unresolved")]),
          )
        }),
        v((r : V) => {
          @host.put(@web.opt(r, "review"), "side_effects_applied", v(true))
        }),
        v((r : V) => @host.put(@web.opt(r, "review"), "receipt", @values.absent)),
        v((r : V) => {
          @host.put(
            @web.opt(
              @web.opt(@web.opt(r, "lesson"), "payload"),
              "outcome_lesson",
            ),
            "outcome",
            @values.absent,
          )
        }),
      ]),
    ) {
    let ctx : V = @host.invoke(context, [])
    @host.invoke(change, [
      @host.lookup(@web.opt(@web.opt(ctx, "retrieval"), "matches"), v(0)),
    ])
    |> ignore
    let result : V = @host.invoke(step, [
      @host.invoke(empty, []),
      obj([
        ("kind", v("add")),
        ("reference", @host.invoke(reference_for, [v("a")])),
      ]),
      ctx,
    ])
    @web.call(assertion, "ok", [@web.opt(result, "error")]) |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(@web.opt(result, "state"), "entries"), "length"),
      v(0),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// scope and invalidation conditions are rechecked without topic broadening
fn check_scope_and_invalidation_conditions_are_rechecked_without_topic() -> V {
  for
    alter in @host.entries(
      @host.sequence([
        v((c : V) => {
          @host.put(
            @web.opt(
              @web.opt(
                @web.opt(
                  @host.lookup(
                    @web.opt(@web.opt(c, "retrieval"), "matches"),
                    v(0),
                  ),
                  "lesson",
                ),
                "payload",
              ),
              "outcome_lesson",
            ),
            "applicability",
            @host.sequence([
              obj([("key", v("customer_id")), ("value", v("other"))]),
            ]),
          )
          |> ignore
          @web.undef()
        }),
        v((c : V) => {
          @web.call(@web.opt(@web.opt(c, "query"), "conditions"), "push", [
            obj([("key", v("evidence_state")), ("value", v("superseded"))]),
          ])
          |> ignore
          @host.put(
            @web.opt(c, "retrieval"),
            "query",
            @host.invoke(clone, [@web.opt(c, "query")]),
          )
          |> ignore
          @web.undef()
        }),
      ]),
    ) {
    let ctx : V = @host.invoke(context, [])
    @host.invoke(alter, [ctx]) |> ignore
    @web.call(assertion, "match", [
      @web.opt(
        @host.invoke(step, [
          @host.invoke(empty, []),
          obj([
            ("kind", v("add")),
            ("reference", @host.invoke(reference_for, [v("a")])),
          ]),
          ctx,
        ]),
        "error",
      ),
      @web.create("RegExp", [v("outside this task scope"), v("")]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// repeat or stale rendered callbacks cannot remove, compare, clear or choose newer work
fn check_repeat_or_stale_rendered_callbacks_cannot_remove_compare() -> V {
  let original : V = ready(@web.undef())
  let stale : V = obj([
    ("kind", v("clear")),
    ("expected_revision", @web.opt(original, "revision")),
  ])
  let newer : V = @host.invoke(change, [
    original,
    obj([("kind", v("edit")), ("field", v("input")), ("value", v("newer"))]),
  ])
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(step, [newer, stale]), "state"),
    newer,
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(step, [newer, stale]), "error"),
    @web.create("RegExp", [v("changed"), v("")]),
  ])
  |> ignore
  let compared : V = @host.invoke(change, [newer, obj([("kind", v("compare"))])])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        compared,
        obj([
          ("kind", v("use")),
          ("reference", @host.invoke(reference_for, [v("b")])),
          ("expected_revision", @web.opt(newer, "revision")),
        ]),
      ]),
      "selection",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// pending host request blocks edits and duplicate use, clear, remove and compare
fn check_pending_host_request_blocks_edits_and_duplicate_use() -> V {
  let state : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([("kind", v("compare"))]),
  ])
  for
    action in @host.entries(
      @host.sequence([
        obj([("kind", v("clear"))]),
        obj([
          ("kind", v("remove")),
          ("reference", @host.invoke(reference_for, [v("a")])),
        ]),
        obj([("kind", v("compare"))]),
        obj([
          ("kind", v("use")),
          ("reference", @host.invoke(reference_for, [v("b")])),
        ]),
        obj([("kind", v("edit")), ("field", v("input")), ("value", v("new"))]),
      ]),
    ) {
    let result : V = @host.invoke(step, [
      state,
      action,
      @host.invoke(context, []),
      obj([("pending", v(true))]),
    ])
    @web.call(assertion, "deepEqual", [@web.opt(result, "state"), state])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(result, "selection"), @web.undef()])
    |> ignore
    @web.call(assertion, "match", [
      @web.opt(result, "error"),
      @web.create("RegExp", [v("Wait"), v("")]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// clear and removal remain possible when context is missing or malformed
fn check_clear_and_removal_remain_possible_when_context_is() -> V {
  let state : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([("kind", v("compare"))]),
  ])
  for
    ctx in @host.entries(
      @host.sequence([@values.absent, obj([("bad", v(true))])]),
    ) {
    let cleared : V = @host.invoke(change, [
      state,
      obj([("kind", v("clear"))]),
      ctx,
    ])
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(cleared, "entries"), "length"),
      v(0),
    ])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(cleared, "input"), v("")]) |> ignore
    @web.call(assertion, "equal", [@web.opt(cleared, "preview"), @values.absent])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(
        @web.opt(
          @host.invoke(change, [
            state,
            obj([
              ("kind", v("remove")),
              ("reference", @host.invoke(reference_for, [v("a")])),
            ]),
            ctx,
          ]),
          "entries",
        ),
        "length",
      ),
      v(1),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// malformed checks and missing outputs fail without destroying the draft
fn check_malformed_checks_and_missing_outputs_fail_without_destroying() -> V {
  for
    checks in @host.entries(
      @host.sequence([
        v(""),
        v("  \n"),
        v("Source:\nSource:"),
        @web.call(
          @web.call(@web.global("Array"), "from", [
            obj([("length", v(21))]),
            v((__value : V, i : V) => @host.invoke(@web.global("String"), [i])),
          ]),
          "join",
          [v("\n")],
        ),
        @web.call(v("x"), "repeat", [v(513)]),
      ]),
    ) {
    let draft : V = @host.invoke(change, [
      ready(@web.undef()),
      obj([("kind", v("edit")), ("field", v("checks")), ("value", checks)]),
    ])
    @web.call(assertion, "match", [
      @web.opt(
        @host.invoke(step, [draft, obj([("kind", v("compare"))])]),
        "error",
      ),
      @web.create("RegExp", [v("1–20"), v("")]),
    ])
    |> ignore
  }
  for field in @host.entries(@host.sequence([v("input"), v("output")])) {
    let draft : V = @host.invoke(change, [
      ready(@web.undef()),
      obj([
        ("kind", v("edit")),
        ("field", field),
        ("reference", @host.invoke(reference_for, [v("a")])),
        ("value", v(" ")),
      ]),
    ])
    let result : V = @host.invoke(step, [draft, obj([("kind", v("compare"))])])
    @web.call(assertion, "match", [
      @web.opt(result, "error"),
      @web.create("RegExp", [v("Supply one fixed"), v("")]),
    ])
    |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(result, "state"), draft])
    |> ignore
  }
  let one : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([
      ("kind", v("remove")),
      ("reference", @host.invoke(reference_for, [v("a")])),
    ]),
  ])
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(step, [one, obj([("kind", v("compare"))])]), "error"),
    @web.create("RegExp", [v("two to four"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// boundary-sized text works; oversized edits fail without truncation
fn check_boundary_sized_text_works_oversized_edits_fail_without() -> V {
  let mut state : V = ready(@web.undef())
  ({
    state = @host.invoke(change, [
      state,
      obj([
        ("kind", v("edit")),
        ("field", v("input")),
        ("value", @web.call(v("x"), "repeat", [v(16384)])),
      ]),
    ])
    state
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(state, "input"), "length"),
    v(16384),
  ])
  |> ignore
  let too_long : V = @host.invoke(step, [
    state,
    obj([
      ("kind", v("edit")),
      ("field", v("input")),
      ("value", @web.call(v("x"), "repeat", [v(16385)])),
    ]),
  ])
  @web.call(assertion, "match", [
    @web.opt(too_long, "error"),
    @web.create("RegExp", [v("nothing was truncated"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [@web.opt(too_long, "state"), state])
  |> ignore
  @web.undef()
}

///|
/// Unicode, inert markup and case-sensitive checks remain exact supplied data
fn check_unicode_inert_markup_and_case_sensitive_checks_remain() -> V {
  let mut state : V = ready(
    @host.sequence([
      v("東京 😀 <script>bad()</script>"),
      v("東京 😀 <SCRIPT>bad()</SCRIPT>"),
    ]),
  )
  ({
    state = @host.invoke(change, [
      state,
      obj([
        ("kind", v("edit")),
        ("field", v("checks")),
        ("value", v("東京 😀\n<script>bad()</script>")),
      ]),
    ])
    state
  })
  |> ignore
  ({
    state = @host.invoke(change, [state, obj([("kind", v("compare"))])])
    state
  })
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(state, "preview"), "rows"), v(1)),
      "passed",
    ),
    @host.sequence([v(true), v(false)]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(state, "preview"), "model_executed"),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// forged score cannot make a failing supplied output selectable
fn check_forged_score_cannot_make_a_failing_supplied_output() -> V {
  let state : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([("kind", v("compare"))]),
  ])
  @host.put(
    @host.lookup(@web.opt(@web.opt(state, "preview"), "scores"), v(0)),
    "passed",
    v(2),
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        state,
        obj([
          ("kind", v("use")),
          ("reference", @host.invoke(reference_for, [v("a")])),
        ]),
      ]),
      "selection",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// identical exact retrieval reload preserves the work; key order is irrelevant
fn check_identical_exact_retrieval_reload_preserves_the_work_key() -> V {
  let state : V = @host.invoke(change, [
    ready(@web.undef()),
    obj([("kind", v("compare"))]),
  ])
  let ctx : V = @host.invoke(context, [])
  @host.put(
    @web.opt(ctx, "query"),
    "target_task",
    obj([
      ("record_digest", v("sha256:task")),
      ("record_version", v("1")),
      ("record_id", v("task")),
    ]),
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [state, obj([("kind", v("inspect"))]), ctx]),
      "preview_current",
    ),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(
      @host.invoke(step, [
        state,
        obj([
          ("kind", v("use")),
          ("reference", @host.invoke(reference_for, [v("b")])),
        ]),
        ctx,
      ]),
      "selection",
    ),
    @host.invoke(reference_for, [v("b")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// bad JSON and null requests return repairable data errors
fn check_bad_json_and_null_requests_return_repairable_data() -> V {
  @web.call(assertion, "ok", [
    @web.opt(
      @web.call(@web.global("JSON"), "parse", [
        @host.invoke(transition, [v("{")]),
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @web.call(@web.global("JSON"), "parse", [
        @host.invoke(transition, [v("null")]),
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "two accepted approaches compare exact shared checks without selecting a winner",
    ),
    v(check_two_accepted_approaches_compare_exact_shared_checks_without),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "explicit choice returns only exact selected reference; failing output cannot be chosen",
    ),
    v(check_explicit_choice_returns_only_exact_selected_reference_failing),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("ties remain explicit choices; equal failure is not a winner"),
    v(check_ties_remain_explicit_choices_equal_failure_is_not),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "all four candidates are compared; duplicate addition is idempotent and a fifth is rejected",
    ),
    v(check_all_four_candidates_are_compared_duplicate_addition_is),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("shortlist, input, check and output edits invalidate the exact preview"),
    v(check_shortlist_input_check_and_output_edits_invalidate_the),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "changed exact task, conditions, guidance, review or current-selection reference blocks reuse and preserves outputs",
    ),
    v(check_changed_exact_task_conditions_guidance_review_or_current),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("missing or untrusted retrieval cannot seed a shortlist"),
    v(check_missing_or_untrusted_retrieval_cannot_seed_a_shortlist),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "incomplete, rejected, automated, unauthorized and wrong-subject reviews never enter comparison",
    ),
    v(
      check_incomplete_rejected_automated_unauthorized_and_wrong_subject_reviews,
    ),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "scope and invalidation conditions are rechecked without topic broadening",
    ),
    v(check_scope_and_invalidation_conditions_are_rechecked_without_topic),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "repeat or stale rendered callbacks cannot remove, compare, clear or choose newer work",
    ),
    v(check_repeat_or_stale_rendered_callbacks_cannot_remove_compare),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "pending host request blocks edits and duplicate use, clear, remove and compare",
    ),
    v(check_pending_host_request_blocks_edits_and_duplicate_use),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("clear and removal remain possible when context is missing or malformed"),
    v(check_clear_and_removal_remain_possible_when_context_is),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("malformed checks and missing outputs fail without destroying the draft"),
    v(check_malformed_checks_and_missing_outputs_fail_without_destroying),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("boundary-sized text works; oversized edits fail without truncation"),
    v(check_boundary_sized_text_works_oversized_edits_fail_without),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "Unicode, inert markup and case-sensitive checks remain exact supplied data",
    ),
    v(check_unicode_inert_markup_and_case_sensitive_checks_remain),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("forged score cannot make a failing supplied output selectable"),
    v(check_forged_score_cannot_make_a_failing_supplied_output),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "identical exact retrieval reload preserves the work; key order is irrelevant",
    ),
    v(check_identical_exact_retrieval_reload_preserves_the_work_key),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("bad JSON and null requests return repairable data errors"),
    v(check_bad_json_and_null_requests_return_repairable_data),
  ])
  |> ignore
}
