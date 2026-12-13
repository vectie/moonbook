///|
pub fn lesson_rehearsal_preview_json(text : V) -> V {
  return @web.checked(() => {
    let value : V = @web.call(@web.global("JSON"), "parse", [text])
    let strings : V = @host.sequence([
      @web.get(value, "example_input"),
      @web.get(value, "baseline_output"),
      @web.get(value, "corrected_output"),
    ])
    let required : V = @web.get(value, "required_text")
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                v(
                  !@host.same(
                    @web.get(value, "contract_version"),
                    v("moonbook.outcome-lesson-rehearsal.v1"),
                  ),
                ),
                () => {
                  @web.call(strings, "some", [
                    v(fn(s : V) -> V {
                      @host.fallback(
                        v(!@host.same(v(@host.type_name(s)), v("string"))),
                        () => v(!truthy(@web.call(s, "trim", []))),
                      )
                    }),
                  ])
                },
              ),
              () => {
                v(
                  !truthy(
                    @web.call(@web.global("Array"), "isArray", [required]),
                  ),
                )
              },
            ),
            () => v(number(@web.get(required, "length")) < 1.0),
          ),
          () => v(number(@web.get(required, "length")) > 20.0),
        ),
      ) {
      abort(
        "Rehearsal needs one example, two supplied outputs, and 1 to 20 literal checks",
      )
    }
    if truthy(
        @web.call(strings, "some", [
          v(fn(s : V) -> V { v(number(@web.get(s, "length")) > 16384.0) }),
        ]),
      ) {
      abort("Rehearsal text exceeds 16384 characters; no content was truncated")
    }
    if truthy(
        @host.fallback(
          @web.call(required, "some", [
            v(fn(s : V) -> V {
              @host.fallback(
                @host.fallback(
                  v(!@host.same(v(@host.type_name(s)), v("string"))),
                  () => v(!truthy(@web.call(s, "trim", []))),
                ),
                () => v(number(@web.get(s, "length")) > 512.0),
              )
            }),
          ]),
          () => {
            v(
              !@host.same(
                @web.get(@web.create("Set", [required]), "size"),
                @web.get(required, "length"),
              ),
            )
          },
        ),
      ) {
      abort(
        "Literal checks must be non-blank, unique, and at most 512 characters",
      )
    }
    let checks : V = @web.call(required, "map", [
      v(fn(text : V) -> V {
        obj([
          ("text", text),
          (
            "baseline_passed",
            @web.call(@web.get(value, "baseline_output"), "includes", [text]),
          ),
          (
            "corrected_passed",
            @web.call(@web.get(value, "corrected_output"), "includes", [text]),
          ),
        ])
      }),
    ])
    let before : V = @web.get(
      @web.call(checks, "filter", [
        v(fn(c : V) -> V { @web.get(c, "baseline_passed") }),
      ]),
      "length",
    )
    let after : V = @web.get(
      @web.call(checks, "filter", [
        v(fn(c : V) -> V { @web.get(c, "corrected_passed") }),
      ]),
      "length",
    )
    return @web.call(@web.global("JSON"), "stringify", [
      obj([
        ("contract_version", v("moonbook.outcome-lesson-rehearsal-result.v1")),
        ("evaluation_kind", v("operator_supplied_literal_rehearsal")),
        ("checks", checks),
        ("baseline_passed", before),
        ("corrected_passed", after),
        ("total", @web.get(checks, "length")),
        (
          "improved",
          @host.then_value(v(@host.same(after, @web.get(checks, "length"))), () => {
            v(number(before) < number(after))
          }),
        ),
        ("model_executed", v(false)),
        ("activation_authorized", v(false)),
      ]),
    ])
  }) catch {
    problem => {
      let error = problem_info(problem)
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          (
            "error",
            @host.invoke(@web.global("String"), [
              @host.fallback(@web.get(error, "message"), () => error),
            ]),
          ),
        ]),
      ])
    }
  }
}
