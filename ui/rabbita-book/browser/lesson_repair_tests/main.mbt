///|
using @values {type V, v, string, obj}

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let plan : V = v(@bridges.lesson_repair_plan_json)

///|
let run : V = v((x : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(plan, [@web.call(@web.global("JSON"), "stringify", [x])]),
  ])
})

///|
fn fixture() -> V {
  return obj([
    (
      "context",
      obj([
        ("eligible", v(true)),
        ("binding", obj([("head", v("review1")), ("current", v("lesson1"))])),
        (
          "reference",
          obj([
            ("record_id", v("l")),
            ("record_version", v("1")),
            ("record_digest", v("sha256:l")),
          ]),
        ),
        ("versions", @host.sequence([v("1")])),
        (
          "lesson",
          obj([
            ("guidance", v("Keep original guidance")),
            (
              "applicability",
              @host.sequence([obj([("key", v("customer")), ("value", v("A"))])]),
            ),
            (
              "invalidation",
              @host.sequence([
                obj([("key", v("state")), ("value", v("superseded"))]),
              ]),
            ),
          ]),
        ),
      ]),
    ),
    (
      "draft",
      obj([
        ("binding", obj([("head", v("review1")), ("current", v("lesson1"))])),
        (
          "fields",
          obj([
            ("task-id", v("task2")),
            ("task-version", v("3")),
            ("task-digest", v("sha256:t")),
            ("observation", v("Failed under an unusually short deadline")),
            ("evidence", v("artifact://run/receipt")),
            ("conditions", v("customer=A\ndeadline=short\nstate=current")),
            ("exclude-key", v("deadline")),
            ("exclude-value", v("short")),
            ("version", v("2")),
          ]),
        ),
      ]),
    ),
  ])
}

///|
/// counterexample narrows scope and retains exact unverified task evidence
fn check_counterexample_narrows_scope_and_retains_exact_unverified_task() -> V {
  let x : V = fixture()
  let before : V = @web.call(@web.global("JSON"), "stringify", [x])
  let r : V = @host.invoke(run, [x])
  @web.call(assertion, "equal", [@web.opt(r, "error"), @web.undef()]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(r, "invalidation"),
    v("state=superseded\ndeadline=short"),
  ])
  |> ignore
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(@web.opt(r, "reason"), "slice", [
      @host.combine(
        @web.call(@web.opt(r, "reason"), "indexOf", [v("\n")]),
        v(1),
      ),
    ]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(report, "task"), "record_digest"),
    v("sha256:t"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(report, "factual_review_complete"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(report, "model_executed"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(r, "activation_authorized"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [x]),
    before,
  ])
  |> ignore
  @web.undef()
}

