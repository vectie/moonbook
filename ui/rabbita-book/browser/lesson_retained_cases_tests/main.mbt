///|
using @values {type V, v, truthy, number, string, obj}

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let extract : V = v(@bridges.lesson_retained_cases_json)

///|
let reduce : V = v(@bridges.lesson_revision_rehearsal_transition_json)

///|
let clone : V = v((x : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @web.call(@web.global("JSON"), "stringify", [x]),
  ])
})

///|
let catalog : V = v((c : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(extract, [@web.call(@web.global("JSON"), "stringify", [c])]),
  ])
})

///|
let reference : V = v((n : V) => {
  obj([
    ("record_id", v("lesson")),
    ("record_version", @host.invoke(@web.global("String"), [n])),
    ("record_digest", @host.combine(v("exact-"), n)),
  ])
})

///|
let step : V = v((s : V, a : V, arg_2 : V, arg_3 : V) => {
  let c : V = @host.default_value(arg_2, () => context())
  let pending : V = @host.default_value(arg_3, () => v(false))
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(reduce, [
      @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", s),
          ("context", c),
          ("retained_cases", @host.invoke(catalog, [c])),
          ("pending", pending),
          (
            "action",
            @host.merge([
              obj([
                (
                  "expected_change",
                  @web.opt(@web.opt(c, "binding"), "change_id"),
                ),
                (
                  "expected_epoch",
                  @web.opt(@web.opt(c, "binding"), "rehearsal_epoch"),
                ),
                (
                  "expected_revision",
                  @host.coalesce(@web.opt(s, "revision"), () => @values.absent),
                ),
              ]),
              a,
              obj([]),
            ]),
          ),
        ]),
      ]),
    ]),
  ])
})

///|
fn context() -> V {
  let lesson : V = obj([
    ("guidance", v("Current guidance")),
    ("lesson_id", v("family")),
  ])
  let r : V = obj([
    ("contract_version", v("moonbook.outcome-lesson-rehearsal.v1")),
    ("lesson", lesson),
    ("example_input", v("Example <&> 東京\n original ")),
    ("baseline_output", v("unsupported")),
    ("corrected_output", v("  Source: known 東京\n exact  ")),
    ("required_text", @host.sequence([v("Source:"), v("known")])),
  ])
  return obj([
    ("eligible", v(true)),
    ("original_guidance", @web.opt(lesson, "guidance")),
    (
      "binding",
      obj([
        ("change_id", v("draft1")),
        ("rehearsal_epoch", v("owner1")),
        ("original", @host.invoke(reference, [v(1)])),
        (
          "record",
          obj([
            ("record", @host.invoke(reference, [v(1)])),
            (
              "payload",
              obj([
                ("candidate_schema", v("outcome_lesson.rehearsed.v1")),
                ("outcome_lesson", lesson),
                ("rehearsal", r),
              ]),
            ),
          ]),
        ),
        ("current", @host.invoke(reference, [v(1)])),
        ("head", @host.invoke(reference, [v("review")])),
        (
          "accepted_reviews",
          @host.sequence([@host.invoke(reference, [v("review")])]),
        ),
        (
          "reviews",
          @host.sequence([
            @host.sequence([
              obj([
                ("receipt", @host.invoke(reference, [v("review")])),
                ("reviewer", v("Named person")),
                ("summary", v("Accepted")),
              ]),
            ]),
          ]),
        ),
        (
          "fields",
          obj([
            ("guidance", v("New guidance")),
            ("reason", v("Improve adverse behavior")),
            ("applicability", v("scope=A")),
            ("invalidation", v("")),
          ]),
        ),
      ]),
    ),
  ])
}

///|
fn change(s : V, a : V, c : V) -> V {
  let r : V = @host.invoke(step, [s, a, c])
  @web.call(assertion, "equal", [@web.opt(r, "error"), @web.undef()]) |> ignore
  return @web.opt(r, "state")
}

