///|
using @values {type V, v, string, obj}

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let preview : V = v(@bridges.lesson_rehearsal_preview_json)

///|
let fixture : V = v(() => {
  obj([
    ("contract_version", v("moonbook.outcome-lesson-rehearsal.v1")),
    (
      "lesson",
      obj([
        ("lesson_id", v("source-comparison")),
        ("lesson_version", v("1")),
        (
          "guidance",
          v("Quote a contradiction and state acceptance separately."),
        ),
      ]),
    ),
    (
      "example_input",
      v("Compare the suppliers using the same retained source."),
    ),
    ("baseline_output", v("Source: retained. Supplier A is best.")),
    (
      "corrected_output",
      v(
        "Source: retained. Contradiction: capacities differ. Customer acceptance: not asserted.",
      ),
    ),
    (
      "required_text",
      @host.sequence([
        v("Source:"),
        v("Contradiction:"),
        v("Customer acceptance: not asserted."),
      ]),
    ),
  ])
})

///|
let run : V = v((value : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(preview, [@web.call(@web.global("JSON"), "stringify", [value])]),
  ])
})

///|
/// one fixed example reports the exact check delta and no model or activation
fn check_one_fixed_example_reports_the_exact_check_delta() -> V {
  let value : V = @host.invoke(fixture, [])
  let before : V = @web.call(@web.global("JSON"), "stringify", [value])
  let result : V = @host.invoke(run, [value])
  @web.call(assertion, "deepEqual", [
    result,
    obj([
      ("contract_version", v("moonbook.outcome-lesson-rehearsal-result.v1")),
      ("evaluation_kind", v("operator_supplied_literal_rehearsal")),
      (
        "checks",
        @host.sequence([
          obj([
            ("text", v("Source:")),
            ("baseline_passed", v(true)),
            ("corrected_passed", v(true)),
          ]),
          obj([
            ("text", v("Contradiction:")),
            ("baseline_passed", v(false)),
            ("corrected_passed", v(true)),
          ]),
          obj([
            ("text", v("Customer acceptance: not asserted.")),
            ("baseline_passed", v(false)),
            ("corrected_passed", v(true)),
          ]),
        ]),
      ),
      ("baseline_passed", v(1)),
      ("corrected_passed", v(3)),
      ("total", v(3)),
      ("improved", v(true)),
      ("model_executed", v(false)),
      ("activation_authorized", v(false)),
    ]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [value]),
    before,
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(run, [value]), result])
  |> ignore
  @web.undef()
}

///|
/// same outputs or an already passing baseline never count as improvement
fn check_same_outputs_or_an_already_passing_baseline_never() -> V {
  let value : V = @host.invoke(fixture, [])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(run, [
        @host.merge([
          obj([]),
          value,
          obj([("corrected_output", @web.opt(value, "baseline_output"))]),
        ]),
      ]),
      "improved",
    ),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(run, [
        @host.merge([
          obj([]),
          value,
          obj([("baseline_output", @web.opt(value, "corrected_output"))]),
        ]),
      ]),
      "improved",
    ),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// partial improvement and a regression both keep the save gate closed
fn check_partial_improvement_and_a_regression_both_keep_the() -> V {
  let value : V = @host.invoke(fixture, [])
  let partial : V = @host.invoke(run, [
    @host.merge([
      obj([]),
      value,
      obj([("corrected_output", v("Source: retained. Contradiction: found."))]),
    ]),
  ])
  @web.call(assertion, "equal", [@web.opt(partial, "corrected_passed"), v(2)])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(partial, "improved"), v(false)])
  |> ignore
  let regression : V = @host.invoke(run, [
    @host.merge([
      obj([]),
      value,
      obj([
        (
          "corrected_output",
          v("Contradiction: found. Customer acceptance: not asserted."),
        ),
      ]),
    ]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(regression, "checks"), v(0)),
      "corrected_passed",
    ),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(regression, "improved"), v(false)])
  |> ignore
  @web.undef()
}

///|
/// case-sensitive exact Unicode fragments remain data
fn check_case_sensitive_exact_unicode_fragments_remain_data() -> V {
  let value : V = @host.merge([
    obj([]),
    @host.invoke(fixture, []),
    obj([
      (
        "required_text",
        @host.sequence([
          v("東京 😀"),
          v("<script>throw Error(\"no\")</script>"),
        ]),
      ),
      ("baseline_output", v("東京")),
      (
        "corrected_output",
        v("東京 😀 <script>throw Error(\"no\")</script>"),
      ),
    ]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(run, [value]), "improved"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(run, [
        @host.merge([
          obj([]),
          @host.invoke(fixture, []),
          obj([
            (
              "corrected_output",
              @web.call(
                @web.opt(@host.invoke(fixture, []), "corrected_output"),
                "toLowerCase",
                [],
              ),
            ),
          ]),
        ]),
      ]),
      "improved",
    ),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// missing text and malformed JSON are repairable errors
fn check_missing_text_and_malformed_json_are_repairable_errors() -> V {
  for
    field in @host.entries(
      @host.sequence([
        v("example_input"),
        v("baseline_output"),
        v("corrected_output"),
      ]),
    ) {
    for
      value in @host.entries(
        @host.sequence([v(""), v("  \n"), @values.absent, v(4)]),
      ) {
      @web.call(assertion, "match", [
        @web.opt(
          @host.invoke(run, [
            @host.merge([
              obj([]),
              @host.invoke(fixture, []),
              obj([(string(field), value)]),
            ]),
          ]),
          "error",
        ),
        @web.create("RegExp", [v("needs one example"), v("")]),
      ])
      |> ignore
    }
  }
  @web.call(assertion, "equal", [
    v(
      @host.type_name(
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            @host.invoke(preview, [v("{")]),
          ]),
          "error",
        ),
      ),
    ),
    v("string"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    v(
      @host.type_name(
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            @host.invoke(preview, [v("null")]),
          ]),
          "error",
        ),
      ),
    ),
    v("string"),
  ])
  |> ignore
  @web.undef()
}

