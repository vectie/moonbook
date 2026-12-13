///|
using @values {type V, v, string, obj}

///|
using @host {same}

///|
let file_meta : V = @testkit.file_meta()

///|
let read_file_sync : V = @web.get(
  @testkit.require_module("node:fs"),
  "readFileSync",
)

///|
let create_hash : V = @web.get(
  @testkit.require_module("node:crypto"),
  "createHash",
)

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let csv : V = @host.invoke(read_file_sync, [
  @web.create("URL", [
    v("fixtures/claw-observed-cases.csv"),
    @web.opt(file_meta, "url"),
  ]),
  v("utf8"),
])

///|
let fixture_sha256 : V = v(
  "0c7e9ff5aa119a0e3e4b52c54a1ce5c4572da559c20605db5aa7ca4eca7e57b7",
)

///|
let reduce : V = production(v("lesson_revision_rehearsal_state"), @web.undef())

///|
let ctx : V = v(() => {
  obj([
    ("eligible", v(true)),
    ("original_guidance", v("State confident conclusions")),
    (
      "binding",
      obj([
        ("change_id", v("first-draft")),
        ("rehearsal_epoch", v("first-epoch")),
        (
          "original",
          obj([
            ("record_id", v("lesson")),
            ("record_version", v("2")),
            ("record_digest", v("accepted-fixture")),
          ]),
        ),
        ("record", obj([("payload", v("accepted-source-fixture"))])),
        ("head", v("human-review")),
        ("current", v("lesson2")),
        ("accepted_reviews", @host.sequence([v("human-review")])),
        ("reviews", @host.sequence([v("named-human")])),
        (
          "fields",
          obj([
            ("guidance", v("Preserve source citation and identify uncertainty")),
            (
              "reason",
              v(
                "Correct unsupported certainty while retaining source quotations",
              ),
            ),
            ("applicability", v("customer=fixture")),
            ("invalidation", v("")),
          ]),
        ),
      ]),
    ),
  ])
})

///|
let step : V = v((state : V, kind : V, context : V, value : V) => {
  let result : V = @host.invoke(reduce, [
    obj([
      ("state", state),
      ("context", context),
      ("request_id", v(1)),
      ("pending", v(false)),
      (
        "action",
        obj([
          ("kind", kind),
          ("value", value),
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
          ("expected_request", v(1)),
        ]),
      ),
    ]),
  ])
  @web.call(assertion, "equal", [@web.opt(result, "error"), @web.undef()])
  |> ignore
  return result
})

///|
fn production(name : V, arg_1 : V) -> V {
  let globals : V = @host.default_value(arg_1, () => obj([]))
  let fn_value : V = match string(name) {
    "lesson_revision_rehearsal_state" =>
      v(@bridges.lesson_revision_rehearsal_transition_json)
    "lesson_correction_draft_storage" =>
      v((text : V) => {
        @bridges.lesson_correction_draft_storage_json(text, globals)
      })
    _ => abort("Unknown production reducer")
  }
  return v((q : V) => {
    @web.call(@web.global("JSON"), "parse", [
      @host.invoke(fn_value, [@web.call(@web.global("JSON"), "stringify", [q])]),
    ])
  })
}