///|
fn ready(arg_0 : V) -> V {
  let c : V = @host.default_value(arg_0, () => context())
  let mut s : V = change(
    @values.absent,
    obj([("kind", v("reuse")), ("case_id", v("retained-1"))]),
    c,
  )
  ({
    s = change(
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-1")),
        ("field", v("revised")),
        ("value", v("Source: known new output")),
      ]),
      c,
    )
    s
  })
  |> ignore
  for
    element_2083 in @host.entries(
      @web.call(@web.global("Object"), "entries", [
        obj([
          ("name", v("New adverse example")),
          ("input", v("A new task")),
          ("original", v("unsupported")),
          ("revised", v("Source: uncertainty")),
          ("required", v("Source:\nuncertainty")),
          ("forbidden", v("invented")),
        ]),
      ]),
    ) {
    let group_2083 : V = element_2083
    let field : V = @web.opt(group_2083, "0")
    let value : V = @web.opt(group_2083, "1")
    ({
      s = change(
        s,
        obj([
          ("kind", v("edit")),
          ("case_id", v("case-2")),
          ("field", field),
          ("value", value),
        ]),
        c,
      )
      s
    })
    |> ignore
  }
  return s
}

///|
fn next_context() -> V {
  let c : V = context()
  let staged : V = @host.invoke(step, [
    change(ready(c), obj([("kind", v("compare"))]), c),
    obj([("kind", v("stage"))]),
    c,
  ])
  let next : V = @host.invoke(clone, [c])
  let lesson : V = @host.merge([
    obj([]),
    @web.opt(
      @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
      "outcome_lesson",
    ),
    obj([("guidance", @web.opt(@web.opt(staged, "stage"), "guidance"))]),
  ])
  @host.put(next, "original_guidance", @web.opt(lesson, "guidance")) |> ignore
  @host.put(
    @web.opt(next, "binding"),
    "original",
    @host.invoke(reference, [v(2)]),
  )
  |> ignore
  @host.put(
    @web.opt(next, "binding"),
    "record",
    obj([
      ("record", @host.invoke(reference, [v(2)])),
      (
        "payload",
        obj([
          ("candidate_schema", v("outcome_lesson.v2")),
          ("outcome_lesson", lesson),
          (
            "revision",
            obj([
              ("contract_version", v("moonbook.outcome-lesson-revision.v1")),
              ("lesson", lesson),
              ("supersedes", @web.opt(@web.opt(c, "binding"), "original")),
              ("reason", @web.opt(@web.opt(staged, "stage"), "reason")),
            ]),
          ),
        ]),
      ),
    ]),
  )
  |> ignore
  @host.put(
    @web.opt(next, "binding"),
    "current",
    @host.invoke(reference, [v(2)]),
  )
  |> ignore
  @host.put(@web.opt(next, "binding"), "change_id", v("draft2")) |> ignore
  @host.put(
    @web.opt(@web.opt(next, "binding"), "fields"),
    "guidance",
    v("Third guidance"),
  )
  |> ignore
  return next
}

///|
/// reuse accepted v1 example preserves exact source/output, leaves fresh output blank and requires compare
fn check_reuse_accepted_v1_example_preserves_exact_source_output() -> V {
  let c : V = context()
  let before : V = @web.call(@web.global("JSON"), "stringify", [c])
  let r : V = @host.invoke(step, [
    @values.absent,
    obj([("kind", v("reuse")), ("case_id", v("retained-1"))]),
    c,
  ])
  @web.call(assertion, "equal", [@web.opt(r, "error"), @web.undef()]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(r, "state"), "cases"), "length"),
    v(2),
  ])
  |> ignore
  let first : V = @host.lookup(@web.opt(@web.opt(r, "state"), "cases"), v(0))
  @web.call(assertion, "equal", [
    @web.opt(first, "input"),
    @web.opt(
      @web.opt(
        @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
        "rehearsal",
      ),
      "example_input",
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(first, "original"),
    @web.opt(
      @web.opt(
        @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
        "rehearsal",
      ),
      "corrected_output",
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(first, "revised"), v("")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@web.opt(first, "retained_from"), "lesson"),
    @web.opt(@web.opt(c, "binding"), "original"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@web.opt(first, "retained_from"), "review_receipts"),
    @host.sequence([@host.invoke(reference, [v("review")])]),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(first, "kind"), v("useful")])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(r, "state"), "cases"), v(1)),
      "kind",
    ),
    v("adverse"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [c]),
    before,
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        @web.opt(r, "state"),
        obj([("kind", v("compare"))]),
        c,
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [@web.opt(r, "state"), obj([("kind", v("stage"))]), c]),
      "stage",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// connected comparison and stage persist attribution through normal revision rationale
