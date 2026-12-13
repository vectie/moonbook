///|
using @values {type V, v, truthy, number, string, obj}

///|
using @host {same}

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
let clone : V = v((x : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @web.call(@web.global("JSON"), "stringify", [x]),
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
            ("guidance", v("Revised rule")),
            ("reason", v("Improve adverse behavior")),
            ("applicability", v("customer=A")),
            ("invalidation", v("state=stale")),
          ]),
        ),
      ]),
    ),
  ])
})

///|
let step : V = v((state : V, action : V, arg_2 : V) => {
  let group_964 : V = @host.default_value(arg_2, () => obj([]))
  let context : V = @host.default_value(@web.opt(group_964, "context"), () => {
    @host.invoke(ctx, [])
  })
  let pending : V = @host.default_value(@web.opt(group_964, "pending"), () => {
    v(false)
  })
  let request_id : V = @host.default_value(@web.opt(group_964, "request_id"), () => {
    v(1)
  })
  let retained_cases : V = @web.opt(group_964, "retained_cases")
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
            ("expected_request", request_id),
          ]),
          action,
          obj([]),
        ]),
      ),
      ("context", context),
      ("pending", pending),
      ("request_id", request_id),
      ("retained_cases", retained_cases),
    ]),
  ])
})

///|
let change : V = v((s : V, a : V, o : V) => {
  let r : V = @host.invoke(step, [s, a, o])
  @web.call(assertion, "equal", [@web.opt(r, "error"), @web.undef()]) |> ignore
  return @web.opt(r, "state")
})

///|
let initial : V = v(() => {
  @host.invoke(change, [@values.absent, obj([("kind", v("begin"))])])
})

///|
let header : V = v("kind,name,input,original,revised,required,forbidden")

///|
let useful : V = obj([
  ("kind", v("useful")),
  ("name", v("Useful <&> 東京")),
  ("input", v("Known task")),
  ("original", v("Source: retained")),
  ("revised", v("Source: retained")),
  ("required", v("Source:")),
  ("forbidden", v("invented")),
])

///|
let adverse : V = obj([
  ("kind", v("adverse")),
  ("name", v("Adverse")),
  ("input", v("Ambiguous task")),
  ("original", v("invented")),
  ("revised", v("Source: uncertainty")),
  ("required", v("Source:\nuncertainty")),
  ("forbidden", v("invented")),
])

///|
let quote : V = v((v_value : V) => {
  @host.combine(
    @host.combine(
      v("\""),
      @web.call(v_value, "replaceAll", [v("\""), v("\"\"")]),
    ),
    v("\""),
  )
})

///|
let csv : V = v((arg_0 : V, arg_1 : V) => {
  let rows : V = @host.default_value(arg_0, () => {
    @host.sequence([useful, adverse])
  })
  let newline : V = @host.default_value(arg_1, () => v("\n"))
  @host.combine(
    @host.combine(header, newline),
    @web.call(
      @web.call(rows, "map", [
        v((r : V) => {
          @web.call(
            @web.call(
              @web.call(@web.global("Object"), "keys", [useful]),
              "map",
              [v((k : V) => @host.invoke(quote, [@host.lookup(r, k)]))],
            ),
            "join",
            [v(",")],
          )
        }),
      ]),
      "join",
      [newline],
    ),
  )
})

///|
let preview : V = v((arg_0 : V, arg_1 : V, o : V) => {
  let text : V = @host.default_value(arg_0, () => @host.invoke(csv, []))
  let state : V = @host.default_value(arg_1, () => @host.invoke(initial, []))
  @host.invoke(change, [
    @host.invoke(change, [
      state,
      obj([("kind", v("csv_edit")), ("value", text)]),
      o,
    ]),
    obj([("kind", v("csv_preview"))]),
    o,
  ])
})

///|
let errors : V = v((s : V) => {
  @web.call(
    @web.call(
      @web.opt(@web.opt(@web.opt(s, "intake"), "preview"), "errors"),
      "map",
      [
        v((e : V) => {
          v(
            string(@web.opt(e, "field")) + ": " + string(@web.opt(e, "message")),
          )
        }),
      ],
    ),
    "join",
    [v("\n")],
  )
})

