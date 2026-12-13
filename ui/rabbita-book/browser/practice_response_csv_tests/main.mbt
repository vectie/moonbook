///|
using @values {type V, v, obj}

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let bridge : V = v(@bridges.lesson_practice_csv_bridge)

///|
let session : V = v(() => {
  obj([
    (
      "previous_rounds",
      @host.sequence([
        obj([
          ("learner", v("older")),
          ("observations", @host.sequence([obj([("before", v("kept"))])])),
        ]),
      ]),
    ),
    (
      "teaching",
      obj([
        (
          "items",
          @web.call(@host.sequence([v(1), v(2)]), "map", [
            v((i : V) => {
              obj([
                (
                  "snapshot",
                  obj([
                    (
                      "reference",
                      obj([
                        ("record_id", @host.combine(v("lesson"), i)),
                        ("record_version", v("2")),
                        ("record_digest", @host.combine(v("sha256:"), i)),
                      ]),
                    ),
                  ]),
                ),
                (
                  "exercise",
                  @host.combine(
                    @host.combine(v("Task "), i),
                    v("\n\"東京\", source"),
                  ),
                ),
              ])
            }),
          ]),
        ),
      ]),
    ),
    (
      "observations",
      @web.call(@host.sequence([v(1), v(2)]), "map", [
        v(() => {
          obj([
            ("before", v("")),
            ("after", v("")),
            ("feedback", v("")),
            ("next_practice", v("")),
          ])
        }),
      ]),
    ),
  ])
})

///|
let template : V = v((s : V) => {
  @host.invoke(bridge, [
    @web.call(@web.global("JSON"), "stringify", [s]),
    v(""),
    v(true),
  ])
})

///|
let apply : V = v((s : V, csv : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(bridge, [
      @web.call(@web.global("JSON"), "stringify", [s]),
      csv,
      v(false),
    ]),
  ])
})

///|
let filled : V = v((s : V) => {
  @web.call(@host.invoke(template, [s]), "replaceAll", [
    v("\"\",\"\",\"\",\"\""),
    v(
      "\"A,\n\"\"quoted\"\" response\",\"After\",\"Check source\",\"Try again\"",
    ),
  ])
})

///|
/// template round trip preserves identity, quoted multiline Unicode and history
fn check_template_round_trip_preserves_identity_quoted_multiline_unicode() -> V {
  let s : V = @host.invoke(session, [])
  let before : V = @web.call(@web.global("JSON"), "stringify", [s])
  let r : V = @host.invoke(apply, [s, @host.invoke(filled, [s])])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(r, "workbook"), "observations"), v(0)),
      "before",
    ),
    v("A,\n\"quoted\" response"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@web.opt(r, "workbook"), "teaching"),
    @web.opt(s, "teaching"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@web.opt(r, "workbook"), "previous_rounds"),
    @web.opt(s, "previous_rounds"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [s]),
    before,
  ])
  |> ignore
  @web.undef()
}

///|
/// partial rows fill selected observations; blank cells and exact repeats preserve authored work
fn check_partial_rows_fill_selected_observations_blank_cells_and() -> V {
  let s : V = @host.invoke(session, [])
  @host.put(
    @host.lookup(@web.opt(@web.opt(s, "teaching"), "items"), v(0)),
    "exercise",
    v("simple"),
  )
  |> ignore
  @host.put(
    @host.lookup(@web.opt(@web.opt(s, "teaching"), "items"), v(1)),
    "exercise",
    v("other"),
  )
  |> ignore
  @host.put(
    @host.lookup(@web.opt(s, "observations"), v(1)),
    "before",
    v("existing"),
  )
  |> ignore
  let csv : V = @web.call(
    @web.call(
      @web.call(
        @web.call(@host.invoke(template, [s]), "split", [v("\r\n")]),
        "slice",
        [v(0), v(2)],
      ),
      "join",
      [v("\r\n")],
    ),
    "replace",
    [v("\"\",\"\",\"\",\"\""), v("\"new\",\"\",\"\",\"\"")],
  )
  let r : V = @host.invoke(apply, [s, csv])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(r, "workbook"), "observations"), v(0)),
      "before",
    ),
    v("new"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(r, "workbook"), "observations"), v(1)),
      "before",
    ),
    v("existing"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(apply, [@web.opt(r, "workbook"), csv]), "workbook"),
    @web.opt(r, "workbook"),
  ])
  |> ignore
  @web.undef()
}