fn check_connected_comparison_and_stage_persist_attribution_through_normal() -> V {
  let c : V = context()
  let s : V = ready(c)
  let r : V = @host.invoke(step, [
    change(s, obj([("kind", v("compare"))]), c),
    obj([("kind", v("stage"))]),
    c,
  ])
  @web.call(assertion, "equal", [@web.opt(r, "error"), @web.undef()]) |> ignore
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(@web.opt(@web.opt(r, "stage"), "reason"), "slice", [
      @host.combine(
        @web.call(@web.opt(@web.opt(r, "stage"), "reason"), "indexOf", [v("\n")]),
        v(1),
      ),
    ]),
  ])
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(0)), "retained_from"),
    @web.opt(
      @host.lookup(@web.opt(@host.invoke(catalog, [c]), "items"), v(0)),
      "retained_from",
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(0)), "original_output"),
    @web.opt(
      @web.opt(
        @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
        "rehearsal",
      ),
      "corrected_output",
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(0)), "revised_output"),
    v("Source: known new output"),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(report, "model_executed"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(report, "factual_review_complete"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(report, "activation_authorized"),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// reopened accepted v2 revision supplies newly successful outputs, preserving prior record and avoiding recursive report copying
fn check_reopened_accepted_v2_revision_supplies_newly_successful_outputs() -> V {
  let c : V = next_context()
  let before : V = @web.call(@web.global("JSON"), "stringify", [c])
  let items : V = @web.opt(@host.invoke(catalog, [c]), "items")
  @web.call(assertion, "equal", [@web.opt(items, "length"), v(2)]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(items, v(0)), "original"),
    v("Source: known new output"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(items, v(1)), "original"),
    v("Source: uncertainty"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@web.opt(@host.lookup(items, v(0)), "retained_from"), "lesson"),
    @host.invoke(reference, [v(2)]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@host.lookup(items, v(0)), "retained_from"),
      "source_kind",
    ),
    v("contrasting_revision"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@host.lookup(items, v(0)), "retained_from"),
      "source_case_id",
    ),
    v("case-1"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@host.lookup(items, v(0)), "retained_from"),
      "prior_retained_from",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(
        @web.opt(
          change(
            @values.absent,
            obj([("kind", v("reuse")), ("case_id", v("retained-2"))]),
            c,
          ),
          "cases",
        ),
        v(0),
      ),
      "revised",
    ),
    v(""),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [c]),
    before,
  ])
  |> ignore
  @web.undef()
}

///|
/// remembered old fields cannot be edited, duplicate import rejected, explicit removal permits manual work
fn check_remembered_old_fields_cannot_be_edited_duplicate_import() -> V {
  let c : V = context()
  let s : V = ready(c)
  for
    field in @host.entries(
      @host.sequence([
        v("name"),
        v("input"),
        v("original"),
        v("required"),
        v("forbidden"),
      ]),
    ) {
    let r : V = @host.invoke(step, [
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-1")),
        ("field", field),
        ("value", v("changed")),
      ]),
      c,
    ])
    @web.call(assertion, "match", [
      @web.opt(r, "error"),
      @web.create("RegExp", [v("read-only"), v("")]),
    ])
    |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(r, "state"), s]) |> ignore
  }
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("reuse")), ("case_id", v("retained-1"))]),
        c,
      ]),
      "error",
    ),
    @web.create("RegExp", [v("already"), v("")]),
  ])
  |> ignore
  let mut more : V = change(
    s,
    obj([("kind", v("add")), ("case_kind", v("useful"))]),
    c,
  )
  ({
    more = change(
      more,
      obj([("kind", v("remove")), ("case_id", v("case-1"))]),
      c,
    )
    more
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.opt(more, "cases"), "some", [
      v((x : V) => @web.opt(x, "retained_from")),
    ]),
    v(false),
  ])
  |> ignore
  ({
    more = change(
      more,
      obj([("kind", v("reuse")), ("case_id", v("retained-1"))]),
      c,
    )
    more
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(more, "cases"), "filter", [
        v((x : V) => @web.opt(x, "retained_from")),
      ]),
      "length",
    ),
    v(1),
  ])
  |> ignore
  @web.undef()
}

