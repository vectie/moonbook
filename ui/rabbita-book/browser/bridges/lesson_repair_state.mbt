///|
pub fn lesson_repair_plan_json(text : V) -> V {
  return @web.checked(() => {
    let x : V = @web.call(@web.global("JSON"), "parse", [text])
    let d : V = @web.get(x, "draft")
    let c : V = @web.get(x, "context")
    let mut canonical : V = @web.undef()
    canonical = v(fn(v_value : V) -> V {
      @web.call(@web.global("JSON"), "stringify", [
        if truthy(
            @host.then_value(v_value, () => {
              v(@host.same(v(@host.type_name(v_value)), v("object")))
            }),
          ) {
          if truthy(@web.call(@web.global("Array"), "isArray", [v_value])) {
            @web.call(v_value, "map", [
              v(fn(z : V) -> V {
                @web.call(@web.global("JSON"), "parse", [
                  @host.invoke(canonical, [z]),
                ])
              }),
            ])
          } else {
            @web.call(@web.global("Object"), "fromEntries", [
              @web.call(
                @web.call(
                  @web.call(@web.global("Object"), "keys", [v_value]),
                  "sort",
                  [],
                ),
                "map",
                [
                  v(fn(k : V) -> V {
                    @host.sequence([
                      k,
                      @web.call(@web.global("JSON"), "parse", [
                        @host.invoke(canonical, [@host.lookup(v_value, k)]),
                      ]),
                    ])
                  }),
                ],
              ),
            ])
          }
        } else {
          v_value
        },
      ])
    })
    let str : V = v(fn(v_value : V) -> V {
      @host.then_value(
        v(@host.same(v(@host.type_name(v_value)), v("string"))),
        () => v(!(!truthy(@web.call(v_value, "trim", [])))),
      )
    })
    let reference_for : V = v(fn(v_value : V) -> V {
      @host.then_value(v_value, () => {
        @web.call(
          @host.sequence([
            v("record_id"),
            v("record_version"),
            v("record_digest"),
          ]),
          "every",
          [v(fn(k : V) -> V { @host.invoke(str, [@host.lookup(v_value, k)]) })],
        )
      })
    })
    if truthy(
        @host.fallback(
          @host.fallback(@host.fallback(v(!truthy(d)), () => v(!truthy(c))), () => {
            v(!truthy(@web.get(c, "eligible")))
          }),
          () => {
            v(
              !@host.same(
                @host.invoke(canonical, [@web.get(d, "binding")]),
                @host.invoke(canonical, [@web.get(c, "binding")]),
              ),
            )
          },
        ),
      ) {
      abort(
        "The reviewed lesson or history changed. Start a fresh failure case; original guidance is untouched.",
      )
    }
    let f : V = @web.get(d, "fields")
    let lesson : V = @web.get(c, "lesson")
    for
      k in @host.entries(
        @host.sequence([
          v("task-id"),
          v("task-version"),
          v("task-digest"),
          v("observation"),
          v("evidence"),
          v("conditions"),
          v("exclude-key"),
          v("exclude-value"),
          v("version"),
        ]),
      ) {
      if !truthy(@host.invoke(str, [@host.lookup(f, k)])) {
        abort(
          "Complete the exact later task, evidence, observation, conditions, exclusion and new version.",
        )
      }
    }
    if truthy(
        @web.call(@web.call(@web.global("Object"), "values", [f]), "some", [
          v(fn(v_value : V) -> V {
            @host.fallback(
              v(!@host.same(v(@host.type_name(v_value)), v("string"))),
              () => v(number(@web.get(v_value, "length")) > 8192.0),
            )
          }),
        ]),
      ) {
      abort(
        "Each failure-case field is limited to 8192 characters; nothing was truncated.",
      )
    }
    let conditions : V = @web.call(
      @web.call(
        @web.call(@web.get(f, "conditions"), "split", [v("\n")]),
        "filter",
        [v(fn(v_value : V) -> V { @web.call(v_value, "trim", []) })],
      ),
      "map",
      [
        v(fn(line : V) -> V {
          let i : V = @web.call(line, "indexOf", [v("=")])
          if number(i) < 1.0 {
            abort("Use one key=value per task condition.")
          }
          return obj([
            ("key", @web.call(@web.call(line, "slice", [v(0), i]), "trim", [])),
            (
              "value",
              @web.call(
                @web.call(line, "slice", [@host.combine(i, v(1))]),
                "trim",
                [],
              ),
            ),
          ])
        }),
      ],
    )
    let valid : V = v(fn(q : V) -> V {
      @host.then_value(
        @host.then_value(
          @host.then_value(
            @host.then_value(q, () => @host.invoke(str, [@web.get(q, "key")])),
            () => @host.invoke(str, [@web.get(q, "value")]),
          ),
          () => {
            v(
              !truthy(
                @web.call(
                  @web.create("RegExp", [v("[=\\r\\n]"), v("")]),
                  "test",
                  [@web.get(q, "key")],
                ),
              ),
            )
          },
        ),
        () => {
          v(
            !truthy(
              @web.call(@web.create("RegExp", [v("[\\r\\n]"), v("")]), "test", [
                @web.get(q, "value"),
              ]),
            ),
          )
        },
      )
    })
    if truthy(
        @host.fallback(
          @host.fallback(v(number(@web.get(conditions, "length")) > 40.0), () => {
            v(!truthy(@web.call(conditions, "every", [valid])))
          }),
          () => {
            v(
              !@host.same(
                @web.get(
                  @web.create("Set", [
                    @web.call(conditions, "map", [
                      v(fn(q : V) -> V { @web.get(q, "key") }),
                    ]),
                  ]),
                  "size",
                ),
                @web.get(conditions, "length"),
              ),
            )
          },
        ),
      ) {
      abort("Use at most 40 unique, nonblank task conditions.")
    }
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                v(
                  !truthy(
                    @web.call(@web.global("Array"), "isArray", [
                      @web.get(lesson, "applicability"),
                    ]),
                  ),
                ),
                () => {
                  v(
                    !truthy(
                      @web.get(@web.get(lesson, "applicability"), "length"),
                    ),
                  )
                },
              ),
              () => {
                v(
                  !truthy(
                    @web.call(@web.get(lesson, "applicability"), "every", [
                      valid,
                    ]),
                  ),
                )
              },
            ),
            () => {
              v(
                !truthy(
                  @web.call(@web.global("Array"), "isArray", [
                    @web.get(lesson, "invalidation"),
                  ]),
                ),
              )
            },
          ),
          () => {
            v(
              !truthy(
                @web.call(@web.get(lesson, "invalidation"), "every", [valid]),
              ),
            )
          },
        ),
      ) {
      abort("The original lesson scope cannot be safely edited in this form.")
    }
    let matches : V = v(fn(q : V) -> V {
      @web.call(conditions, "some", [
        v(fn(v_value : V) -> V {
          @host.then_value(
            v(@host.same(@web.get(v_value, "key"), @web.get(q, "key"))),
            () => {
              v(@host.same(@web.get(v_value, "value"), @web.get(q, "value")))
            },
          )
        }),
      ])
    })
    if !truthy(@web.call(@web.get(lesson, "applicability"), "every", [matches])) {
      abort(
        "This case does not meet the original lesson scope. Record it separately rather than repairing this lesson.",
      )
    }
    if truthy(@web.call(@web.get(lesson, "invalidation"), "some", [matches])) {
      abort(
        "The original lesson already excludes this case. No narrowing is needed.",
      )
    }
    let exclusion : V = obj([
      ("key", @web.call(@host.lookup(f, v("exclude-key")), "trim", [])),
      ("value", @web.call(@host.lookup(f, v("exclude-value")), "trim", [])),
    ])
    if truthy(
        @host.fallback(v(!truthy(@host.invoke(valid, [exclusion]))), () => {
          v(!truthy(@host.invoke(matches, [exclusion])))
        }),
      ) {
      abort(
        "Choose an exclusion condition actually present in this later task.",
      )
    }
    if truthy(
        @web.call(@web.get(lesson, "applicability"), "some", [
          v(fn(q : V) -> V {
            @host.then_value(
              v(@host.same(@web.get(q, "key"), @web.get(exclusion, "key"))),
              () => {
                v(
                  @host.same(@web.get(q, "value"), @web.get(exclusion, "value")),
                )
              },
            )
          }),
        ]),
      ) {
      abort(
        "That exclusion would disable every applicable task. Choose a distinguishing failure condition.",
      )
    }
    if truthy(
        @web.call(@web.get(lesson, "invalidation"), "some", [
          v(fn(q : V) -> V {
            v(@host.same(@web.get(q, "key"), @web.get(exclusion, "key")))
          }),
        ]),
      ) {
      abort(
        "An exclusion already uses that condition name. Use the ordinary revision editor to review a broader change.",
      )
    }
    if truthy(
        @host.fallback(
          @host.fallback(
            v(!truthy(@host.invoke(reference_for, [@web.get(c, "reference")]))),
            () => {
              v(
                !truthy(
                  @web.call(@web.global("Array"), "isArray", [
                    @web.get(c, "versions"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @web.call(@web.get(c, "versions"), "includes", [
              @web.get(f, "version"),
            ])
          },
        ),
      ) {
      abort("Choose an unused version and reload complete lesson history.")
    }
    let invalidation : V = @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.get(lesson, "invalidation"),
          ]),
        ),
        @host.sequence([exclusion]),
      ]).cast(),
    )
    let evidence : V = obj([
      ("kind", v("operator_reported_counterexample")),
      (
        "task",
        obj([
          ("record_id", @host.lookup(f, v("task-id"))),
          ("record_version", @host.lookup(f, v("task-version"))),
          ("record_digest", @host.lookup(f, v("task-digest"))),
        ]),
      ),
      ("conditions", conditions),
      ("observation", @web.get(f, "observation")),
      ("evidence_reference", @web.get(f, "evidence")),
      ("excluded_condition", exclusion),
      ("source_lesson", @web.get(c, "reference")),
      ("factual_review_complete", v(false)),
      ("model_executed", v(false)),
    ])
    return @web.call(@web.global("JSON"), "stringify", [
      obj([
        (
          "invalidation",
          @web.call(
            @web.call(invalidation, "map", [
              v(fn(q : V) -> V {
                @host.combine(
                  @host.combine(@web.get(q, "key"), v("=")),
                  @web.get(q, "value"),
                )
              }),
            ]),
            "join",
            [v("\n")],
          ),
        ),
        ("version", @web.get(f, "version")),
        (
          "reason",
          @host.combine(
            v(
              "Narrow scope after an operator-reported later-task failure. Evidence is unverified and requires named-human review.\n",
            ),
            @web.call(@web.global("JSON"), "stringify", [
              evidence,
              @values.absent,
              v(2),
            ]),
          ),
        ),
        ("exclusion", exclusion),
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