///|
/// exact production CSV flows preview, explicit atomic import, compare, and ordinary staged report
fn check_exact_production_csv_flows_preview_explicit_atomic_import() -> V {
  let base : V = @host.invoke(initial, [])
  let p : V = @host.invoke(preview, [@host.invoke(csv, []), base])
  @web.call(assertion, "deepEqual", [
    @web.opt(p, "cases"),
    @web.opt(base, "cases"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(
      @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "plan"),
      "map",
      [
        v((p : V) => {
          @host.sequence([@web.opt(p, "id"), @web.opt(p, "operation")])
        }),
      ],
    ),
    @host.sequence([
      @host.sequence([v("case-1"), v("fill_empty")]),
      @host.sequence([v("case-2"), v("fill_empty")]),
    ]),
  ])
  |> ignore
  let imported : V = @host.invoke(change, [p, obj([("kind", v("csv_import"))])])
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(imported, "cases"), "map", [
      v((arg_0 : V) => {
        let group_2641 : V = arg_0
        let c : V = @host.merge([obj([]), group_2641])
        @web.invoke(@web.global("Reflect"), "deleteProperty", [c, v("id")])
        c
      }),
    ]),
    @host.sequence([useful, adverse]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(imported, "intake"), "preview"),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(imported, "preview"), @values.absent])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(imported, "staged"), v(false)])
  |> ignore
  let compared : V = @host.invoke(change, [
    imported,
    obj([("kind", v("compare"))]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(compared, "preview"), "ready"),
    v(true),
  ])
  |> ignore
  let staged : V = @host.invoke(step, [compared, obj([("kind", v("stage"))])])
  @web.call(assertion, "ok", [@web.opt(staged, "stage")]) |> ignore
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(
      @web.call(
        @web.call(@web.opt(@web.opt(staged, "stage"), "reason"), "split", [
          v("\n"),
        ]),
        "slice",
        [v(1)],
      ),
      "join",
      [v("\n")],
    ),
  ])
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(report, "cases"), "map", [
      v((c : V) => @web.opt(c, "input")),
    ]),
    @host.sequence([@web.opt(useful, "input"), @web.opt(adverse, "input")]),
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
  @web.call(assertion, "deepEqual", [
    @web.opt(report, "source_lesson"),
    @web.opt(@web.opt(@host.invoke(ctx, []), "binding"), "original"),
  ])
  |> ignore
  @web.undef()
}