///|
/// conflicting values refuse entire preview, without modifying original
fn check_conflicting_values_refuse_entire_preview_without_modifying_original() -> V {
  let s : V = @host.invoke(session, [])
  @host.put(
    @host.lookup(@web.opt(s, "observations"), v(1)),
    "after",
    v("already authored"),
  )
  |> ignore
  let before : V = @web.call(@web.global("JSON"), "stringify", [s])
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(apply, [s, @host.invoke(filled, [s])]), "error"),
    @web.create("RegExp", [v("existing response"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [s]),
    before,
  ])
  |> ignore
  @web.undef()
}

///|
/// round, exact lesson reference and task mismatches refuse
fn check_round_exact_lesson_reference_and_task_mismatches_refuse() -> V {
  for
    element_2255 in @host.entries(
      @host.sequence([
        @host.sequence([v("\"2\",\"1\""), v("\"1\",\"1\"")]),
        @host.sequence([v("lesson1"), v("different")]),
        @host.sequence([v("sha256:1"), v("wrong")]),
        @host.sequence([v("Task 1"), v("Different task")]),
      ]),
    ) {
    let group_2255 : V = element_2255
    let old : V = @web.opt(group_2255, "0")
    let value : V = @web.opt(group_2255, "1")
    let s : V = @host.invoke(session, [])
    @web.call(assertion, "match", [
      @web.opt(
        @host.invoke(apply, [
          s,
          @web.call(@host.invoke(filled, [s]), "replace", [old, value]),
        ]),
        "error",
      ),
      @web.create("RegExp", [v("identity changed"), v("")]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// malformed CSV, duplicate rows and oversize observation refuse
fn check_malformed_csv_duplicate_rows_and_oversize_observation_refuse() -> V {
  let s : V = @host.invoke(session, [])
  @host.put(
    @web.opt(s, "teaching"),
    "items",
    @web.call(@web.opt(@web.opt(s, "teaching"), "items"), "slice", [v(0), v(1)]),
  )
  |> ignore
  @host.put(
    s,
    "observations",
    @web.call(@web.opt(s, "observations"), "slice", [v(0), v(1)]),
  )
  |> ignore
  @host.put(
    @host.lookup(@web.opt(@web.opt(s, "teaching"), "items"), v(0)),
    "exercise",
    v("simple"),
  )
  |> ignore
  for
    csv in @host.entries(
      @host.sequence([
        @host.combine(@host.invoke(template, [s]), v("\"")),
        @web.call(@host.invoke(template, [s]), "replace", [
          v("\"simple\""),
          v("\"simple\"oops"),
        ]),
        @host.combine(
          @host.invoke(template, [s]),
          @host.lookup(
            @web.call(@host.invoke(template, [s]), "split", [v("\r\n")]),
            v(1),
          ),
        ),
        @web.call(@host.invoke(template, [s]), "replace", [
          v("\"\",\"\",\"\",\"\""),
          @host.combine(
            @host.combine(v("\""), @web.call(v("a"), "repeat", [v(16385)])),
            v("\",\"\",\"\",\"\""),
          ),
        ]),
      ]),
    ) {
    @web.call(assertion, "ok", [
      @web.opt(@host.invoke(apply, [s, csv]), "error"),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// BOM input accepted; header-only import is explicit refusal
fn check_bom_input_accepted_header_only_import_is_explicit() -> V {
  let s : V = @host.invoke(session, [])
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(apply, [
        s,
        @host.combine(v("﻿"), @host.invoke(filled, [s])),
      ]),
      "workbook",
    ),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.opt(
      @host.invoke(apply, [
        s,
        @host.lookup(
          @web.call(@host.invoke(template, [s]), "split", [v("\r\n")]),
          v(0),
        ),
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
      "template round trip preserves identity, quoted multiline Unicode and history",
    ),
    v(check_template_round_trip_preserves_identity_quoted_multiline_unicode),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "partial rows fill selected observations; blank cells and exact repeats preserve authored work",
    ),
    v(check_partial_rows_fill_selected_observations_blank_cells_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("conflicting values refuse entire preview, without modifying original"),
    v(check_conflicting_values_refuse_entire_preview_without_modifying_original),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("round, exact lesson reference and task mismatches refuse"),
    v(check_round_exact_lesson_reference_and_task_mismatches_refuse),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("malformed CSV, duplicate rows and oversize observation refuse"),
    v(check_malformed_csv_duplicate_rows_and_oversize_observation_refuse),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("BOM input accepted; header-only import is explicit refusal"),
    v(check_bom_input_accepted_header_only_import_is_explicit),
  ])
  |> ignore
}