///|
/// tampered remembered state cannot be compared or staged as retained experience
fn check_tampered_remembered_state_cannot_be_compared_or_staged() -> V {
  let c : V = context()
  for
    field in @host.entries(
      @host.sequence([
        v("name"),
        v("input"),
        v("original"),
        v("required"),
        v("forbidden"),
        v("kind"),
      ]),
    ) {
    let s : V = ready(c)
    @host.put(
      @host.lookup(@web.opt(s, "cases"), v(0)),
      string(field),
      v("forged"),
    )
    |> ignore
    @web.call(assertion, "match", [
      @web.opt(
        @host.invoke(step, [s, obj([("kind", v("compare"))]), c]),
        "error",
      ),
      @web.create("RegExp", [v("remembered baseline|malformed"), v("")]),
    ])
    |> ignore
  }
  let s : V = ready(c)
  @host.put(
    @web.opt(
      @web.opt(@host.lookup(@web.opt(s, "cases"), v(0)), "retained_from"),
      "lesson",
    ),
    "record_digest",
    v("changed"),
  )
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("compare"))]), c]), "error"),
    @web.create("RegExp", [v("remembered baseline"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// editing a fresh revised output invalidates preview and a regression must be repaired
fn check_editing_a_fresh_revised_output_invalidates_preview_and() -> V {
  let c : V = context()
  let mut s : V = change(ready(c), obj([("kind", v("compare"))]), c)
  ({
    s = change(
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-1")),
        ("field", v("revised")),
        ("value", v("forgot prior behavior")),
      ]),
      c,
    )
    s
  })
  |> ignore
  @web.call(assertion, "equal", [@web.opt(s, "preview"), @values.absent])
  |> ignore
  ({
    s = change(s, obj([("kind", v("compare"))]), c)
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(s, "preview"), "ready"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("stage"))]), c]), "error"),
  ])
  |> ignore
  ({
    s = change(
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-1")),
        ("field", v("revised")),
        ("value", v("Source: known fixed")),
      ]),
      c,
    )
    s
  })
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        change(s, obj([("kind", v("compare"))]), c),
        obj([("kind", v("stage"))]),
        c,
      ]),
      "stage",
    ),
  ])
  |> ignore
  @web.undef()
}

///|
/// stale source, current, reviews, epoch and pending controls retain cases but refuse reuse
fn check_stale_source_current_reviews_epoch_and_pending_controls() -> V {
  let c : V = next_context()
  let s : V = change(
    @values.absent,
    obj([("kind", v("reuse")), ("case_id", v("retained-1"))]),
    c,
  )
  for
    mutate in @host.entries(
      @host.sequence([
        v((x : V) => @host.put(x, "eligible", v(false))),
        v((x : V) => {
          @host.put(
            @web.opt(@web.opt(x, "binding"), "original"),
            "record_digest",
            v("changed"),
          )
        }),
        v((x : V) => {
          @host.put(
            @web.opt(x, "binding"),
            "current",
            @host.invoke(reference, [v(0)]),
          )
        }),
        v((x : V) => {
          @host.put(
            @host.lookup(
              @host.lookup(@web.opt(@web.opt(x, "binding"), "reviews"), v(0)),
              v(0),
            ),
            "receipt",
            @host.invoke(reference, [v("other")]),
          )
        }),
        v((x : V) => {
          @host.put(@web.opt(x, "binding"), "rehearsal_epoch", v("other"))
        }),
      ]),
    ) {
    let newer : V = @host.invoke(clone, [c])
    @host.invoke(mutate, [newer]) |> ignore
    let r : V = @host.invoke(step, [
      s,
      obj([("kind", v("reuse")), ("case_id", v("retained-2"))]),
      newer,
    ])
    @web.call(assertion, "ok", [@web.opt(r, "error")]) |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(r, "state"), s]) |> ignore
  }
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("reuse")), ("case_id", v("retained-2"))]),
        c,
        v(true),
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([
          ("kind", v("reuse")),
          ("case_id", v("retained-2")),
          ("expected_revision", v(-number(v(1)))),
        ]),
        c,
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.undef()
}