///|
/// empty duplicate blank and excessive check lists are rejected without truncation
fn check_empty_duplicate_blank_and_excessive_check_lists_are() -> V {
  for
    checks in @host.entries(
      @host.sequence([
        @host.sequence([]),
        @web.call(@host.invoke(@web.global("Array"), [v(21)]), "fill", [v("x")]),
      ]),
    ) {
    @web.call(assertion, "match", [
      @web.opt(
        @host.invoke(run, [
          @host.merge([
            obj([]),
            @host.invoke(fixture, []),
            obj([("required_text", checks)]),
          ]),
        ]),
        "error",
      ),
      @web.create("RegExp", [v("1 to 20"), v("")]),
    ])
    |> ignore
  }
  for
    checks in @host.entries(
      @host.sequence([
        @host.sequence([v("Source:"), v("Source:")]),
        @host.sequence([v(" ")]),
        @host.sequence([@web.call(v("x"), "repeat", [v(513)])]),
        @host.sequence([v(false)]),
      ]),
    ) {
    @web.call(assertion, "match", [
      @web.opt(
        @host.invoke(run, [
          @host.merge([
            obj([]),
            @host.invoke(fixture, []),
            obj([("required_text", checks)]),
          ]),
        ]),
        "error",
      ),
      @web.create("RegExp", [v("non-blank, unique"), v("")]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// exact output limit is accepted while over-limit text is rejected
fn check_exact_output_limit_is_accepted_while_over_limit() -> V {
  let value : V = @host.merge([
    obj([]),
    @host.invoke(fixture, []),
    obj([
      ("corrected_output", @web.call(v("x"), "repeat", [v(16384)])),
      ("required_text", @host.sequence([v("x")])),
    ]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(run, [value]), "improved"),
    v(true),
  ])
  |> ignore
  for
    field in @host.entries(
      @host.sequence([
        v("example_input"),
        v("baseline_output"),
        v("corrected_output"),
      ]),
    ) {
    @web.call(assertion, "match", [
      @web.opt(
        @host.invoke(run, [
          @host.merge([
            obj([]),
            value,
            obj([(string(field), @web.call(v("x"), "repeat", [v(16385)]))]),
          ]),
        ]),
        "error",
      ),
      @web.create("RegExp", [v("exceeds 16384"), v("")]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// a supplied pass claim cannot replace recomputed results
fn check_a_supplied_pass_claim_cannot_replace_recomputed_results() -> V {
  let value : V = @host.invoke(fixture, [])
  let result : V = @host.invoke(run, [
    @host.merge([
      obj([]),
      value,
      obj([
        ("corrected_output", @web.opt(value, "baseline_output")),
        ("improved", v(true)),
        ("model_executed", v(true)),
        ("activation_authorized", v(true)),
      ]),
    ]),
  ])
  @web.call(assertion, "equal", [@web.opt(result, "improved"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(result, "model_executed"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(result, "activation_authorized"),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// changed output is evaluated independently instead of reusing an old pass
fn check_changed_output_is_evaluated_independently_instead_of_reusing() -> V {
  let value : V = @host.invoke(fixture, [])
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(run, [value]), "improved"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(run, [
        @host.merge([
          obj([]),
          value,
          obj([("corrected_output", v("Changed after rehearsal."))]),
        ]),
      ]),
      "improved",
    ),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(run, [value]), "improved"),
    v(true),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "one fixed example reports the exact check delta and no model or activation",
    ),
    v(check_one_fixed_example_reports_the_exact_check_delta),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("same outputs or an already passing baseline never count as improvement"),
    v(check_same_outputs_or_an_already_passing_baseline_never),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("partial improvement and a regression both keep the save gate closed"),
    v(check_partial_improvement_and_a_regression_both_keep_the),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("case-sensitive exact Unicode fragments remain data"),
    v(check_case_sensitive_exact_unicode_fragments_remain_data),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("missing text and malformed JSON are repairable errors"),
    v(check_missing_text_and_malformed_json_are_repairable_errors),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "empty duplicate blank and excessive check lists are rejected without truncation",
    ),
    v(check_empty_duplicate_blank_and_excessive_check_lists_are),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("exact output limit is accepted while over-limit text is rejected"),
    v(check_exact_output_limit_is_accepted_while_over_limit),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("a supplied pass claim cannot replace recomputed results"),
    v(check_a_supplied_pass_claim_cannot_replace_recomputed_results),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "changed output is evaluated independently instead of reusing an old pass",
    ),
    v(check_changed_output_is_evaluated_independently_instead_of_reusing),
  ])
  |> ignore
}