///|
/// Unicode evidence is retained and equal bindings ignore object property order
fn check_unicode_evidence_is_retained_and_equal_bindings_ignore() -> V {
  let x : V = fixture()
  @host.put(
    @web.opt(x, "draft"),
    "binding",
    obj([("current", v("lesson1")), ("head", v("review1"))]),
  )
  |> ignore
  @host.put(
    @web.opt(@web.opt(x, "draft"), "fields"),
    "observation",
    v("東京 <script> never executed"),
  )
  |> ignore
  @web.call(assertion, "ok", [
    @web.call(@web.opt(@host.invoke(run, [x]), "reason"), "includes", [
      v("東京 <script>"),
    ]),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v("counterexample narrows scope and retains exact unverified task evidence"),
    v(check_counterexample_narrows_scope_and_retains_exact_unverified_task),
  ])
  |> ignore
  for
    element_1649 in @host.entries(
      @host.sequence([
        @host.sequence([
          v("outside original scope"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              "conditions",
              v("customer=B\ndeadline=short"),
            )
          }),
          @web.create("RegExp", [v("does not meet"), v("")]),
        ]),
        @host.sequence([
          v("already excluded"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              "conditions",
              @host.combine(
                @web.opt(@web.opt(@web.opt(x, "draft"), "fields"), "conditions"),
                v("\nstate=superseded"),
              ),
            )
          }),
          @web.create("RegExp", [v("unique"), v("")]),
        ]),
        @host.sequence([
          v("old invalidation matches"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              "conditions",
              v("customer=A\ndeadline=short\nstate=superseded"),
            )
          }),
          @web.create("RegExp", [v("already excludes"), v("")]),
        ]),
        @host.sequence([
          v("vacuous exclusion"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              string(v("exclude-key")),
              v("customer"),
            )
            |> ignore
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              string(v("exclude-value")),
              v("A"),
            )
            |> ignore
            @web.undef()
          }),
          @web.create("RegExp", [v("disable every"), v("")]),
        ]),
        @host.sequence([
          v("invented failure condition"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              string(v("exclude-value")),
              v("long"),
            )
          }),
          @web.create("RegExp", [v("actually present"), v("")]),
        ]),
        @host.sequence([
          v("duplicate invalidation key"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              string(v("exclude-key")),
              v("state"),
            )
            |> ignore
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              string(v("exclude-value")),
              v("current"),
            )
            |> ignore
            @web.undef()
          }),
          @web.create("RegExp", [v("already uses"), v("")]),
        ]),
        @host.sequence([
          v("review changed"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "context"), "binding"),
              "head",
              v("review2"),
            )
          }),
          @web.create("RegExp", [v("changed"), v("")]),
        ]),
        @host.sequence([
          v("task history request changed"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "context"), "binding"),
              "request",
              v(2),
            )
          }),
          @web.create("RegExp", [v("changed"), v("")]),
        ]),
        @host.sequence([
          v("not eligible"),
          v((x : V) => @host.put(@web.opt(x, "context"), "eligible", v(false))),
          @web.create("RegExp", [v("changed"), v("")]),
        ]),
        @host.sequence([
          v("existing version"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              "version",
              v("1"),
            )
          }),
          @web.create("RegExp", [v("unused version"), v("")]),
        ]),
        @host.sequence([
          v("blank evidence"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              "evidence",
              v(" "),
            )
          }),
          @web.create("RegExp", [v("Complete"), v("")]),
        ]),
        @host.sequence([
          v("oversized observation"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              "observation",
              @web.call(v("x"), "repeat", [v(8193)]),
            )
          }),
          @web.create("RegExp", [v("8192"), v("")]),
        ]),
        @host.sequence([
          v("malformed condition"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              "conditions",
              v("customer=A\nbad"),
            )
          }),
          @web.create("RegExp", [v("key=value"), v("")]),
        ]),
        @host.sequence([
          v("newline exclusion"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "draft"), "fields"),
              string(v("exclude-value")),
              v("short\nother"),
            )
          }),
          @web.create("RegExp", [v("actually present"), v("")]),
        ]),
        @host.sequence([
          v("unrepresentable original"),
          v((x : V) => {
            @host.put(
              @web.opt(@web.opt(x, "context"), "lesson"),
              "invalidation",
              @host.sequence([obj([("key", v("a")), ("value", v("b\nc"))])]),
            )
          }),
          @web.create("RegExp", [v("cannot be safely"), v("")]),
        ]),
        @host.sequence([
          v("missing exact reference"),
          v((x : V) => {
            @web.call(@web.global("Reflect"), "deleteProperty", [
              @web.opt(@web.opt(x, "context"), "reference"),
              v("record_digest"),
            ])
          }),
          @web.create("RegExp", [v("reload complete"), v("")]),
        ]),
      ]),
    ) {
    let group_1649 : V = element_1649
    let name : V = @web.opt(group_1649, "0")
    let mutate : V = @web.opt(group_1649, "1")
    let pattern : V = @web.opt(group_1649, "2")
    @host.invoke(test_value, [
      name,
      v(() => {
        let x : V = fixture()
        @host.invoke(mutate, [x]) |> ignore
        @web.call(assertion, "match", [
          @web.opt(@host.invoke(run, [x]), "error"),
          pattern,
        ])
        |> ignore
        @web.undef()
      }),
    ])
    |> ignore
  }
  @host.invoke(test_value, [
    v(
      "Unicode evidence is retained and equal bindings ignore object property order",
    ),
    v(check_unicode_evidence_is_retained_and_equal_bindings_ignore),
  ])
  |> ignore
}