///|
/// same-input manual example prevents accidental duplicate retained baseline
fn check_same_input_manual_example_prevents_accidental_duplicate_retained() -> V {
  let c : V = context()
  let mut s : V = change(@values.absent, obj([("kind", v("begin"))]), c)
  ({
    s = change(
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-1")),
        ("field", v("input")),
        (
          "value",
          @web.opt(
            @web.opt(
              @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
              "rehearsal",
            ),
            "example_input",
          ),
        ),
      ]),
      c,
    )
    s
  })
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        s,
        obj([("kind", v("reuse")), ("case_id", v("retained-1"))]),
        c,
      ]),
      "error",
    ),
    @web.create("RegExp", [v("already"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// five remembered cases and one new adverse case fit; a sixth remembered case cannot evict work
fn check_five_remembered_cases_and_one_new_adverse_case() -> V {
  let c : V = next_context()
  let revision : V = @web.opt(
    @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
    "revision",
  )
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(
      @web.call(
        @web.call(@web.opt(revision, "reason"), "split", [v("\n")]),
        "slice",
        [v(1)],
      ),
      "join",
      [v("\n")],
    ),
  ])
  for i = v(2); truthy(v(number(i) < number(v(6)))); i = v(number(i) + 1.0) {
    @web.call(@web.opt(report, "cases"), "push", [
      @host.merge([
        obj([]),
        @host.invoke(clone, [@host.lookup(@web.opt(report, "cases"), v(0))]),
        obj([
          ("id", @host.combine(v("case-"), @host.combine(i, v(1)))),
          ("name", @host.combine(v("Old "), i)),
          ("input", @host.combine(v("Retained example "), i)),
        ]),
      ]),
    ])
    |> ignore
  }
  @host.put(
    revision,
    "reason",
    @host.combine(
      @host.combine(
        @host.lookup(
          @web.call(@web.opt(revision, "reason"), "split", [v("\n")]),
          v(0),
        ),
        v("\n"),
      ),
      @web.call(@web.global("JSON"), "stringify", [report]),
    ),
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@host.invoke(catalog, [c]), "items"), "length"),
    v(6),
  ])
  |> ignore
  let mut s : V = @values.absent
  for i = v(1); truthy(v(number(i) <= number(v(5)))); i = v(number(i) + 1.0) {
    ({
      s = change(
        s,
        obj([
          ("kind", v("reuse")),
          ("case_id", @host.combine(v("retained-"), i)),
        ]),
        c,
      )
      s
    })
    |> ignore
  }
  @web.call(assertion, "equal", [@web.opt(@web.opt(s, "cases"), "length"), v(6)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(s, "cases"), "filter", [
        v((v_value : V) => @web.opt(v_value, "retained_from")),
      ]),
      "length",
    ),
    v(5),
  ])
  |> ignore
  let r : V = @host.invoke(step, [
    s,
    obj([("kind", v("reuse")), ("case_id", v("retained-6"))]),
    c,
  ])
  @web.call(assertion, "ok", [@web.opt(r, "error")]) |> ignore
  @web.call(assertion, "deepEqual", [@web.opt(r, "state"), s]) |> ignore
  @web.undef()
}

