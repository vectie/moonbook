///|
pub fn lesson_comparison_transition_json(text : V) -> V {
  let empty : V = v(fn() -> V {
    obj([
      ("revision", v(0)),
      ("query", @values.absent),
      ("input", v("")),
      ("checks", v("")),
      ("entries", @host.sequence([])),
      ("preview", @values.absent),
    ])
  })
  let canonical : V = v(fn(value : V) -> V {
    @web.call(@web.global("JSON"), "stringify", [
      value,
      v(fn(_key : V, v_value : V) -> V {
        if truthy(
            @host.then_value(
              @host.then_value(v_value, () => {
                v(@host.same(v(@host.type_name(v_value)), v("object")))
              }),
              () => {
                v(
                  !truthy(@web.call(@web.global("Array"), "isArray", [v_value])),
                )
              },
            ),
          ) {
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
                  @host.sequence([k, @host.lookup(v_value, k)])
                }),
              ],
            ),
          ])
        } else {
          v_value
        }
      }),
    ])
  })
  let same_value : V = v(fn(a : V, b : V) -> V {
    v(@host.same(@host.invoke(canonical, [a]), @host.invoke(canonical, [b])))
  })
  let string_value : V = v(fn(v_value : V) -> V {
    @host.then_value(v(@host.same(v(@host.type_name(v_value)), v("string"))), () => {
      v(!(!truthy(@web.call(v_value, "trim", []))))
    })
  })
  let reference : V = v(fn(r : V) -> V {
    @host.then_value(r, () => {
      @web.call(
        @host.sequence([v("record_id"), v("record_version"), v("record_digest")]),
        "every",
        [v(fn(k : V) -> V { @host.invoke(string_value, [@host.lookup(r, k)]) })],
      )
    })
  })
  let condition : V = v(fn(c : V) -> V {
    @host.then_value(
      @host.then_value(c, () => @host.invoke(string_value, [@web.get(c, "key")])),
      () => @host.invoke(string_value, [@web.get(c, "value")]),
    )
  })
  let label : V = v(fn(v_value : V) -> V {
    if @host.same(v(@host.type_name(v_value)), v("string")) {
      v_value
    } else {
      @values.absent
    }
  })
  let mut state : V = @host.invoke(empty, [])
  return @web.checked(() => {
    let request : V = @web.call(@web.global("JSON"), "parse", [text])
    state = @host.fallback(@web.get(request, "state"), () => {
      @host.invoke(empty, [])
    })
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  v(
                    !truthy(
                      @web.call(@web.global("Number"), "isSafeInteger", [
                        @web.get(state, "revision"),
                      ]),
                    ),
                  ),
                  () => v(number(@web.get(state, "revision")) < 0.0),
                ),
                () => {
                  v(
                    !truthy(
                      @web.call(@web.global("Array"), "isArray", [
                        @web.get(state, "entries"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                v(number(@web.get(@web.get(state, "entries"), "length")) > 4.0)
              },
            ),
            () => {
              v(
                !@host.same(
                  v(@host.type_name(@web.get(state, "input"))),
                  v("string"),
                ),
              )
            },
          ),
          () => {
            v(
              !@host.same(
                v(@host.type_name(@web.get(state, "checks"))),
                v("string"),
              ),
            )
          },
        ),
      ) {
      abort("Comparison draft is unreadable. Clear it and start again.")
    }
    let action : V = @host.fallback(@web.get(request, "action"), () => {
      obj([("kind", v("inspect"))])
    })
    let context : V = @web.get(request, "context")
    if truthy(
        @host.then_value(
          v(!@host.same(@web.get(action, "kind"), v("inspect"))),
          () => {
            v(
              !@host.same(
                @web.get(action, "expected_revision"),
                @web.get(state, "revision"),
              ),
            )
          },
        ),
      ) {
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", state),
          ("error", v("This comparison changed. Use its current controls.")),
        ]),
      ])
    }
    if truthy(
        @host.then_value(
          v(!@host.same(@web.get(action, "kind"), v("inspect"))),
          () => @web.get(request, "pending"),
        ),
      ) {
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", state),
          (
            "error",
            v(
              "Wait for the current lesson request before changing the comparison.",
            ),
          ),
        ]),
      ])
    }
    if @host.same(@web.get(action, "kind"), v("clear")) {
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          (
            "state",
            @host.merge([
              obj([]),
              @host.invoke(empty, []),
              obj([
                ("revision", @host.combine(@web.get(state, "revision"), v(1))),
              ]),
            ]),
          ),
          ("available", @host.sequence([])),
          ("current", v(false)),
          ("preview_current", v(false)),
        ]),
      ])
    }
    if @host.same(@web.get(action, "kind"), v("remove")) {
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          (
            "state",
            @host.merge([
              obj([]),
              state,
              obj([
                (
                  "entries",
                  @web.call(@web.get(state, "entries"), "filter", [
                    v(fn(v_value : V) -> V {
                      v(
                        !truthy(
                          @host.invoke(same_value, [
                            @web.get(@web.get(v_value, "lesson"), "reference"),
                            @web.get(action, "reference"),
                          ]),
                        ),
                      )
                    }),
                  ]),
                ),
                ("revision", @host.combine(@web.get(state, "revision"), v(1))),
                ("preview", @values.absent),
              ]),
            ]),
          ),
          ("available", @host.sequence([])),
          ("current", v(false)),
          ("preview_current", v(false)),
        ]),
      ])
    }
    let available : V = @host.sequence([])
    if truthy(context) {
      let group_23724 : V = context
      let query : V = @web.opt(group_23724, "query")
      let retrieval : V = @web.opt(group_23724, "retrieval")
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
                              @host.fallback(v(!truthy(query)), () => {
                                v(
                                  !@host.same(
                                    @web.get(query, "contract_version"),
                                    v("moonbook.outcome-lesson-query.v1"),
                                  ),
                                )
                              }),
                              () => {
                                v(
                                  !truthy(
                                    @host.invoke(reference, [
                                      @web.get(query, "target_task"),
                                    ]),
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !truthy(
                                  @web.call(@web.global("Array"), "isArray", [
                                    @web.get(query, "conditions"),
                                  ]),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !truthy(
                                @web.call(
                                  @web.get(query, "conditions"),
                                  "every",
                                  [condition],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !@host.same(
                              @web.get(
                                @web.create("Set", [
                                  @web.call(
                                    @web.get(query, "conditions"),
                                    "map",
                                    [v(fn(c : V) -> V { @web.get(c, "key") })],
                                  ),
                                ]),
                                "size",
                              ),
                              @web.get(@web.get(query, "conditions"), "length"),
                            ),
                          )
                        },
                      ),
                      () => v(!truthy(retrieval)),
                    ),
                    () => {
                      v(
                        !@host.same(
                          @web.get(retrieval, "contract_version"),
                          v("moonbook.outcome-lesson-retrieval.v1"),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        @host.invoke(same_value, [
                          query,
                          @web.get(retrieval, "query"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !@host.same(
                      @web.get(retrieval, "activation_authorized"),
                      v(false),
                    ),
                  )
                },
              ),
              () => {
                v(
                  !@host.same(
                    @web.get(retrieval, "external_side_effects_applied"),
                    v(false),
                  ),
                )
              },
            ),
            () => {
              v(
                !truthy(
                  @web.call(@web.global("Array"), "isArray", [
                    @web.get(retrieval, "matches"),
                  ]),
                ),
              )
            },
          ),
        ) {
        abort("Find reviewed lessons again for this exact task and conditions.")
      }
      for item in @host.entries(@web.get(retrieval, "matches")) {
        let record : V = @web.get(item, "lesson")
        let review : V = @web.get(item, "review")
        let lesson : V = @host.then_value(
          @host.then_value(record, () => @web.get(record, "payload")),
          () => @web.get(@web.get(record, "payload"), "outcome_lesson"),
        )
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
                                      @host.fallback(
                                        @host.fallback(
                                          @host.fallback(
                                            @host.fallback(
                                              @host.fallback(
                                                @host.fallback(
                                                  @host.fallback(
                                                    @host.fallback(
                                                      @host.fallback(
                                                        v(!truthy(record)),
                                                        () => v(!truthy(lesson)),
                                                      ),
                                                      () => {
                                                        v(
                                                          !truthy(
                                                            @web.call(
                                                              @host.sequence([
                                                                v(
                                                                  "outcome_lesson.v1",
                                                                ),
                                                                v(
                                                                  "outcome_lesson.v2",
                                                                ),
                                                                v(
                                                                  "outcome_lesson.rehearsed.v1",
                                                                ),
                                                              ]),
                                                              "includes",
                                                              [
                                                                @web.get(
                                                                  @web.get(
                                                                    record, "payload",
                                                                  ),
                                                                  "candidate_schema",
                                                                ),
                                                              ],
                                                            ),
                                                          ),
                                                        )
                                                      },
                                                    ),
                                                    () => {
                                                      v(
                                                        !truthy(
                                                          @host.invoke(
                                                            reference,
                                                            [
                                                              @web.get(
                                                                record, "record",
                                                              ),
                                                            ],
                                                          ),
                                                        ),
                                                      )
                                                    },
                                                  ),
                                                  () => {
                                                    v(
                                                      !truthy(
                                                        @host.invoke(
                                                          string_value,
                                                          [
                                                            @web.get(
                                                              record, "title",
                                                            ),
                                                          ],
                                                        ),
                                                      ),
                                                    )
                                                  },
                                                ),
                                                () => {
                                                  v(
                                                    !truthy(
                                                      @host.invoke(
                                                        string_value,
                                                        [
                                                          @web.get(
                                                            lesson, "guidance",
                                                          ),
                                                        ],
                                                      ),
                                                    ),
                                                  )
                                                },
                                              ),
                                              () => {
                                                v(
                                                  !truthy(
                                                    @host.invoke(string_value, [
                                                      @web.get(
                                                        lesson, "lesson_id",
                                                      ),
                                                    ]),
                                                  ),
                                                )
                                              },
                                            ),
                                            () => {
                                              v(
                                                !@host.same(
                                                  @host.invoke(label, [
                                                    @web.get(record, "stage"),
                                                  ]),
                                                  v("DeliverableAcceptance"),
                                                ),
                                              )
                                            },
                                          ),
                                          () => v(!truthy(review)),
                                        ),
                                        () => {
                                          v(
                                            !@host.same(
                                              @host.invoke(label, [
                                                @web.get(review, "stage"),
                                              ]),
                                              v("DeliverableAcceptance"),
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        v(
                                          !truthy(
                                            @host.invoke(same_value, [
                                              @web.get(review, "subject"),
                                              @web.get(record, "record"),
                                            ]),
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      v(
                                        !@host.same(
                                          @web.get(review, "disposition"),
                                          v("Accept"),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    v(
                                      !@host.same(
                                        @web.get(review, "requested"),
                                        v("Accept"),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  v(
                                    !@host.same(
                                      @web.get(review, "review_complete"),
                                      v(true),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                v(
                                  !@host.same(
                                    @host.invoke(label, [
                                      @web.get(review, "reviewer_kind"),
                                    ]),
                                    v("Human"),
                                  ),
                                )
                              },
                            ),
                            () => v(!truthy(@web.get(review, "reviewer"))),
                          ),
                          () => {
                            v(
                              !@host.same(
                                @web.get(
                                  @web.get(review, "reviewer"),
                                  "authorized",
                                ),
                                v(true),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !truthy(
                              @host.invoke(string_value, [
                                @web.get(
                                  @web.get(review, "reviewer"),
                                  "reviewer_id",
                                ),
                              ]),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !@host.same(
                            @web.get(review, "side_effects_applied"),
                            v(false),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          @web.call(@web.global("Array"), "isArray", [
                            @web.get(review, "issues"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => @web.get(@web.get(review, "issues"), "length"),
                ),
                () => {
                  v(
                    !truthy(
                      @host.invoke(reference, [@web.get(review, "receipt")]),
                    ),
                  )
                },
              ),
              () => {
                @host.then_value(
                  v(
                    !@host.same(
                      @web.get(item, "selection_review"),
                      @values.absent,
                    ),
                  ),
                  () => {
                    v(
                      !truthy(
                        @host.invoke(reference, [
                          @web.get(item, "selection_review"),
                        ]),
                      ),
                    )
                  },
                )
              },
            ),
          ) {
          abort(
            "A comparison candidate has no complete named-human acceptance. Reload lessons.",
          )
        }
        if truthy(
            @host.fallback(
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
                            @web.get(
                              @web.get(lesson, "applicability"),
                              "length",
                            ),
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
                        @web.call(
                          @host.sequence(
                            @host.spread([
                              v(
                                @web.call(@web.global("Array"), "from", [
                                  @web.get(lesson, "applicability"),
                                ]),
                              ),
                              v(
                                @web.call(@web.global("Array"), "from", [
                                  @web.get(lesson, "invalidation"),
                                ]),
                              ),
                            ]).cast(),
                          ),
                          "every",
                          [condition],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !truthy(
                      @web.call(@web.get(lesson, "applicability"), "every", [
                        v(fn(c : V) -> V {
                          @web.call(@web.get(query, "conditions"), "some", [
                            v(fn(q : V) -> V {
                              @host.invoke(same_value, [c, q])
                            }),
                          ])
                        }),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @web.call(@web.get(lesson, "invalidation"), "some", [
                  v(fn(c : V) -> V {
                    @web.call(@web.get(query, "conditions"), "some", [
                      v(fn(q : V) -> V { @host.invoke(same_value, [c, q]) }),
                    ])
                  }),
                ])
              },
            ),
          ) {
          abort(
            "A comparison candidate is outside this task scope or is invalidated. Reload lessons.",
          )
        }
        if !truthy(
            @web.call(
              @host.sequence([
                @web.get(lesson, "outcome"),
                @web.get(lesson, "assessment"),
                @web.get(lesson, "assessment_review"),
              ]),
              "every",
              [reference],
            ),
          ) {
          abort(
            "A comparison candidate has incomplete source references. Reload lessons.",
          )
        }
        let entry : V = obj([
          ("reference", @web.get(record, "record")),
          ("lesson_id", @web.get(lesson, "lesson_id")),
          ("title", @web.get(record, "title")),
          ("guidance", @web.get(lesson, "guidance")),
          ("applicability", @web.get(lesson, "applicability")),
          ("invalidation", @web.get(lesson, "invalidation")),
          ("reviewer", @web.get(@web.get(review, "reviewer"), "reviewer_id")),
          ("review", @web.get(review, "receipt")),
          ("selection_review", @web.get(item, "selection_review")),
          (
            "source",
            obj([
              ("outcome", @web.get(lesson, "outcome")),
              ("assessment", @web.get(lesson, "assessment")),
              ("assessment_review", @web.get(lesson, "assessment_review")),
            ]),
          ),
        ])
        if truthy(
            @web.call(available, "some", [
              v(fn(v_value : V) -> V {
                @host.invoke(same_value, [
                  @web.get(v_value, "reference"),
                  @web.get(entry, "reference"),
                ])
              }),
            ]),
          ) {
          abort("Duplicate exact lesson result. Reload lessons.")
        }
        @web.invoke(available, "push", [entry])
      }
    }
    let current : V = @host.then_value(
      @host.then_value(v(!(!truthy(context))), () => {
        @host.invoke(same_value, [
          @web.get(state, "query"),
          @web.get(context, "query"),
        ])
      }),
      () => {
        @web.call(@web.get(state, "entries"), "every", [
          v(fn(entry : V) -> V {
            @web.call(available, "some", [
              v(fn(v_value : V) -> V {
                @host.invoke(same_value, [v_value, @web.get(entry, "lesson")])
              }),
            ])
          }),
        ])
      },
    )
    let fingerprint : V = v(fn() -> V {
      @host.invoke(canonical, [
        obj([
          ("query", @web.get(state, "query")),
          ("input", @web.get(state, "input")),
          ("checks", @web.get(state, "checks")),
          ("entries", @web.get(state, "entries")),
        ]),
      ])
    })
    let preview_current : V = @host.then_value(
      @host.then_value(current, () => @web.get(state, "preview")),
      () => {
        v(
          @host.same(
            @web.get(@web.get(state, "preview"), "binding"),
            @host.invoke(fingerprint, []),
          ),
        )
      },
    )
    let respond : V = v(fn(arg_0 : V) -> V {
      let extra : V = @host.default_value(arg_0, () => obj([]))
      let fresh : V = @host.then_value(
        @host.then_value(v(!(!truthy(context))), () => {
          @host.invoke(same_value, [
            @web.get(state, "query"),
            @web.get(context, "query"),
          ])
        }),
        () => {
          @web.call(@web.get(state, "entries"), "every", [
            v(fn(entry : V) -> V {
              @web.call(available, "some", [
                v(fn(v_value : V) -> V {
                  @host.invoke(same_value, [v_value, @web.get(entry, "lesson")])
                }),
              ])
            }),
          ])
        },
      )
      return @web.call(@web.global("JSON"), "stringify", [
        @host.merge([
          obj([
            ("state", state),
            ("available", available),
            ("current", fresh),
            (
              "preview_current",
              v(
                !(!truthy(
                  @host.then_value(
                    @host.then_value(fresh, () => @web.get(state, "preview")),
                    () => {
                      v(
                        @host.same(
                          @web.get(@web.get(state, "preview"), "binding"),
                          @host.invoke(fingerprint, []),
                        ),
                      )
                    },
                  ),
                )),
              ),
            ),
          ]),
          extra,
          obj([]),
        ]),
      ])
    })
    if @host.same(@web.get(action, "kind"), v("inspect")) {
      return @host.invoke(respond, [])
    }
    let change : V = v(fn(fields : V) -> V {
      state = @host.merge([
        obj([]),
        state,
        obj([]),
        fields,
        obj([
          ("revision", @host.combine(@web.get(state, "revision"), v(1))),
          ("preview", @values.absent),
        ]),
      ])
      @web.undef()
    })
    if @host.same(@web.get(action, "kind"), v("add")) {
      let candidate : V = @web.call(available, "find", [
        v(fn(v_value : V) -> V {
          @host.invoke(same_value, [
            @web.get(v_value, "reference"),
            @web.get(action, "reference"),
          ])
        }),
      ])
      if !truthy(candidate) {
        abort("Choose an exact reviewed lesson in the current task results.")
      }
      if truthy(
          @host.then_value(@web.get(@web.get(state, "entries"), "length"), () => {
            v(!truthy(current))
          }),
        ) {
        abort(
          "The task or reviewed lessons changed. Clear this comparison before choosing fresh versions.",
        )
      }
      if truthy(
          @web.call(@web.get(state, "entries"), "some", [
            v(fn(v_value : V) -> V {
              @host.invoke(same_value, [
                @web.get(@web.get(v_value, "lesson"), "reference"),
                @web.get(action, "reference"),
              ])
            }),
          ]),
        ) {
        return @host.invoke(respond, [])
      }
      if @host.same(@web.get(@web.get(state, "entries"), "length"), v(4)) {
        abort(
          "Compare at most four reviewed approaches at once. Remove one first.",
        )
      }
      @host.invoke(change, [
        obj([
          ("query", @web.get(context, "query")),
          (
            "entries",
            @host.sequence(
              @host.spread([
                v(
                  @web.call(@web.global("Array"), "from", [
                    @web.get(state, "entries"),
                  ]),
                ),
                @host.sequence([obj([("lesson", candidate), ("output", v(""))])]),
              ]).cast(),
            ),
          ),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [])
    }
    if !truthy(current) {
      abort(
        "This comparison is stale. Find lessons for the current task, then clear and rebuild the shortlist if its versions changed.",
      )
    }
    if @host.same(@web.get(action, "kind"), v("edit")) {
      if truthy(
          @host.fallback(
            v(
              !@host.same(
                v(@host.type_name(@web.get(action, "value"))),
                v("string"),
              ),
            ),
            () => {
              v(
                number(@web.get(@web.get(action, "value"), "length")) >
                number(
                  if @host.same(@web.get(action, "field"), v("checks")) {
                    v(10260)
                  } else {
                    v(16384)
                  },
                ),
              )
            },
          ),
        ) {
        abort("Comparison text exceeds its limit; nothing was truncated.")
      }
      if truthy(
          @host.fallback(v(@host.same(@web.get(action, "field"), v("input"))), () => {
            v(@host.same(@web.get(action, "field"), v("checks")))
          }),
        ) {
        @host.invoke(change, [
          obj([(string(@web.get(action, "field")), @web.get(action, "value"))]),
        ])
        |> ignore
      } else if @host.same(@web.get(action, "field"), v("output")) {
        if !truthy(
            @web.call(@web.get(state, "entries"), "some", [
              v(fn(v_value : V) -> V {
                @host.invoke(same_value, [
                  @web.get(@web.get(v_value, "lesson"), "reference"),
                  @web.get(action, "reference"),
                ])
              }),
            ]),
          ) {
          abort("That lesson is no longer in this comparison.")
        }
        @host.invoke(change, [
          obj([
            (
              "entries",
              @web.call(@web.get(state, "entries"), "map", [
                v(fn(v_value : V) -> V {
                  if truthy(
                      @host.invoke(same_value, [
                        @web.get(@web.get(v_value, "lesson"), "reference"),
                        @web.get(action, "reference"),
                      ]),
                    ) {
                    @host.merge([
                      obj([]),
                      v_value,
                      obj([("output", @web.get(action, "value"))]),
                    ])
                  } else {
                    v_value
                  }
                }),
              ]),
            ),
          ]),
        ])
        |> ignore
      } else {
        abort("Unknown comparison field.")
      }
      return @host.invoke(respond, [])
    }
    if @host.same(@web.get(action, "kind"), v("compare")) {
      if truthy(
          @host.fallback(
            v(number(@web.get(@web.get(state, "entries"), "length")) < 2.0),
            () => {
              v(number(@web.get(@web.get(state, "entries"), "length")) > 4.0)
            },
          ),
        ) {
        abort("Shortlist two to four reviewed lessons before comparing.")
      }
      if truthy(
          @host.fallback(
            @host.fallback(
              v(!truthy(@host.invoke(string_value, [@web.get(state, "input")]))),
              () => {
                v(
                  number(@web.get(@web.get(state, "input"), "length")) > 16384.0,
                )
              },
            ),
            () => {
              @web.call(@web.get(state, "entries"), "some", [
                v(fn(v_value : V) -> V {
                  @host.fallback(
                    v(
                      !truthy(
                        @host.invoke(string_value, [@web.get(v_value, "output")]),
                      ),
                    ),
                    () => {
                      v(
                        number(@web.get(@web.get(v_value, "output"), "length")) >
                        16384.0,
                      )
                    },
                  )
                }),
              ])
            },
          ),
        ) {
        abort(
          "Supply one fixed task/example and an output for every shortlisted lesson, at most 16384 characters each.",
        )
      }
      let checks : V = @web.call(
        @web.call(
          @web.call(@web.get(state, "checks"), "split", [v("\n")]),
          "map",
          [v(fn(v_value : V) -> V { @web.call(v_value, "trim", []) })],
        ),
        "filter",
        [@web.global("Boolean")],
      )
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(v(number(@web.get(checks, "length")) < 1.0), () => {
                v(number(@web.get(checks, "length")) > 20.0)
              }),
              () => {
                @web.call(checks, "some", [
                  v(fn(v_value : V) -> V {
                    v(number(@web.get(v_value, "length")) > 512.0)
                  }),
                ])
              },
            ),
            () => {
              v(
                !@host.same(
                  @web.get(@web.create("Set", [checks]), "size"),
                  @web.get(checks, "length"),
                ),
              )
            },
          ),
        ) {
        abort(
          "Use 1–20 distinct nonblank literal checks, at most 512 characters each.",
        )
      }
      let rows : V = @web.call(checks, "map", [
        v(fn(text : V) -> V {
          obj([
            ("text", text),
            (
              "passed",
              @web.call(@web.get(state, "entries"), "map", [
                v(fn(v_value : V) -> V {
                  @web.call(@web.get(v_value, "output"), "includes", [text])
                }),
              ]),
            ),
          ])
        }),
      ])
      let scores : V = @web.call(@web.get(state, "entries"), "map", [
        v(fn(entry : V, i : V) -> V {
          obj([
            ("reference", @web.get(@web.get(entry, "lesson"), "reference")),
            (
              "passed",
              @web.get(
                @web.call(rows, "filter", [
                  v(fn(row : V) -> V {
                    @host.lookup(@web.get(row, "passed"), i)
                  }),
                ]),
                "length",
              ),
            ),
            ("total", @web.get(checks, "length")),
          ])
        }),
      ])
      let all_pass : V = @web.get(
        @web.call(scores, "filter", [
          v(fn(v_value : V) -> V {
            v(
              @host.same(
                @web.get(v_value, "passed"),
                @web.get(v_value, "total"),
              ),
            )
          }),
        ]),
        "length",
      )
      state = @host.merge([
        obj([]),
        state,
        obj([
          ("revision", @host.combine(@web.get(state, "revision"), v(1))),
          (
            "preview",
            obj([
              ("binding", @host.invoke(fingerprint, [])),
              ("rows", rows),
              ("scores", scores),
              ("all_pass_count", all_pass),
              ("evaluation_kind", v("operator_supplied_comparative_reuse")),
              ("model_executed", v(false)),
              ("activation_authorized", v(false)),
            ]),
          ),
        ]),
      ])
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", state),
          ("available", available),
          ("current", v(true)),
          ("preview_current", v(true)),
        ]),
      ])
    }
    if @host.same(@web.get(action, "kind"), v("use")) {
      if !truthy(preview_current) {
        abort("Compare these exact outputs and checks again before choosing.")
      }
      let score : V = @web.call(
        @web.get(@web.get(state, "preview"), "scores"),
        "find",
        [
          v(fn(v_value : V) -> V {
            @host.invoke(same_value, [
              @web.get(v_value, "reference"),
              @web.get(action, "reference"),
            ])
          }),
        ],
      )
      let selected : V = @web.call(@web.get(state, "entries"), "find", [
        v(fn(v_value : V) -> V {
          @host.invoke(same_value, [
            @web.get(@web.get(v_value, "lesson"), "reference"),
            @web.get(action, "reference"),
          ])
        }),
      ])
      let checks : V = @web.call(
        @web.call(
          @web.call(@web.get(state, "checks"), "split", [v("\n")]),
          "map",
          [v(fn(v_value : V) -> V { @web.call(v_value, "trim", []) })],
        ),
        "filter",
        [@web.global("Boolean")],
      )
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(v(!truthy(score)), () => {
                  v(
                    !@host.same(
                      @web.get(score, "passed"),
                      @web.get(score, "total"),
                    ),
                  )
                }),
                () => v(!truthy(selected)),
              ),
              () => v(!truthy(@web.get(checks, "length"))),
            ),
            () => {
              v(
                !truthy(
                  @web.call(checks, "every", [
                    v(fn(text : V) -> V {
                      @web.call(@web.get(selected, "output"), "includes", [text])
                    }),
                  ]),
                ),
              )
            },
          ),
        ) {
        abort(
          "This supplied output does not pass every check. Revise it and compare again, or leave the comparison to reconsider the task.",
        )
      }
      return @host.invoke(respond, [
        obj([("selection", @web.get(action, "reference"))]),
      ])
    }
    abort("Unknown comparison action.")
  }) catch {
    problem => {
      let error = problem_info(problem)
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", state),
          ("available", @host.sequence([])),
          ("current", v(false)),
          ("preview_current", v(false)),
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