///|
/// BOM, CRLF, embedded multiline, escaped quotes, commas, Unicode and exact whitespace survive
fn check_bom_crlf_embedded_multiline_escaped_quotes_commas_unicode() -> V {
  let row : V = @host.merge([
    obj([]),
    useful,
    obj([
      ("name", v("  \"Useful\", 東京 😀  ")),
      ("input", v("line one,\r\n\"line two\"")),
      ("original", v("  Source:\r\n retained  ")),
      ("revised", v("")),
    ]),
  ])
  let p : V = @host.invoke(preview, [
    @host.combine(
      @host.combine(
        v("﻿"),
        @host.invoke(csv, [@host.sequence([row]), v("\r\n")]),
      ),
      v("\r\n"),
    ),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
    v(true),
    @host.invoke(errors, [p]),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(
      @host.lookup(
        @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "rows"),
        v(0),
      ),
      "value",
    ),
    row,
  ])
  |> ignore
  let s : V = @host.invoke(change, [p, obj([("kind", v("csv_import"))])])
  @web.call(assertion, "deepEqual", [
    @host.lookup(@web.opt(s, "cases"), v(0)),
    @host.merge([obj([("id", v("case-1"))]), row, obj([])]),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("compare"))])]), "error"),
    @web.create("RegExp", [v("supply"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// revised output is optional at intake and stays editable through existing authoring
fn check_revised_output_is_optional_at_intake_and_stays() -> V {
  let p : V = @host.invoke(preview, [
    @host.invoke(csv, [
      @host.sequence([
        @host.merge([obj([]), useful, obj([("revised", v(""))])]),
        adverse,
      ]),
    ]),
  ])
  let mut s : V = @host.invoke(change, [p, obj([("kind", v("csv_import"))])])
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(s, "cases"), v(0)), "revised"),
    v(""),
  ])
  |> ignore
  ({
    s = @host.invoke(change, [
      s,
      obj([
        ("kind", v("edit")),
        ("case_id", v("case-1")),
        ("field", v("revised")),
        ("value", v("Source: retained")),
      ]),
    ])
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @host.invoke(change, [s, obj([("kind", v("compare"))])]),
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
/// filled manual cases and retained baselines are preserved; only empty same-kind slots are used
fn check_filled_manual_cases_and_retained_baselines_are_preserved() -> V {
  let retained : V = @host.merge([
    obj([("id", v("case-1"))]),
    useful,
    obj([
      (
        "retained_from",
        obj([
          (
            "lesson",
            @web.opt(@web.opt(@host.invoke(ctx, []), "binding"), "original"),
          ),
          ("source_case_id", v("old")),
          ("review_receipts", @host.sequence([v("review2")])),
        ]),
      ),
    ]),
  ])
  let s : V = @host.invoke(initial, [])
  @host.put(@web.opt(s, "cases"), string(v(0)), retained) |> ignore
  @host.put(
    @web.opt(s, "cases"),
    string(v(1)),
    @host.merge([obj([("id", v("case-2"))]), adverse, obj([])]),
  )
  |> ignore
  let before : V = @host.invoke(clone, [@web.opt(s, "cases")])
  let p : V = @host.invoke(preview, [
    @host.invoke(csv, [
      @host.sequence([
        @host.merge([obj([]), useful, obj([("input", v("Another task"))])]),
        @host.merge([obj([]), adverse, obj([("input", v("Another adverse"))])]),
      ]),
    ]),
    s,
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(
      @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "plan"),
      "map",
      [v((p : V) => @web.opt(p, "operation"))],
    ),
    @host.sequence([v("append"), v("append")]),
  ])
  |> ignore
  let r : V = @host.invoke(change, [p, obj([("kind", v("csv_import"))])])
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(r, "cases"), "slice", [v(0), v(2)]),
    before,
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(@web.opt(r, "cases"), "length"), v(4)])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @host.invoke(step, [
        r,
        obj([
          ("kind", v("edit")),
          ("case_id", v("case-1")),
          ("field", v("original")),
          ("value", v("changed")),
        ]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("read-only"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// one invalid record blocks the entire import and preserves all prior cases and guidance
fn check_one_invalid_record_blocks_the_entire_import_and() -> V {
  let p : V = @host.invoke(preview, [
    @host.invoke(csv, [
      @host.sequence([
        useful,
        @host.merge([obj([]), adverse, obj([("kind", v("typo"))])]),
      ]),
    ]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @host.invoke(errors, [p]),
    @web.create("RegExp", [v("exactly useful or adverse"), v("")]),
  ])
  |> ignore
  let failed : V = @host.invoke(step, [p, obj([("kind", v("csv_import"))])])
  @web.call(assertion, "ok", [@web.opt(failed, "error")]) |> ignore
  @web.call(assertion, "deepEqual", [@web.opt(failed, "state"), p]) |> ignore
  @web.call(assertion, "equal", [@web.opt(failed, "stage"), @web.undef()])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(p, "cases"),
    @web.opt(@host.invoke(initial, []), "cases"),
  ])
  |> ignore
  @web.undef()
}

///|
/// all row errors are visible rather than accepting valid rows from a failed batch
fn check_all_row_errors_are_visible_rather_than_accepting() -> V {
  let p : V = @host.invoke(preview, [
    @host.invoke(csv, [
      @host.sequence([
        @host.merge([
          obj([]),
          useful,
          obj([
            ("kind", v("other")),
            ("name", v("")),
            ("original", v("")),
            ("required", v("")),
            ("forbidden", v("")),
          ]),
        ]),
        @host.merge([obj([]), adverse, obj([("input", v(""))])]),
      ]),
    ]),
  ])
  @web.call(assertion, "ok", [
    v(
      number(
        @web.opt(
          @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "errors"),
          "length",
        ),
      ) >=
      number(v(5)),
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "rows"),
      "length",
    ),
    v(2),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(@host.invoke(step, [p, obj([("kind", v("csv_import"))])]), "error"),
  ])
  |> ignore
  @web.undef()
}

///|
/// duplicate CSV or existing inputs use the same trimmed identity as comparison
fn check_duplicate_csv_or_existing_inputs_use_the_same() -> V {
  for
    rows in @host.entries(
      @host.sequence([
        @host.sequence([
          useful,
          @host.merge([
            obj([]),
            adverse,
            obj([
              (
                "input",
                @host.combine(
                  @host.combine(v(" "), @web.opt(useful, "input")),
                  v(" "),
                ),
              ),
            ]),
          ]),
        ]),
        @host.sequence([useful, useful]),
      ]),
    ) {
    let p : V = @host.invoke(preview, [@host.invoke(csv, [rows])])
    @web.call(assertion, "match", [
      @host.invoke(errors, [p]),
      @web.create("RegExp", [v("duplicates"), v("")]),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
      v(false),
    ])
    |> ignore
  }
  let s : V = @host.invoke(initial, [])
  @host.put(
    @web.opt(s, "cases"),
    string(v(0)),
    @host.merge([obj([("id", v("case-1"))]), useful, obj([])]),
  )
  |> ignore
  let p : V = @host.invoke(preview, [
    @host.invoke(csv, [@host.sequence([useful])]),
    s,
  ])
  @web.call(assertion, "match", [
    @host.invoke(errors, [p]),
    @web.create("RegExp", [v("duplicates"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// capacity, six-row acceptance, stable IDs, and repeated import remain bounded
fn check_capacity_six_row_acceptance_stable_ids_and_repeated() -> V {
  let rows : V = @web.call(@web.global("Array"), "from", [
    obj([("length", v(6))]),
    v((__value : V, i : V) => {
      @host.merge([
        obj([]),
        if truthy(v(number(i) % number(v(2)))) {
          adverse
        } else {
          useful
        },
        obj([("input", @host.combine(v("task "), i))]),
      ])
    }),
  ])
  let p : V = @host.invoke(preview, [@host.invoke(csv, [rows])])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
    v(true),
    @host.invoke(errors, [p]),
  ])
  |> ignore
  let s : V = @host.invoke(change, [p, obj([("kind", v("csv_import"))])])
  @web.call(assertion, "equal", [@web.opt(@web.opt(s, "cases"), "length"), v(6)])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(s, "cases"), "map", [v((c : V) => @web.opt(c, "id"))]),
    @host.sequence([
      v("case-1"),
      v("case-2"),
      v("case-3"),
      v("case-4"),
      v("case-5"),
      v("case-6"),
    ]),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("csv_import"))])]), "error"),
  ])
  |> ignore
  let excess : V = @host.invoke(preview, [
    @host.invoke(csv, [
      @host.sequence([
        @host.merge([obj([]), useful, obj([("input", v("new task"))])]),
      ]),
    ]),
    s,
  ])
  @web.call(assertion, "match", [
    @host.invoke(errors, [excess]),
    @web.create("RegExp", [v("at most 6"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(
      @host.invoke(step, [excess, obj([("kind", v("csv_import"))])]),
      "state",
    ),
    excess,
  ])
  |> ignore
  @web.undef()
}

///|
/// oversized or invalid-Unicode edit keeps prior text and cases, invalidates every approval, and requires a fresh valid edit
fn check_oversized_or_invalid_unicode_edit_keeps_prior_text() -> V {
  let p : V = @host.invoke(preview, [])
  for
    value in @host.entries(
      @host.sequence([
        @web.call(v("x"), "repeat", [v(131073)]),
        @web.call(v("😀"), "repeat", [v(32769)]),
        @web.call(@web.global("String"), "fromCharCode", [v(55296)]),
        @web.call(@web.global("String"), "fromCharCode", [v(56320)]),
      ]),
    ) {
    let s : V = @host.invoke(change, [
      p,
      obj([("kind", v("csv_edit")), ("value", value)]),
    ])
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(s, "intake"), "text"),
      @web.opt(@web.opt(p, "intake"), "text"),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(s, "intake"), "preview"),
      @values.absent,
    ])
    |> ignore
    @web.call(assertion, "ok", [@web.opt(@web.opt(s, "intake"), "input_error")])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(s, "preview"), @values.absent])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(s, "staged"), v(false)]) |> ignore
    @web.call(assertion, "deepEqual", [
      @web.opt(s, "cases"),
      @web.opt(p, "cases"),
    ])
    |> ignore
    @web.call(assertion, "ok", [
      @web.opt(
        @host.invoke(step, [s, obj([("kind", v("csv_preview"))])]),
        "error",
      ),
    ])
    |> ignore
    @web.call(assertion, "ok", [
      @web.opt(
        @host.invoke(step, [s, obj([("kind", v("csv_import"))])]),
        "error",
      ),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(
        @web.opt(
          @web.opt(@host.invoke(preview, [@host.invoke(csv, []), s]), "intake"),
          "preview",
        ),
        "ready",
      ),
      v(true),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// UTF8 byte bound is exact and independent of decoded field limits
fn check_utf8_byte_bound_is_exact_and_independent_of() -> V {
  let rows : V = @web.call(@web.global("Array"), "from", [
    obj([("length", v(6))]),
    v((__value : V, i : V) => {
      @host.merge([
        obj([]),
        if truthy(v(number(i) % number(v(2)))) {
          adverse
        } else {
          useful
        },
        obj([
          ("input", @host.combine(v("i"), i)),
          ("original", v("x")),
          ("revised", v("x")),
          ("required", v("x")),
          ("forbidden", v("")),
        ]),
      ])
    }),
  ])
  for i = v(0); truthy(v(number(i) < number(v(5)))); i = v(number(i) + 1.0) {
    for
      k in @host.entries(
        @host.sequence([v("input"), v("original"), v("revised")]),
      ) {
      @host.put(
        @host.lookup(rows, i),
        string(k),
        @host.combine(
          if truthy(v(same(k, v("input")))) {
            @host.invoke(@web.global("String"), [i])
          } else {
            v("x")
          },
          @web.call(v("a"), "repeat", [v(8191)]),
        ),
      )
      |> ignore
    }
  }
  let base : V = @host.invoke(csv, [rows])
  let remaining : V = v(
    number(v(131072)) -
    number(@web.call(@web.global("Buffer"), "byteLength", [base])),
  )
  @host.put(
    @host.lookup(rows, v(5)),
    "original",
    @web.call(v("x"), "repeat", [@host.combine(remaining, v(1))]),
  )
  |> ignore
  let exact : V = @host.invoke(csv, [rows])
  @web.call(assertion, "equal", [
    @web.call(@web.global("Buffer"), "byteLength", [exact]),
    v(131072),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(@host.invoke(preview, [exact]), "intake"), "preview"),
      "ready",
    ),
    v(true),
  ])
  |> ignore
  let over : V = @host.invoke(change, [
    @host.invoke(initial, []),
    obj([("kind", v("csv_edit")), ("value", @host.combine(exact, v("x")))]),
  ])
  @web.call(assertion, "match", [
    @web.opt(@web.opt(over, "intake"), "input_error"),
    @web.create("RegExp", [v("131072"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(over, "intake"), "text"),
    v(""),
  ])
  |> ignore
  @web.undef()
}

///|
/// edit, clear, pending, new request, stale context and old detached callbacks cannot import a prior preview
fn check_edit_clear_pending_new_request_stale_context_and() -> V {
  let p : V = @host.invoke(preview, [])
  let before : V = @host.invoke(clone, [p])
  for
    action in @host.entries(
      @host.sequence([
        obj([
          ("kind", v("edit")),
          ("field", v("guidance")),
          ("value", v("Changed rule")),
        ]),
        obj([
          ("kind", v("edit")),
          ("field", v("rationale")),
          ("value", v("New reason")),
        ]),
        obj([("kind", v("add")), ("case_kind", v("adverse"))]),
        obj([
          ("kind", v("csv_edit")),
          ("value", @host.invoke(csv, [@host.sequence([adverse])])),
        ]),
        obj([("kind", v("csv_clear"))]),
      ]),
    ) {
    let s : V = @host.invoke(change, [p, action])
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(s, "intake"), "preview"),
      @values.absent,
    ])
    |> ignore
    @web.call(assertion, "ok", [
      @web.opt(
        @host.invoke(step, [s, obj([("kind", v("csv_import"))])]),
        "error",
      ),
    ])
    |> ignore
    @web.call(assertion, "ok", [
      @web.opt(
        @host.invoke(step, [
          s,
          obj([
            ("kind", v("csv_import")),
            ("expected_revision", @web.opt(p, "revision")),
          ]),
        ]),
        "error",
      ),
    ])
    |> ignore
  }
  @web.call(assertion, "deepEqual", [p, before]) |> ignore
  for
    kind in @host.entries(
      @host.sequence([
        v("csv_edit"),
        v("csv_preview"),
        v("csv_import"),
        v("csv_clear"),
      ]),
    ) {
    @web.call(assertion, "deepEqual", [
      @web.opt(
        @host.invoke(step, [
          p,
          obj([("kind", kind), ("value", v("x"))]),
          obj([("pending", v(true))]),
        ]),
        "state",
      ),
      p,
    ])
    |> ignore
  }
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        p,
        obj([("kind", v("inspect"))]),
        obj([("pending", v(true))]),
      ]),
      "csv_preview_current",
    ),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(step, [
        p,
        obj([("kind", v("inspect"))]),
        obj([("request_id", v(2))]),
      ]),
      "csv_preview_current",
    ),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        p,
        obj([("kind", v("csv_import"))]),
        obj([("request_id", v(2))]),
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        p,
        obj([("kind", v("csv_import")), ("expected_request", v(1))]),
        obj([("request_id", v(2))]),
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @web.opt(
          @host.invoke(change, [
            p,
            obj([("kind", v("csv_preview"))]),
            obj([("request_id", v(2))]),
          ]),
          "intake",
        ),
        "preview",
      ),
      "ready",
    ),
    v(true),
  ])
  |> ignore
  for
    mutate in @host.entries(
      @host.sequence([
        v((c : V) => @host.put(c, "eligible", v(false))),
        v((c : V) => @host.put(@web.opt(c, "binding"), "head", v("new"))),
        v((c : V) => {
          @host.put(
            @web.opt(@web.opt(c, "binding"), "fields"),
            "applicability",
            v("changed"),
          )
        }),
        v((c : V) => {
          @host.put(@web.opt(c, "binding"), "rehearsal_epoch", v("new"))
        }),
        v((c : V) => {
          @host.put(
            @web.opt(@web.opt(c, "binding"), "original"),
            "record_digest",
            v("new"),
          )
        }),
      ]),
    ) {
    let context : V = @host.invoke(ctx, [])
    @host.invoke(mutate, [context]) |> ignore
    @web.call(assertion, "ok", [
      @web.opt(
        @host.invoke(step, [
          p,
          obj([("kind", v("csv_import"))]),
          obj([("context", context)]),
        ]),
        "error",
      ),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// forged ready flag, row text, placement plan and case values are revalidated at import
fn check_forged_ready_flag_row_text_placement_plan_and() -> V {
  for
    mutate in @host.entries(
      @host.sequence([
        v((s : V) => {
          @host.put(
            @host.lookup(
              @web.opt(@web.opt(@web.opt(s, "intake"), "preview"), "cases"),
              v(0),
            ),
            "original",
            v("forged"),
          )
        }),
        v((s : V) => {
          @host.put(
            @host.lookup(
              @web.opt(@web.opt(@web.opt(s, "intake"), "preview"), "plan"),
              v(0),
            ),
            "operation",
            v("replace"),
          )
        }),
        v((s : V) => {
          @host.put(
            @web.opt(
              @host.lookup(
                @web.opt(@web.opt(@web.opt(s, "intake"), "preview"), "rows"),
                v(0),
              ),
              "value",
            ),
            "name",
            v("forged"),
          )
        }),
        v((s : V) => {
          @host.put(
            @web.opt(s, "intake"),
            "text",
            @host.invoke(csv, [@host.sequence([adverse])]),
          )
        }),
        v((s : V) => {
          @host.put(
            @web.opt(@web.opt(s, "intake"), "preview"),
            "binding",
            v("forged"),
          )
        }),
      ]),
    ) {
    let s : V = @host.invoke(clone, [@host.invoke(preview, [])])
    @host.invoke(mutate, [s]) |> ignore
    let r : V = @host.invoke(step, [s, obj([("kind", v("csv_import"))])])
    @web.call(assertion, "ok", [@web.opt(r, "error")]) |> ignore
    @web.call(assertion, "deepEqual", [@web.opt(r, "state"), s]) |> ignore
  }
  let s : V = @host.invoke(preview, [
    @host.invoke(csv, [
      @host.sequence([@host.merge([obj([]), useful, obj([("kind", v("bad"))])])]),
    ]),
  ])
  @host.put(@web.opt(@web.opt(s, "intake"), "preview"), "ready", v(true))
  |> ignore
  @host.put(
    @web.opt(@web.opt(s, "intake"), "preview"),
    "errors",
    @host.sequence([]),
  )
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(@host.invoke(step, [s, obj([("kind", v("csv_import"))])]), "error"),
  ])
  |> ignore
  @web.undef()
}

///|
/// CSV clear preserves cases and exact revision text; discard/restart requires new ownership
fn check_csv_clear_preserves_cases_and_exact_revision_text() -> V {
  let imported : V = @host.invoke(change, [
    @host.invoke(preview, []),
    obj([("kind", v("csv_import"))]),
  ])
  let cleared : V = @host.invoke(change, [
    imported,
    obj([("kind", v("csv_clear"))]),
  ])
  @web.call(assertion, "deepEqual", [
    @web.opt(cleared, "cases"),
    @web.opt(imported, "cases"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(cleared, "guidance"),
    @web.opt(imported, "guidance"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(cleared, "intake"), "text"),
    v(""),
  ])
  |> ignore
  let fresh : V = @host.invoke(ctx, [])
  @host.put(@web.opt(fresh, "binding"), "rehearsal_epoch", v("new")) |> ignore
  let restarted : V = @host.invoke(change, [
    @values.absent,
    obj([("kind", v("begin"))]),
    obj([("context", fresh)]),
  ])
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(step, [
        restarted,
        obj([
          ("kind", v("csv_edit")),
          ("value", @host.invoke(csv, [])),
          ("expected_epoch", v("epoch-1")),
        ]),
        obj([("context", fresh)]),
      ]),
      "error",
    ),
  ])
  |> ignore
  @web.undef()
}