///|
/// v1 larger legacy limits or line-changing checks are visibly unavailable, never truncated
fn check_v1_larger_legacy_limits_or_line_changing_checks() -> V {
  for
    mutate in @host.entries(
      @host.sequence([
        v((r : V) => {
          @host.put(r, "example_input", @web.call(v("x"), "repeat", [v(8193)]))
        }),
        v((r : V) => {
          @host.put(
            r,
            "corrected_output",
            @host.combine(
              v("Source: known"),
              @web.call(v("x"), "repeat", [v(8193)]),
            ),
          )
        }),
        v((r : V) => {
          @host.put(
            r,
            "required_text",
            @host.sequence([@web.call(v("x"), "repeat", [v(257)])]),
          )
          |> ignore
          @host.put(
            r,
            "corrected_output",
            @host.lookup(@web.opt(r, "required_text"), v(0)),
          )
          |> ignore
          @web.undef()
        }),
        v((r : V) => {
          @host.put(r, "required_text", @host.sequence([v(" a ")])) |> ignore
          @host.put(r, "corrected_output", v(" a ")) |> ignore
          @web.undef()
        }),
        v((r : V) => {
          @host.put(r, "required_text", @host.sequence([v("a\nb")])) |> ignore
          @host.put(r, "corrected_output", v("a\nb")) |> ignore
          @web.undef()
        }),
      ]),
    ) {
    let c : V = context()
    @host.invoke(mutate, [
      @web.opt(
        @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
        "rehearsal",
      ),
    ])
    |> ignore
    let before : V = @web.call(@web.global("JSON"), "stringify", [c])
    let r : V = @host.invoke(catalog, [c])
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(r, "items"), "length"),
      v(0),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(r, "unavailable"), "length"),
      v(1),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.call(@web.global("JSON"), "stringify", [c]),
      before,
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// malformed, rejected, unlinked, unsupported and incompatible retained records have no reusable cases
fn check_malformed_rejected_unlinked_unsupported_and_incompatible_retained_records() -> V {
  let mutators : V = @host.sequence([
    v((c : V) => @host.put(c, "eligible", v(false))),
    v((c : V) => {
      @host.put(
        @web.opt(@web.opt(c, "binding"), "record"),
        "record",
        @host.invoke(reference, [v(9)]),
      )
    }),
    v((c : V) => {
      @host.put(@web.opt(c, "binding"), "reviews", @host.sequence([]))
    }),
    v((c : V) => @host.put(c, "original_guidance", v("different"))),
    v((c : V) => {
      @host.put(
        @web.opt(
          @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
          "rehearsal",
        ),
        "lesson",
        obj([("guidance", v("wrong"))]),
      )
    }),
    v((c : V) => {
      @host.put(
        @web.opt(
          @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
          "rehearsal",
        ),
        "corrected_output",
        v("failed"),
      )
    }),
    v((c : V) => {
      @host.put(
        @web.opt(
          @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
          "rehearsal",
        ),
        "baseline_output",
        v("Source: known"),
      )
    }),
    v((c : V) => {
      @host.put(
        @web.opt(
          @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
          "rehearsal",
        ),
        "required_text",
        @host.sequence([v("Source:"), v("Source:")]),
      )
    }),
    v((c : V) => {
      @host.put(
        @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
        "candidate_schema",
        v("outcome_lesson.v1"),
      )
    }),
  ])
  for mutate in @host.entries(mutators) {
    let c : V = context()
    @host.invoke(mutate, [c]) |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(@host.invoke(catalog, [c]), "items"), "length"),
      v(0),
    ])
    |> ignore
  }
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @web.call(@web.global("JSON"), "parse", [
          @host.invoke(extract, [v("{")]),
        ]),
        "items",
      ),
      "length",
    ),
    v(0),
  ])
  |> ignore
  @web.undef()
}