///|
/// actual Claw R627 CSV → Book import → saved correction → cold resume → recompare → ordinary staged report
fn check_actual_claw_r627_csv_book_import_saved_correction() -> V {
  @web.call(assertion, "equal", [
    @web.call(
      @web.call(@host.invoke(create_hash, [v("sha256")]), "update", [csv]),
      "digest",
      [v("hex")],
    ),
    fixture_sha256,
  ])
  |> ignore
  let mut context : V = @host.invoke(ctx, [])
  let mut s : V = @web.opt(
    @host.invoke(step, [@values.absent, v("begin"), context]),
    "state",
  )
  ({
    s = @web.opt(@host.invoke(step, [s, v("csv_edit"), context, csv]), "state")
    s
  })
  |> ignore
  ({
    s = @web.opt(@host.invoke(step, [s, v("csv_preview"), context]), "state")
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(s, "intake"), "preview"), "ready"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(
      @web.opt(@web.opt(@web.opt(s, "intake"), "preview"), "plan"),
      "map",
      [v((x : V) => @web.opt(x, "operation"))],
    ),
    @host.sequence([v("fill_empty"), v("fill_empty")]),
  ])
  |> ignore
  ({
    s = @web.opt(@host.invoke(step, [s, v("csv_import"), context]), "state")
    s
  })
  |> ignore
  @web.call(assertion, "equal", [@web.opt(@web.opt(s, "cases"), "length"), v(2)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(s, "cases"), v(0)), "original"),
    v("# Report, Q4\r\nSource: \"observed\" 001.20\r\nUncertainty: none\r\n"),
  ])
  |> ignore
  @host.invoke(assertion, [
    @web.call(
      @web.opt(@host.lookup(@web.opt(s, "cases"), v(0)), "name"),
      "includes",
      [
        v(
          "run-fixture artifact=artifact-fixture v2 L1-3 sha256:c71cbb0ce9ee3cdc898e22e80229611097eedbc35d6dfa8c2aa30e3838920702",
        ),
      ],
    ),
  ])
  |> ignore
  @host.invoke(assertion, [
    @web.call(@web.opt(s, "cases"), "every", [
      v((c : V) => v(same(@web.opt(c, "retained_from"), @web.undef()))),
    ]),
  ])
  |> ignore
  let data : V = @web.create("Map", [])
  let storage : V = production(
    v("lesson_correction_draft_storage"),
    obj([
      (
        "localStorage",
        obj([
          (
            "getItem",
            v((k : V) => {
              @host.coalesce(@web.call(data, "get", [k]), () => @values.absent)
            }),
          ),
          (
            "setItem",
            v((k : V, v_value : V) => @web.call(data, "set", [k, v_value])),
          ),
          ("removeItem", v((k : V) => @web.call(data, "delete", [k]))),
        ]),
      ),
    ]),
  )
  let q : V = obj([
    ("workspace", v("/books/fixture")),
    ("lesson_id", v("lesson")),
    ("context", context),
    (
      "fields",
      @host.merge([
        obj([("title", v("Handle uncertainty")), ("version", v("3"))]),
        @web.opt(@web.opt(context, "binding"), "fields"),
        obj([]),
      ]),
    ),
    ("rehearsal", s),
    ("current", v(true)),
    ("pristine", v(true)),
    ("recovery", @values.absent),
  ])
  let saved : V = @host.invoke(storage, [
    @host.merge([obj([]), q, obj([("operation", v("save"))])]),
  ])
  @web.call(assertion, "equal", [@web.opt(saved, "error"), @web.undef()])
  |> ignore
  ({
    context = @host.invoke(ctx, [])
    context
  })
  |> ignore
  @host.put(@web.opt(context, "binding"), "change_id", v("reopened-draft"))
  |> ignore
  @host.put(
    @web.opt(context, "binding"),
    "rehearsal_epoch",
    v("reopened-epoch"),
  )
  |> ignore
  let resumed : V = @host.invoke(storage, [
    @host.merge([
      obj([]),
      q,
      obj([
        ("context", context),
        ("rehearsal", @values.absent),
        ("operation", v("resume")),
        ("recovery", @web.opt(saved, "recovery")),
      ]),
    ]),
  ])
  @web.call(assertion, "equal", [@web.opt(resumed, "error"), @web.undef()])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(resumed, "rehearsal"), "staged"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(resumed, "rehearsal"), "preview"),
    @values.absent,
  ])
  |> ignore
  @host.put(
    @web.opt(context, "binding"),
    "fields",
    @host.merge([
      obj([]),
      @web.opt(@web.opt(@web.opt(resumed, "rehearsal"), "binding"), "fields"),
      obj([]),
    ]),
  )
  |> ignore
  ({
    s = @web.opt(
      @host.invoke(step, [@web.opt(resumed, "rehearsal"), v("compare"), context]),
      "state",
    )
    s
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(s, "preview"), "ready"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(@web.opt(s, "preview"), "cases"), "map", [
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
      @host.sequence([v(2), v(3), v(3)]),
    ]),
  ])
  |> ignore
  let staged : V = @host.invoke(step, [s, v("stage"), context])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(staged, "stage"), "guidance"),
    @web.opt(@web.opt(@web.opt(context, "binding"), "fields"), "guidance"),
  ])
  |> ignore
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
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(1)), "original_output"),
    @web.opt(@host.lookup(@web.opt(s, "cases"), v(1)), "original"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(1)), "revised_output"),
    @web.opt(@host.lookup(@web.opt(s, "cases"), v(1)), "revised"),
  ])
  |> ignore
  @web.call(@web.global("console"), "log", [
    @web.call(@web.global("JSON"), "stringify", [
      obj([
        ("fixture_sha256", fixture_sha256),
        ("producer", v("R627 production exportObservedCases")),
        (
          "consumer",
          v("R628 production CSV/rehearsal and correction storage functions"),
        ),
        ("cases", v(2)),
        (
          "result",
          v(
            "literal supplied-output comparison and staged unreviewed correction; no runtime learning or acceptance",
          ),
        ),
      ]),
    ]),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "actual Claw R627 CSV → Book import → saved correction → cold resume → recompare → ordinary staged report",
    ),
    v(check_actual_claw_r627_csv_book_import_saved_correction),
  ])
  |> ignore
}