///|
/// exact boundary field lengths and formula-looking markup are inert imported text
fn check_exact_boundary_field_lengths_and_formula_looking_markup() -> V {
  let fragment : V = @web.call(v("x"), "repeat", [v(256)])
  let row : V = @host.merge([
    obj([]),
    useful,
    obj([
      ("name", @web.call(v("n"), "repeat", [v(256)])),
      (
        "input",
        @host.combine(
          v("=<script>alert(\"quoted\")</script>\t"),
          @web.call(v("z"), "repeat", [v(8100)]),
        ),
      ),
      ("original", fragment),
      ("revised", fragment),
      ("required", fragment),
      ("forbidden", v("")),
    ]),
  ])
  let p : V = @host.invoke(preview, [@host.invoke(csv, [@host.sequence([row])])])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
    v(true),
    @host.invoke(errors, [p]),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.lookup(
      @web.opt(
        @host.invoke(change, [p, obj([("kind", v("csv_import"))])]),
        "cases",
      ),
      v(0),
    ),
    @host.merge([obj([("id", v("case-1"))]), row, obj([])]),
  ])
  |> ignore
  @web.undef()
}

///|
/// deterministic quoted-field round trips preserve all operator characters without interpretation
fn check_deterministic_quoted_field_round_trips_preserve_all_operator() -> V {
  let chars : V = @host.sequence([
    v("a"),
    v("東京"),
    v("😀"),
    v("\""),
    v(","),
    v("\n"),
    v("\r\n"),
    v("\t"),
    v("<b>"),
    v(" "),
    v("=1+1"),
  ])
  let mut seed : V = v(622)
  let random : V = v(() => {
    ({
      seed = v(
        number(
          @host.combine(
            @web.call(@web.global("Math"), "imul", [seed, v(1664525)]),
            v(1013904223),
          ),
        )
        .to_int64()
        .to_int()
        .reinterpret_as_uint(),
      )
      seed
    })
    |> ignore
    return seed
  })
  for n = v(0); truthy(v(number(n) < number(v(80)))); n = v(number(n) + 1.0) {
    let text : V = v(() => {
      @web.call(
        @web.call(@web.global("Array"), "from", [
          obj([("length", v(20))]),
          v(() => {
            @host.lookup(
              chars,
              v(
                number(@host.invoke(random, [])) %
                number(@web.opt(chars, "length")),
              ),
            )
          }),
        ]),
        "join",
        [v("")],
      )
    })
    let row : V = @host.merge([
      obj([]),
      useful,
      obj([
        (
          "name",
          @host.combine(
            @host.combine(@host.combine(v("Case "), n), v(" ")),
            @host.invoke(text, []),
          ),
        ),
        ("input", @host.combine(v("input "), @host.invoke(text, []))),
        ("original", @host.combine(v("Source: "), @host.invoke(text, []))),
        ("revised", @host.combine(v("Source: "), @host.invoke(text, []))),
      ]),
    ])
    let p : V = @host.invoke(preview, [
      @host.invoke(csv, [
        @host.sequence([row]),
        if truthy(v(number(n) % number(v(2)))) {
          v("\n")
        } else {
          v("\r\n")
        },
      ]),
    ])
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
      v(true),
      @host.invoke(errors, [p]),
    ])
    |> ignore
    @web.call(assertion, "deepEqual", [
      @web.opt(
        @host.lookup(
          @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "rows"),
          v(0),
        ),
        "value",
      ),
      row,
    ])
    |> ignore
  }
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "exact production CSV flows preview, explicit atomic import, compare, and ordinary staged report",
    ),
    v(check_exact_production_csv_flows_preview_explicit_atomic_import),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "BOM, CRLF, embedded multiline, escaped quotes, commas, Unicode and exact whitespace survive",
    ),
    v(check_bom_crlf_embedded_multiline_escaped_quotes_commas_unicode),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "revised output is optional at intake and stays editable through existing authoring",
    ),
    v(check_revised_output_is_optional_at_intake_and_stays),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "filled manual cases and retained baselines are preserved; only empty same-kind slots are used",
    ),
    v(check_filled_manual_cases_and_retained_baselines_are_preserved),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "one invalid record blocks the entire import and preserves all prior cases and guidance",
    ),
    v(check_one_invalid_record_blocks_the_entire_import_and),
  ])
  |> ignore
  for
    element_5464 in @host.entries(
      @host.sequence([
        @host.sequence([
          v("wrong header"),
          @web.call(@host.invoke(csv, []), "replace", [
            v("kind,name"),
            v("label,name"),
          ]),
          @web.create("RegExp", [v("Header must be exactly"), v("")]),
        ]),
        @host.sequence([
          v("reordered header"),
          @web.call(@host.invoke(csv, []), "replace", [
            v("kind,name"),
            v("name,kind"),
          ]),
          @web.create("RegExp", [v("Header must be exactly"), v("")]),
        ]),
        @host.sequence([
          v("space in header"),
          @host.combine(v(" "), @host.invoke(csv, [])),
          @web.create("RegExp", [v("Header must be exactly"), v("")]),
        ]),
        @host.sequence([
          v("extra header column"),
          @host.combine(
            @host.combine(header, v(",extra\n")),
            @web.call(
              @web.call(
                @web.call(@host.invoke(csv, []), "split", [v("\n")]),
                "slice",
                [v(1)],
              ),
              "join",
              [v("\n")],
            ),
          ),
          @web.create("RegExp", [v("more than 7"), v("")]),
        ]),
        @host.sequence([
          v("missing column"),
          @host.combine(header, v("\nuseful,name,input,old,new,check")),
          @web.create("RegExp", [v("exactly 7"), v("")]),
        ]),
        @host.sequence([
          v("extra column"),
          @host.combine(header, v("\nuseful,name,input,old,new,check,,extra")),
          @web.create("RegExp", [v("more than 7"), v("")]),
        ]),
        @host.sequence([
          v("empty input"),
          v(""),
          @web.create("RegExp", [v("exact header"), v("")]),
        ]),
        @host.sequence([
          v("header only"),
          @host.combine(header, v("\r\n")),
          @web.create("RegExp", [v("needs 1–6"), v("")]),
        ]),
        @host.sequence([
          v("unterminated quoted field"),
          @host.combine(header, v("\nuseful,\"oops")),
          @web.create("RegExp", [v("Unterminated"), v("")]),
        ]),
        @host.sequence([
          v("junk after close quote"),
          @host.combine(header, v("\nuseful,\"oops\" x,a,b,c,d,e")),
          @web.create("RegExp", [v("after a closing quote"), v("")]),
        ]),
        @host.sequence([
          v("quote inside plain field"),
          @host.combine(header, v("\nuseful,op\"ps,a,b,c,d,e")),
          @web.create("RegExp", [v("inside an unquoted"), v("")]),
        ]),
        @host.sequence([
          v("bare CR"),
          @web.call(@host.invoke(csv, []), "replace", [v("\n"), v("\r")]),
          @web.create("RegExp", [v("Bare CR"), v("")]),
        ]),
        @host.sequence([
          v("quoted bare CR"),
          @host.invoke(csv, [
            @host.sequence([
              @host.merge([obj([]), useful, obj([("input", v("a\rb"))])]),
            ]),
          ]),
          @web.create("RegExp", [v("Bare CR"), v("")]),
        ]),
        @host.sequence([
          v("extra blank record"),
          @host.combine(@host.invoke(csv, []), v("\n\n")),
          @web.create("RegExp", [v("exactly 7"), v("")]),
        ]),
        @host.sequence([
          v("null control"),
          @host.invoke(csv, [
            @host.sequence([
              @host.merge([obj([]), useful, obj([("input", v("a\u0000b"))])]),
            ]),
          ]),
          @web.create("RegExp", [v("control character"), v("")]),
        ]),
        @host.sequence([
          v("seven data rows"),
          @host.invoke(csv, [
            @web.call(@web.global("Array"), "from", [
              obj([("length", v(7))]),
              v((__value : V, i : V) => {
                @host.merge([
                  obj([]),
                  useful,
                  obj([("input", @host.combine(v("task "), i))]),
                ])
              }),
            ]),
          ]),
          @web.create("RegExp", [v("exceeds 6"), v("")]),
        ]),
        @host.sequence([
          v("8K field exceeded"),
          @host.invoke(csv, [
            @host.sequence([
              @host.merge([
                obj([]),
                useful,
                obj([("input", @web.call(v("a"), "repeat", [v(8193)]))]),
              ]),
            ]),
          ]),
          @web.create("RegExp", [v("8192"), v("")]),
        ]),
      ]),
    ) {
    let group_5464 : V = element_5464
    let label : V = @web.opt(group_5464, "0")
    let text : V = @web.opt(group_5464, "1")
    let pattern : V = @web.opt(group_5464, "2")
    @host.invoke(test_value, [
      @host.combine(v("CSV rejects "), label),
      v(() => {
        let p : V = @host.invoke(preview, [text])
        @web.call(assertion, "equal", [
          @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
          v(false),
        ])
        |> ignore
        @web.call(assertion, "match", [@host.invoke(errors, [p]), pattern])
        |> ignore
        @web.call(assertion, "ok", [
          @web.opt(
            @host.invoke(step, [p, obj([("kind", v("csv_import"))])]),
            "error",
          ),
        ])
        |> ignore
        @web.undef()
      }),
    ])
    |> ignore
  }
  for
    element_6895 in @host.entries(
      @host.sequence([
        @host.sequence([
          v("blank name"),
          obj([("name", v("  "))]),
          @web.create("RegExp", [v("nonblank"), v("")]),
        ]),
        @host.sequence([
          v("long name"),
          obj([("name", @web.call(v("a"), "repeat", [v(257)]))]),
          @web.create("RegExp", [v("256"), v("")]),
        ]),
        @host.sequence([
          v("blank original"),
          obj([("original", v(""))]),
          @web.create("RegExp", [v("nonblank"), v("")]),
        ]),
        @host.sequence([
          v("blank input"),
          obj([("input", v(""))]),
          @web.create("RegExp", [v("nonblank"), v("")]),
        ]),
        @host.sequence([
          v("whitespace revised"),
          obj([("revised", v(" "))]),
          @web.create("RegExp", [v("nonblank"), v("")]),
        ]),
        @host.sequence([
          v("unknown kind"),
          obj([("kind", v("Useful"))]),
          @web.create("RegExp", [v("exactly"), v("")]),
        ]),
        @host.sequence([
          v("empty checks"),
          obj([("required", v("")), ("forbidden", v(""))]),
          @web.create("RegExp", [v("1–20"), v("")]),
        ]),
        @host.sequence([
          v("contradictory checks"),
          obj([("required", v("Source:")), ("forbidden", v("Source"))]),
          @web.create("RegExp", [v("contains a forbidden"), v("")]),
        ]),
        @host.sequence([
          v("duplicate checks"),
          obj([("required", v("Source:\nSource:"))]),
          @web.create("RegExp", [v("Duplicate"), v("")]),
        ]),
        @host.sequence([
          v("blank fragment"),
          obj([("required", v("Source:\n\nnext"))]),
          @web.create("RegExp", [v("nonblank"), v("")]),
        ]),
        @host.sequence([
          v("untrimmed fragment"),
          obj([("required", v(" Source:"))]),
          @web.create("RegExp", [v("surrounding whitespace"), v("")]),
        ]),
        @host.sequence([
          v("long fragment"),
          obj([("required", @web.call(v("x"), "repeat", [v(257)]))]),
          @web.create("RegExp", [v("256"), v("")]),
        ]),
        @host.sequence([
          v("21 checks"),
          obj([
            (
              "required",
              @web.call(
                @web.call(@web.global("Array"), "from", [
                  obj([("length", v(20))]),
                  v((__value : V, i : V) => @host.combine(v("c"), i)),
                ]),
                "join",
                [v("\n")],
              ),
            ),
          ]),
          @web.create("RegExp", [v("1–20"), v("")]),
        ]),
        @host.sequence([
          v("long check field"),
          obj([("required", @web.call(v("x"), "repeat", [v(5141)]))]),
          @web.create("RegExp", [v("5140"), v("")]),
        ]),
      ]),
    ) {
    let group_6895 : V = element_6895
    let label : V = @web.opt(group_6895, "0")
    let fields : V = @web.opt(group_6895, "1")
    let pattern : V = @web.opt(group_6895, "2")
    @host.invoke(test_value, [
      @host.combine(v("semantic validation rejects "), label),
      v(() => {
        let p : V = @host.invoke(preview, [
          @host.invoke(csv, [
            @host.sequence([
              @host.merge([obj([]), useful, obj([]), fields, obj([])]),
            ]),
          ]),
        ])
        @web.call(assertion, "equal", [
          @web.opt(@web.opt(@web.opt(p, "intake"), "preview"), "ready"),
          v(false),
        ])
        |> ignore
        @web.call(assertion, "match", [@host.invoke(errors, [p]), pattern])
        |> ignore
        @web.undef()
      }),
    ])
    |> ignore
  }
  @host.invoke(test_value, [
    v(
      "all row errors are visible rather than accepting valid rows from a failed batch",
    ),
    v(check_all_row_errors_are_visible_rather_than_accepting),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "duplicate CSV or existing inputs use the same trimmed identity as comparison",
    ),
    v(check_duplicate_csv_or_existing_inputs_use_the_same),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "capacity, six-row acceptance, stable IDs, and repeated import remain bounded",
    ),
    v(check_capacity_six_row_acceptance_stable_ids_and_repeated),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "oversized or invalid-Unicode edit keeps prior text and cases, invalidates every approval, and requires a fresh valid edit",
    ),
    v(check_oversized_or_invalid_unicode_edit_keeps_prior_text),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("UTF8 byte bound is exact and independent of decoded field limits"),
    v(check_utf8_byte_bound_is_exact_and_independent_of),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "edit, clear, pending, new request, stale context and old detached callbacks cannot import a prior preview",
    ),
    v(check_edit_clear_pending_new_request_stale_context_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "forged ready flag, row text, placement plan and case values are revalidated at import",
    ),
    v(check_forged_ready_flag_row_text_placement_plan_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "CSV clear preserves cases and exact revision text; discard/restart requires new ownership",
    ),
    v(check_csv_clear_preserves_cases_and_exact_revision_text),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "exact boundary field lengths and formula-looking markup are inert imported text",
    ),
    v(check_exact_boundary_field_lengths_and_formula_looking_markup),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "deterministic quoted-field round trips preserve all operator characters without interpretation",
    ),
    v(check_deterministic_quoted_field_round_trips_preserve_all_operator),
  ])
  |> ignore
}
