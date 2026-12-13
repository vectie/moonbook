///|
pub fn lesson_retained_cases_json(text : V) -> V {
  let canonical : V = v(fn(v_value : V) -> V {
    @web.call(@web.global("JSON"), "stringify", [
      v_value,
      v(fn(__value : V, x : V) -> V {
        if truthy(
            @host.then_value(
              @host.then_value(x, () => {
                v(@host.same(v(@host.type_name(x)), v("object")))
              }),
              () => v(!truthy(@web.call(@web.global("Array"), "isArray", [x]))),
            ),
          ) {
          @web.call(@web.global("Object"), "fromEntries", [
            @web.call(
              @web.call(@web.call(@web.global("Object"), "keys", [x]), "sort", []),
              "map",
              [v(fn(k : V) -> V { @host.sequence([k, @host.lookup(x, k)]) })],
            ),
          ])
        } else {
          x
        }
      }),
    ])
  })
  let same_value : V = v(fn(a : V, b : V) -> V {
    v(@host.same(@host.invoke(canonical, [a]), @host.invoke(canonical, [b])))
  })
  let str : V = v(fn(v_value : V) -> V {
    @host.then_value(v(@host.same(v(@host.type_name(v_value)), v("string"))), () => {
      v(!(!truthy(@web.call(v_value, "trim", []))))
    })
  })
  let empty : V = v(fn(notice : V) -> V {
    @web.call(@web.global("JSON"), "stringify", [
      obj([
        ("items", @host.sequence([])),
        ("unavailable", @host.sequence([])),
        ("notice", notice),
      ]),
    ])
  })
  return @web.checked(() => {
    let context : V = @web.call(@web.global("JSON"), "parse", [text])
    if truthy(
        @host.fallback(v(!truthy(context)), () => {
          v(!@host.same(@web.get(context, "eligible"), v(true)))
        }),
      ) {
      return @host.invoke(empty, [
        v(
          "Open a revision of the exact accepted-current lesson to reuse its teaching examples.",
        ),
      ])
    }
    let binding : V = @web.get(context, "binding")
    let record : V = @web.opt(binding, "record")
    let payload : V = @web.opt(record, "payload")
    let lesson : V = @web.opt(payload, "outcome_lesson")
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(v(!truthy(record)), () => {
              v(
                !truthy(
                  @host.invoke(same_value, [
                    @web.get(record, "record"),
                    @web.get(binding, "original"),
                  ]),
                ),
              )
            }),
            () => v(!truthy(lesson)),
          ),
          () => {
            v(
              !@host.same(
                @web.get(lesson, "guidance"),
                @web.get(context, "original_guidance"),
              ),
            )
          },
        ),
      ) {
      abort(
        "The retained lesson identity or guidance does not match current history.",
      )
    }
    let reviews : V = @web.call(
      @web.call(
        @host.fallback(@web.get(binding, "reviews"), () => @host.sequence([])),
        "flat",
        [],
      ),
      "map",
      [v(fn(r : V) -> V { @web.get(r, "receipt") })],
    )
    if !truthy(@web.get(reviews, "length")) {
      abort("The retained lesson has no captured named-review receipt.")
    }
    let candidates : V = @host.sequence([])
    if @host.same(
        @web.get(payload, "candidate_schema"),
        v("outcome_lesson.rehearsed.v1"),
      ) {
      let r : V = @web.get(payload, "rehearsal")
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(
                        @host.fallback(v(!truthy(r)), () => {
                          v(
                            !@host.same(
                              @web.get(r, "contract_version"),
                              v("moonbook.outcome-lesson-rehearsal.v1"),
                            ),
                          )
                        }),
                        () => {
                          v(
                            !truthy(
                              @host.invoke(same_value, [
                                @web.get(r, "lesson"),
                                lesson,
                              ]),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !truthy(
                            @web.call(
                              @host.sequence([
                                @web.get(r, "example_input"),
                                @web.get(r, "baseline_output"),
                                @web.get(r, "corrected_output"),
                              ]),
                              "every",
                              [
                                v(fn(v_value : V) -> V {
                                  @host.then_value(
                                    @host.invoke(str, [v_value]),
                                    () => {
                                      v(
                                        number(@web.get(v_value, "length")) <=
                                        16384.0,
                                      )
                                    },
                                  )
                                }),
                              ],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          @web.call(@web.global("Array"), "isArray", [
                            @web.get(r, "required_text"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(!truthy(@web.get(@web.get(r, "required_text"), "length")))
                  },
                ),
                () => {
                  v(
                    number(@web.get(@web.get(r, "required_text"), "length")) >
                    20.0,
                  )
                },
              ),
              () => {
                @web.call(@web.get(r, "required_text"), "some", [
                  v(fn(v_value : V) -> V {
                    @host.fallback(v(!truthy(@host.invoke(str, [v_value]))), () => {
                      v(number(@web.get(v_value, "length")) > 512.0)
                    })
                  }),
                ])
              },
            ),
            () => {
              v(
                !@host.same(
                  @web.get(
                    @web.create("Set", [@web.get(r, "required_text")]),
                    "size",
                  ),
                  @web.get(@web.get(r, "required_text"), "length"),
                ),
              )
            },
          ),
        ) {
        abort(
          "The retained single-example rehearsal is incomplete or incompatible.",
        )
      }
      if truthy(
          @host.fallback(
            v(
              !truthy(
                @web.call(@web.get(r, "required_text"), "every", [
                  v(fn(v_value : V) -> V {
                    @web.call(@web.get(r, "corrected_output"), "includes", [
                      v_value,
                    ])
                  }),
                ]),
              ),
            ),
            () => {
              @web.call(@web.get(r, "required_text"), "every", [
                v(fn(v_value : V) -> V {
                  @web.call(@web.get(r, "baseline_output"), "includes", [
                    v_value,
                  ])
                }),
              ])
            },
          ),
        ) {
        abort(
          "The retained corrected output does not recompute as an improvement.",
        )
      }
      @web.invoke(candidates, "push", [
        obj([
          ("id", v("retained-1")),
          ("name", v("Original teaching example")),
          ("input", @web.get(r, "example_input")),
          ("original", @web.get(r, "corrected_output")),
          ("required", @web.get(r, "required_text")),
          ("forbidden", @host.sequence([])),
          ("source_case_id", v("single-example")),
          ("source_kind", v("single_example")),
        ]),
      ])
    } else if @host.same(
        @web.get(payload, "candidate_schema"),
        v("outcome_lesson.v2"),
      ) {
      let revision : V = @web.get(payload, "revision")
      let marker : V = v(
        "Operator-reported contrasting-case rehearsal. Supplied outputs and case labels are unverified; literal matches do not demonstrate generalization or a model run. Named-human review is still required.\n",
      )
      if truthy(
          @host.fallback(
            @host.fallback(v(!truthy(revision)), () => {
              v(
                !@host.same(
                  v(@host.type_name(@web.get(revision, "reason"))),
                  v("string"),
                ),
              )
            }),
            () => {
              v(
                !truthy(
                  @web.call(@web.get(revision, "reason"), "startsWith", [marker]),
                ),
              )
            },
          ),
        ) {
        return @host.invoke(empty, [
          v(
            "This accepted revision has no supported retained contrasting-case report.",
          ),
        ])
      }
      if truthy(
          @host.fallback(
            @host.fallback(
              v(
                !@host.same(
                  @web.get(revision, "contract_version"),
                  v("moonbook.outcome-lesson-revision.v1"),
                ),
              ),
              () => {
                v(
                  !truthy(
                    @host.invoke(same_value, [
                      @web.get(revision, "lesson"),
                      lesson,
                    ]),
                  ),
                )
              },
            ),
            () => {
              v(
                number(@web.get(@web.get(revision, "reason"), "length")) >
                250000.0,
              )
            },
          ),
        ) {
        abort("The retained revision report is incompatible.")
      }
      let r : V = @web.call(@web.global("JSON"), "parse", [
        @web.call(@web.get(revision, "reason"), "slice", [
          @web.get(marker, "length"),
        ]),
      ])
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(
                        @host.fallback(
                          @host.fallback(
                            @host.fallback(
                              @host.fallback(
                                @host.fallback(
                                  @host.fallback(
                                    v(
                                      !@host.same(
                                        @web.get(r, "evaluation_kind"),
                                        v(
                                          "operator_supplied_literal_revision_rehearsal",
                                        ),
                                      ),
                                    ),
                                    () => {
                                      v(
                                        !@host.same(
                                          @web.get(r, "model_executed"),
                                          v(false),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    v(
                                      !@host.same(
                                        @web.get(r, "factual_review_complete"),
                                        v(false),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  v(
                                    !@host.same(
                                      @web.get(r, "activation_authorized"),
                                      v(false),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                v(!@host.same(@web.get(r, "ready"), v(true)))
                              },
                            ),
                            () => {
                              v(
                                !@host.same(
                                  @web.get(r, "revised_guidance"),
                                  @web.get(lesson, "guidance"),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !truthy(
                                @host.invoke(same_value, [
                                  @web.get(r, "source_lesson"),
                                  @web.get(revision, "supersedes"),
                                ]),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !truthy(
                              @web.call(@web.global("Array"), "isArray", [
                                @web.get(r, "cases"),
                              ]),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          number(@web.get(@web.get(r, "cases"), "length")) < 2.0,
                        )
                      },
                    ),
                    () => {
                      v(number(@web.get(@web.get(r, "cases"), "length")) > 6.0)
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        @web.call(@web.get(r, "cases"), "some", [
                          v(fn(c : V) -> V {
                            v(@host.same(@web.get(c, "kind"), v("useful")))
                          }),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !truthy(
                      @web.call(@web.get(r, "cases"), "some", [
                        v(fn(c : V) -> V {
                          v(@host.same(@web.get(c, "kind"), v("adverse")))
                        }),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                v(
                  !@host.same(
                    @web.get(
                      @web.create("Set", [
                        @web.call(@web.get(r, "cases"), "map", [
                          v(fn(c : V) -> V { @web.get(c, "id") }),
                        ]),
                      ]),
                      "size",
                    ),
                    @web.get(@web.get(r, "cases"), "length"),
                  ),
                )
              },
            ),
            () => {
              v(
                !@host.same(
                  @web.get(
                    @web.create("Set", [
                      @web.call(@web.get(r, "cases"), "map", [
                        v(fn(c : V) -> V {
                          if @host.same(
                              v(@host.type_name(@web.get(c, "input"))),
                              v("string"),
                            ) {
                            @web.call(@web.get(c, "input"), "trim", [])
                          } else {
                            @values.absent
                          }
                        }),
                      ]),
                    ]),
                    "size",
                  ),
                  @web.get(@web.get(r, "cases"), "length"),
                ),
              )
            },
          ),
        ) {
        abort(
          "The retained report does not describe this accepted guidance and its exact predecessor.",
        )
      }
      let mut improved : V = v(false)
      @web.call(@web.get(r, "cases"), "forEach", [
        v(fn(c : V, i : V) -> V {
          if truthy(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(
                        @host.fallback(
                          @host.fallback(
                            v(!truthy(@host.invoke(str, [@web.get(c, "id")]))),
                            () => {
                              v(
                                !truthy(
                                  @web.call(
                                    @host.sequence([v("useful"), v("adverse")]),
                                    "includes",
                                    [@web.get(c, "kind")],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(!truthy(@host.invoke(str, [@web.get(c, "name")])))
                          },
                        ),
                        () => {
                          v(
                            !truthy(
                              @web.call(
                                @host.sequence([
                                  @web.get(c, "input"),
                                  @web.get(c, "original_output"),
                                  @web.get(c, "revised_output"),
                                ]),
                                "every",
                                [str],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !truthy(
                            @web.call(@web.global("Array"), "isArray", [
                              @web.get(c, "checks"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => v(!truthy(@web.get(@web.get(c, "checks"), "length"))),
                  ),
                  () => {
                    v(number(@web.get(@web.get(c, "checks"), "length")) > 20.0)
                  },
                ),
                () => {
                  @web.call(@web.get(c, "checks"), "some", [
                    v(fn(k : V) -> V {
                      @host.fallback(
                        v(
                          !truthy(
                            @web.call(
                              @host.sequence([v("required"), v("forbidden")]),
                              "includes",
                              [@web.get(k, "kind")],
                            ),
                          ),
                        ),
                        () => {
                          v(!truthy(@host.invoke(str, [@web.get(k, "text")])))
                        },
                      )
                    }),
                  ])
                },
              ),
            ) {
            abort("A retained case or its checks is unreadable.")
          }
          let required : V = @web.call(
            @web.call(@web.get(c, "checks"), "filter", [
              v(fn(k : V) -> V {
                v(@host.same(@web.get(k, "kind"), v("required")))
              }),
            ]),
            "map",
            [v(fn(k : V) -> V { @web.get(k, "text") })],
          )
          let forbidden : V = @web.call(
            @web.call(@web.get(c, "checks"), "filter", [
              v(fn(k : V) -> V {
                v(@host.same(@web.get(k, "kind"), v("forbidden")))
              }),
            ]),
            "map",
            [v(fn(k : V) -> V { @web.get(k, "text") })],
          )
          if truthy(
              @host.fallback(
                @host.fallback(
                  v(
                    !@host.same(
                      @web.get(@web.create("Set", [required]), "size"),
                      @web.get(required, "length"),
                    ),
                  ),
                  () => {
                    v(
                      !@host.same(
                        @web.get(@web.create("Set", [forbidden]), "size"),
                        @web.get(forbidden, "length"),
                      ),
                    )
                  },
                ),
                () => {
                  @web.call(required, "some", [
                    v(fn(r : V) -> V {
                      @web.call(forbidden, "some", [
                        v(fn(f : V) -> V { @web.call(r, "includes", [f]) }),
                      ])
                    }),
                  ])
                },
              ),
            ) {
            abort("Retained checks are duplicated or contradictory.")
          }
          let mut before : V = v(0)
          let mut after : V = v(0)
          let mut regressions : V = v(0)
          for k in @host.entries(@web.get(c, "checks")) {
            let a : V = if @host.same(@web.get(k, "kind"), v("required")) {
              @web.call(@web.get(c, "original_output"), "includes", [
                @web.get(k, "text"),
              ])
            } else {
              v(
                !truthy(
                  @web.call(@web.get(c, "original_output"), "includes", [
                    @web.get(k, "text"),
                  ]),
                ),
              )
            }
            let b : V = if @host.same(@web.get(k, "kind"), v("required")) {
              @web.call(@web.get(c, "revised_output"), "includes", [
                @web.get(k, "text"),
              ])
            } else {
              v(
                !truthy(
                  @web.call(@web.get(c, "revised_output"), "includes", [
                    @web.get(k, "text"),
                  ]),
                ),
              )
            }
            if truthy(
                @host.fallback(
                  v(!@host.same(@web.get(k, "original_passed"), a)),
                  () => v(!@host.same(@web.get(k, "revised_passed"), b)),
                ),
              ) {
              abort("Stored case results do not match the retained output.")
            }
            before = @host.combine(
              before,
              @host.invoke(@web.global("Number"), [a]),
            )
            after = @host.combine(
              after,
              @host.invoke(@web.global("Number"), [b]),
            )
            regressions = @host.combine(
              regressions,
              @host.invoke(@web.global("Number"), [
                @host.then_value(a, () => v(!truthy(b))),
              ]),
            )
          }
          if truthy(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(
                        v(!@host.same(@web.get(c, "original_passed"), before)),
                        () => {
                          v(!@host.same(@web.get(c, "revised_passed"), after))
                        },
                      ),
                      () => {
                        v(
                          !@host.same(
                            @web.get(c, "total"),
                            @web.get(@web.get(c, "checks"), "length"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(!@host.same(@web.get(c, "regressions"), regressions))
                    },
                  ),
                  () => {
                    v(
                      !@host.same(
                        after,
                        @web.get(@web.get(c, "checks"), "length"),
                      ),
                    )
                  },
                ),
                () => {
                  @host.then_value(
                    v(@host.same(@web.get(c, "kind"), v("useful"))),
                    () => {
                      v(
                        !@host.same(
                          before,
                          @web.get(@web.get(c, "checks"), "length"),
                        ),
                      )
                    },
                  )
                },
              ),
            ) {
            abort(
              "The retained case totals do not recompute as a passing correction.",
            )
          }
          if truthy(
              @host.then_value(
                v(@host.same(@web.get(c, "kind"), v("adverse"))),
                () => {
                  v(
                    number(before) <
                    number(@web.get(@web.get(c, "checks"), "length")),
                  )
                },
              ),
            ) {
            improved = v(true)
          }
          @web.invoke(candidates, "push", [
            obj([
              ("id", @host.combine(v("retained-"), @host.combine(i, v(1)))),
              ("name", @web.get(c, "name")),
              ("input", @web.get(c, "input")),
              ("original", @web.get(c, "revised_output")),
              ("required", required),
              ("forbidden", forbidden),
              ("source_case_id", @web.get(c, "id")),
              ("source_kind", v("contrasting_revision")),
            ]),
          ])
          @web.undef()
        }),
      ])
      |> ignore
      if !truthy(improved) {
        abort("The retained report has no improved adverse case.")
      }
    } else {
      return @host.invoke(empty, [
        v(
          "This accepted lesson has no retained teaching examples. Manual rehearsal is available.",
        ),
      ])
    }
    let items : V = @host.sequence([])
    let unavailable : V = @host.sequence([])
    for c in @host.entries(candidates) {
      let fragments : V = @host.sequence(
        @host.spread([
          v(@web.call(@web.global("Array"), "from", [@web.get(c, "required")])),
          v(@web.call(@web.global("Array"), "from", [@web.get(c, "forbidden")])),
        ]).cast(),
      )
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                v(number(@web.get(@web.get(c, "name"), "length")) > 256.0),
                () => {
                  v(number(@web.get(@web.get(c, "input"), "length")) > 8192.0)
                },
              ),
              () => {
                v(number(@web.get(@web.get(c, "original"), "length")) > 8192.0)
              },
            ),
            () => {
              @web.call(fragments, "some", [
                v(fn(v_value : V) -> V {
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(
                        v(number(@web.get(v_value, "length")) > 256.0),
                        () => {
                          v(
                            !@host.same(@web.call(v_value, "trim", []), v_value),
                          )
                        },
                      ),
                      () => @web.call(v_value, "includes", [v("\n")]),
                    ),
                    () => @web.call(v_value, "includes", [v("\r")]),
                  )
                }),
              ])
            },
          ),
        ) {
        @web.invoke(unavailable, "push", [
          obj([
            ("id", @web.get(c, "id")),
            ("name", @web.get(c, "name")),
            (
              "reason",
              v(
                "The retained text or literal fragments do not fit this revision workbench without alteration. The original is kept unchanged; use manual cases if appropriate.",
              ),
            ),
          ]),
        ])
        continue
      }
      @web.invoke(items, "push", [
        obj([
          ("id", @web.get(c, "id")),
          ("name", @web.get(c, "name")),
          ("input", @web.get(c, "input")),
          ("original", @web.get(c, "original")),
          ("required", @web.call(@web.get(c, "required"), "join", [v("\n")])),
          ("forbidden", @web.call(@web.get(c, "forbidden"), "join", [v("\n")])),
          (
            "retained_from",
            obj([
              ("lesson", @web.get(binding, "original")),
              ("review_receipts", reviews),
              ("source_case_id", @web.get(c, "source_case_id")),
              ("source_kind", @web.get(c, "source_kind")),
            ]),
          ),
        ]),
      ])
    }
    return @web.call(@web.global("JSON"), "stringify", [
      obj([
        ("items", items),
        ("unavailable", unavailable),
        (
          "notice",
          v(
            "Remembered outputs are operator reports, not fresh execution. Supply a new revised output and an adverse case before comparing.",
          ),
        ),
      ]),
    ])
  }) catch {
    problem => {
      let error = problem_info(problem)
      return @host.invoke(empty, [
        @host.combine(
          v("Retained examples unavailable: "),
          @host.invoke(@web.global("String"), [
            @host.fallback(@web.get(error, "message"), () => error),
          ]),
        ),
      ])
    }
  }
}