///|
/// v2 report recomputation rejects forged results, different guidance, missing predecessor and absent marker
fn check_v2_report_recomputation_rejects_forged_results_different_guidance() -> V {
  for
    mutate in @host.entries(
      @host.sequence([
        v((r : V) => @host.put(r, "ready", v(false))),
        v((r : V) => @host.put(r, "model_executed", v(true))),
        v((r : V) => @host.put(r, "factual_review_complete", v(true))),
        v((r : V) => @host.put(r, "activation_authorized", v(true))),
        v((r : V) => @host.put(r, "revised_guidance", v("other"))),
        v((r : V) => {
          @host.put(r, "source_lesson", @host.invoke(reference, [v(9)]))
        }),
        v((r : V) => {
          @host.put(
            @host.lookup(
              @web.opt(@host.lookup(@web.opt(r, "cases"), v(0)), "checks"),
              v(0),
            ),
            "revised_passed",
            v(false),
          )
        }),
        v((r : V) => {
          @host.put(@host.lookup(@web.opt(r, "cases"), v(0)), "total", v(99))
        }),
        v((r : V) => {
          @host.put(
            @host.lookup(@web.opt(r, "cases"), v(0)),
            "revised_output",
            v("failed"),
          )
        }),
        v((r : V) => {
          @host.put(
            @host.lookup(@web.opt(r, "cases"), v(1)),
            "input",
            @web.opt(@host.lookup(@web.opt(r, "cases"), v(0)), "input"),
          )
        }),
        v((r : V) => {
          @host.put(
            @host.lookup(@web.opt(r, "cases"), v(1)),
            "kind",
            v("useful"),
          )
        }),
      ]),
    ) {
    let c : V = next_context()
    let v_value : V = @web.opt(
      @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
      "revision",
    )
    let lines : V = @web.call(@web.opt(v_value, "reason"), "split", [v("\n")])
    let r : V = @web.call(@web.global("JSON"), "parse", [
      @web.call(@web.call(lines, "slice", [v(1)]), "join", [v("\n")]),
    ])
    @host.invoke(mutate, [r]) |> ignore
    @host.put(
      v_value,
      "reason",
      @host.combine(
        @host.combine(@host.lookup(lines, v(0)), v("\n")),
        @web.call(@web.global("JSON"), "stringify", [r]),
      ),
    )
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(@host.invoke(catalog, [c]), "items"), "length"),
      v(0),
    ])
    |> ignore
  }
  let c : V = next_context()
  @host.put(
    @web.opt(
      @web.opt(@web.opt(@web.opt(c, "binding"), "record"), "payload"),
      "revision",
    ),
    "reason",
    v("Ordinary authored reason"),
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@host.invoke(catalog, [c]), "items"), "length"),
    v(0),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "reuse accepted v1 example preserves exact source/output, leaves fresh output blank and requires compare",
    ),
    v(check_reuse_accepted_v1_example_preserves_exact_source_output),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "connected comparison and stage persist attribution through normal revision rationale",
    ),
    v(check_connected_comparison_and_stage_persist_attribution_through_normal),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "reopened accepted v2 revision supplies newly successful outputs, preserving prior record and avoiding recursive report copying",
    ),
    v(check_reopened_accepted_v2_revision_supplies_newly_successful_outputs),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "remembered old fields cannot be edited, duplicate import rejected, explicit removal permits manual work",
    ),
    v(check_remembered_old_fields_cannot_be_edited_duplicate_import),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "tampered remembered state cannot be compared or staged as retained experience",
    ),
    v(check_tampered_remembered_state_cannot_be_compared_or_staged),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "editing a fresh revised output invalidates preview and a regression must be repaired",
    ),
    v(check_editing_a_fresh_revised_output_invalidates_preview_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "stale source, current, reviews, epoch and pending controls retain cases but refuse reuse",
    ),
    v(check_stale_source_current_reviews_epoch_and_pending_controls),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "same-input manual example prevents accidental duplicate retained baseline",
    ),
    v(check_same_input_manual_example_prevents_accidental_duplicate_retained),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "five remembered cases and one new adverse case fit; a sixth remembered case cannot evict work",
    ),
    v(check_five_remembered_cases_and_one_new_adverse_case),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "v1 larger legacy limits or line-changing checks are visibly unavailable, never truncated",
    ),
    v(check_v1_larger_legacy_limits_or_line_changing_checks),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "malformed, rejected, unlinked, unsupported and incompatible retained records have no reusable cases",
    ),
    v(
      check_malformed_rejected_unlinked_unsupported_and_incompatible_retained_records,
    ),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "v2 report recomputation rejects forged results, different guidance, missing predecessor and absent marker",
    ),
    v(check_v2_report_recomputation_rejects_forged_results_different_guidance),
  ])
  |> ignore
}
