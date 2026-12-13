///|
pub fn lesson_correction_draft_storage_json(text : V, environment : V) -> V {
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
  let object : V = v(fn(v_value : V) -> V {
    @host.then_value(
      @host.then_value(v(!(!truthy(v_value))), () => {
        v(@host.same(v(@host.type_name(v_value)), v("object")))
      }),
      () => v(!truthy(@web.call(@web.global("Array"), "isArray", [v_value]))),
    )
  })
  let fields : V = @host.sequence([
    v("title"),
    v("version"),
    v("guidance"),
    v("reason"),
    v("applicability"),
    v("invalidation"),
  ])
  let texts : V = @host.sequence([
    v("name"),
    v("input"),
    v("original"),
    v("revised"),
    v("required"),
    v("forbidden"),
  ])
  let limit : V = v(524288)
  let check_text : V = v(fn(v_value : V, n : V) -> V {
    @host.then_value(v(@host.same(v(@host.type_name(v_value)), v("string"))), () => {
      v(number(@web.get(v_value, "length")) <= number(n))
    })
  })
  let exact : V = v(fn(v_value : V, keys : V) -> V {
    @host.then_value(
      @host.then_value(@host.invoke(object, [v_value]), () => {
        @web.call(
          @web.call(@web.global("Object"), "keys", [v_value]),
          "every",
          [v(fn(k : V) -> V { @web.call(keys, "includes", [k]) })],
        )
      }),
      () => {
        @web.call(keys, "every", [
          v(fn(k : V) -> V {
            @web.call(@web.global("Object"), "hasOwn", [v_value, k])
          }),
        ])
      },
    )
  })
  let source : V = v(fn(context : V) -> V {
    let group_32124 : V = @web.get(context, "binding")
    let original : V = @web.opt(group_32124, "original")
    let record : V = @web.opt(group_32124, "record")
    let current : V = @web.opt(group_32124, "current")
    let head : V = @web.opt(group_32124, "head")
    let accepted_reviews : V = @web.opt(group_32124, "accepted_reviews")
    let reviews : V = @web.opt(group_32124, "reviews")
    return @host.invoke(canonical, [
      obj([
        ("original", original),
        ("record", record),
        ("current", current),
        ("head", head),
        ("accepted_reviews", accepted_reviews),
        ("reviews", reviews),
      ]),
    ])
  })
  let validate : V = v(fn(d : V) -> V {
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      v(
                        !truthy(
                          @host.invoke(exact, [
                            d,
                            @host.sequence([
                              v("schema"),
                              v("workspace"),
                              v("lesson_id"),
                              v("source"),
                              v("fields"),
                              v("rehearsal"),
                            ]),
                          ]),
                        ),
                      ),
                      () => {
                        v(
                          !@host.same(
                            @web.get(d, "schema"),
                            v("moonbook.correction-draft.v1"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          @host.invoke(check_text, [
                            @web.get(d, "workspace"),
                            v(8192),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(!truthy(@web.call(@web.get(d, "workspace"), "trim", [])))
                  },
                ),
                () => {
                  v(
                    !truthy(
                      @host.invoke(check_text, [
                        @web.get(d, "lesson_id"),
                        v(1024),
                      ]),
                    ),
                  )
                },
              ),
              () => v(!truthy(@web.call(@web.get(d, "lesson_id"), "trim", []))),
            ),
            () => {
              v(
                !truthy(
                  @host.invoke(check_text, [@web.get(d, "source"), v(262144)]),
                ),
              )
            },
          ),
          () => v(!truthy(@web.get(@web.get(d, "source"), "length"))),
        ),
      ) {
      abort("Saved correction has an unsupported format. It was not restored.")
    }
    if truthy(
        @host.fallback(
          v(!truthy(@host.invoke(exact, [@web.get(d, "fields"), fields]))),
          () => {
            @web.call(fields, "some", [
              v(fn(k : V) -> V {
                v(
                  !truthy(
                    @host.invoke(check_text, [
                      @host.lookup(@web.get(d, "fields"), k),
                      if @host.same(k, v("reason")) {
                        v(262144)
                      } else {
                        v(8192)
                      },
                    ]),
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      abort(
        "Saved revision fields are malformed or oversized. Nothing was truncated.",
      )
    }
    let r : V = @web.get(d, "rehearsal")
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    v(
                      !truthy(
                        @host.invoke(exact, [
                          r,
                          @host.sequence([
                            v("guidance"),
                            v("rationale"),
                            v("cases"),
                            v("intake"),
                          ]),
                        ]),
                      ),
                    ),
                    () => {
                      v(
                        !truthy(
                          @host.invoke(check_text, [
                            @web.get(r, "guidance"),
                            v(8192),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        @host.invoke(check_text, [
                          @web.get(r, "rationale"),
                          v(8192),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !truthy(
                      @host.invoke(check_text, [
                        @web.get(r, "intake"),
                        v(131072),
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
            () => v(number(@web.get(@web.get(r, "cases"), "length")) < 2.0),
          ),
          () => v(number(@web.get(@web.get(r, "cases"), "length")) > 6.0),
        ),
      ) {
      abort("Saved rehearsal is malformed or oversized. Nothing was truncated.")
    }
    for c in @host.entries(@web.get(r, "cases")) {
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(v(!truthy(@host.invoke(object, [c]))), () => {
                @web.call(
                  @web.call(@web.global("Object"), "keys", [c]),
                  "some",
                  [
                    v(fn(k : V) -> V {
                      v(
                        !truthy(
                          @web.call(
                            @host.sequence(
                              @host.spread([
                                @host.sequence([v("kind")]),
                                v(
                                  @web.call(@web.global("Array"), "from", [
                                    texts,
                                  ]),
                                ),
                                @host.sequence([v("retained_from")]),
                                @host.sequence([v("practice_from")]),
                              ]).cast(),
                            ),
                            "includes",
                            [k],
                          ),
                        ),
                      )
                    }),
                  ],
                )
              }),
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
              @web.call(texts, "some", [
                v(fn(k : V) -> V {
                  v(
                    !truthy(
                      @host.invoke(check_text, [
                        @host.lookup(c, k),
                        if @host.same(k, v("name")) {
                          v(256)
                        } else if truthy(
                            @web.call(
                              @host.sequence([v("required"), v("forbidden")]),
                              "includes",
                              [k],
                            ),
                          ) {
                          v(5140)
                        } else {
                          v(8192)
                        },
                      ]),
                    ),
                  )
                }),
              ])
            },
          ),
        ) {
        abort("Saved case is malformed or oversized. Nothing was truncated.")
      }
      if truthy(
          @host.then_value(
            @web.call(@web.global("Object"), "hasOwn", [c, v("retained_from")]),
            () => {
              @host.fallback(
                v(!truthy(@host.invoke(object, [@web.get(c, "retained_from")]))),
                () => {
                  v(
                    number(
                      @web.get(
                        @host.invoke(canonical, [@web.get(c, "retained_from")]),
                        "length",
                      ),
                    ) >
                    32768.0,
                  )
                },
              )
            },
          ),
        ) {
        abort("Saved retained-example reference is malformed.")
      }
      if truthy(
          @web.call(@web.global("Object"), "hasOwn", [c, v("practice_from")]),
        ) {
        let p : V = @web.get(c, "practice_from")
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
                              v(!truthy(@host.invoke(object, [p]))),
                              () => {
                                v(
                                  !@host.same(
                                    @web.get(p, "schema"),
                                    v("moonbook.practice-correction-source.v1"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !@host.same(
                                  @web.get(p, "operator_reported"),
                                  v(true),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !@host.same(
                                @web.get(p, "model_executed"),
                                v(false),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !@host.same(
                              @web.get(p, "exercise"),
                              @web.get(c, "input"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !@host.same(
                            @web.get(p, "first_response"),
                            @web.get(c, "original"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(!truthy(@host.invoke(object, [@web.get(p, "lesson")])))
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        @host.invoke(check_text, [
                          @web.get(p, "learner"),
                          v(256),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @web.call(
                    @host.sequence([
                      v("objective"),
                      v("exercise"),
                      v("first_response"),
                      v("after_feedback_response"),
                      v("feedback"),
                      v("next_practice"),
                    ]),
                    "some",
                    [
                      v(fn(k : V) -> V {
                        v(
                          !truthy(
                            @host.invoke(check_text, [
                              @host.lookup(p, k),
                              v(16384),
                            ]),
                          ),
                        )
                      }),
                    ],
                  )
                },
              ),
              () => {
                v(
                  number(@web.get(@host.invoke(canonical, [p]), "length")) >
                  number(limit),
                )
              },
            ),
          ) {
          abort(
            "Saved practice source is malformed or no longer matches its exact input and first response.",
          )
        }
      }
    }
    if number(@web.get(@host.invoke(canonical, [d]), "length")) > number(limit) {
      abort(
        "Correction exceeds the 524288-character browser draft limit. Nothing was truncated.",
      )
    }
    return d
  })
  let parse : V = v(fn(raw : V) -> V {
    if truthy(
        @host.fallback(v(!@host.same(v(@host.type_name(raw)), v("string"))), () => {
          v(number(@web.get(raw, "length")) > number(limit))
        }),
      ) {
      abort("Saved correction is oversized or unreadable.")
    }
    return @host.invoke(validate, [
      @web.call(@web.global("JSON"), "parse", [raw]),
    ])
  })
  return @web.checked(() => {
    let q : V = @web.call(@web.global("JSON"), "parse", [text])
    let group_34606 : V = q
    let operation : V = @web.opt(group_34606, "operation")
    let workspace : V = @web.opt(group_34606, "workspace")
    let lesson_id : V = @web.opt(group_34606, "lesson_id")
    let context : V = @web.opt(group_34606, "context")
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              v(!truthy(@host.invoke(check_text, [workspace, v(8192)]))),
              () => v(!truthy(@web.call(workspace, "trim", []))),
            ),
            () => v(!truthy(@host.invoke(check_text, [lesson_id, v(1024)]))),
          ),
          () => v(!truthy(@web.call(lesson_id, "trim", []))),
        ),
      ) {
      abort(
        "Open a saved Book workspace and exact lesson before using browser drafts.",
      )
    }
    let key : V = @host.combine(
      v("moonbook.correction-draft.v1:"),
      @host.invoke(@web.global("encodeURIComponent"), [
        @host.invoke(canonical, [
          obj([("workspace", workspace), ("lesson_id", lesson_id)]),
        ]),
      ]),
    )
    let storage : V = @web.get(environment, "localStorage")
    if !truthy(storage) {
      abort(
        "Browser storage is unavailable. Keep this tab open; nothing was saved.",
      )
    }
    let raw : V = @web.call(storage, "getItem", [key])
    let inspect : V = v(fn() -> V {
      if @host.same(raw, @values.absent) {
        return obj([
          ("raw", @values.absent),
          ("draft", @values.absent),
          ("problem", v("")),
          (
            "notice",
            v(
              "No correction is saved for this Book and lesson on this browser.",
            ),
          ),
        ])
      }
      return @web.checked(() => {
        let draft : V = @host.invoke(parse, [raw])
        if truthy(
            @host.fallback(
              v(!@host.same(@web.get(draft, "workspace"), workspace)),
              () => v(!@host.same(@web.get(draft, "lesson_id"), lesson_id)),
            ),
          ) {
          abort("Saved correction belongs to another Book or lesson.")
        }
        return obj([
          ("raw", raw),
          ("draft", draft),
          ("problem", v("")),
          (
            "notice",
            v(
              "Saved correction found. Resume only into a fresh revision of the same current lesson, or replace it explicitly.",
            ),
          ),
        ])
      }) catch {
        problem => {
          let error = problem_info(problem)
          return obj([
            ("raw", raw),
            ("draft", @values.absent),
            (
              "problem",
              @host.invoke(@web.global("String"), [
                @host.fallback(@web.get(error, "message"), () => error),
              ]),
            ),
            (
              "notice",
              v(
                "The saved correction cannot be resumed. Your open work and saved bytes are kept.",
              ),
            ),
          ])
        }
      }
    })
    if @host.same(operation, v("read")) {
      return @web.call(@web.global("JSON"), "stringify", [
        obj([("recovery", @host.invoke(inspect, []))]),
      ])
    }
    let expected : V = @host.coalesce(
      @web.opt(@web.get(q, "recovery"), "raw"),
      () => @values.absent,
    )
    if !@host.same(raw, expected) {
      abort(
        "The saved correction changed or has not been checked. Check saved correction again before replacing, resuming or removing it. Your open work is kept.",
      )
    }
    if @host.same(operation, v("forget")) {
      if @host.same(raw, @values.absent) {
        abort("There is no checked saved correction to remove.")
      }
      @web.invoke(storage, "removeItem", [key])
      if !@host.same(@web.call(storage, "getItem", [key]), @values.absent) {
        abort(
          "Browser storage did not confirm removal. Check saved correction again.",
        )
      }
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          (
            "recovery",
            obj([
              ("raw", @values.absent),
              ("draft", @values.absent),
              ("problem", v("")),
              (
                "notice",
                v(
                  "Saved browser copy removed. Your open correction and accepted guidance are unchanged.",
                ),
              ),
            ]),
          ),
        ]),
      ])
    }
    if truthy(
        @host.fallback(v(!truthy(context)), () => {
          v(!@host.same(@web.get(context, "eligible"), v(true)))
        }),
      ) {
      abort(
        "Refresh history and revise the exact current, named-human accepted lesson first.",
      )
    }
    if @host.same(operation, v("save")) {
      if truthy(
          @host.fallback(v(!truthy(@web.get(q, "current"))), () => {
            v(!truthy(@web.get(q, "rehearsal")))
          }),
        ) {
        abort(
          "Start a current contrasting-case rehearsal before saving a browser correction draft.",
        )
      }
      let r : V = @web.get(q, "rehearsal")
      let draft : V = @host.invoke(validate, [
        obj([
          ("schema", v("moonbook.correction-draft.v1")),
          ("workspace", workspace),
          ("lesson_id", lesson_id),
          ("source", @host.invoke(source, [context])),
          (
            "fields",
            @web.call(@web.global("Object"), "fromEntries", [
              @web.call(fields, "map", [
                v(fn(k : V) -> V {
                  @host.sequence([k, @host.lookup(@web.get(q, "fields"), k)])
                }),
              ]),
            ]),
          ),
          (
            "rehearsal",
            obj([
              ("guidance", @web.get(r, "guidance")),
              ("rationale", @web.get(r, "rationale")),
              (
                "cases",
                @web.call(@web.get(r, "cases"), "map", [
                  v(fn(c : V) -> V {
                    @host.merge([
                      obj([("kind", @web.get(c, "kind"))]),
                      @web.call(@web.global("Object"), "fromEntries", [
                        @web.call(texts, "map", [
                          v(fn(k : V) -> V {
                            @host.sequence([k, @host.lookup(c, k)])
                          }),
                        ]),
                      ]),
                      obj([]),
                      if truthy(@web.get(c, "retained_from")) {
                        obj([("retained_from", @web.get(c, "retained_from"))])
                      } else {
                        obj([])
                      },
                      obj([]),
                      if truthy(@web.get(c, "practice_from")) {
                        obj([("practice_from", @web.get(c, "practice_from"))])
                      } else {
                        obj([])
                      },
                      obj([]),
                    ])
                  }),
                ]),
              ),
              (
                "intake",
                @host.coalesce(@web.opt(@web.get(r, "intake"), "text"), () => {
                  v("")
                }),
              ),
            ]),
          ),
        ]),
      ])
      let saved : V = @host.invoke(canonical, [draft])
      @web.invoke(storage, "setItem", [key, saved])
      if !@host.same(@web.call(storage, "getItem", [key]), saved) {
        abort(
          "Browser storage did not confirm this save. Keep this tab open and check the saved copy.",
        )
      }
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          (
            "recovery",
            obj([
              ("raw", saved),
              ("draft", draft),
              ("problem", v("")),
              (
                "notice",
                v(
                  "Correction draft saved on this browser. Resume from this lesson history after reload; compare and stage again before named-human review.",
                ),
              ),
            ]),
          ),
        ]),
      ])
    }
    if @host.same(operation, v("resume")) {
      if truthy(
          @host.fallback(v(!truthy(@web.get(q, "pristine"))), () => {
            v(!@host.same(@web.get(q, "rehearsal"), @values.absent))
          }),
        ) {
        abort(
          "Close your open change draft and start a fresh revision before resuming. Your current edits were not replaced.",
        )
      }
      if @host.same(raw, @values.absent) {
        abort("There is no saved correction to resume.")
      }
      let d : V = @host.invoke(parse, [raw])
      if truthy(
          @host.fallback(
            @host.fallback(
              v(!@host.same(@web.get(d, "workspace"), workspace)),
              () => v(!@host.same(@web.get(d, "lesson_id"), lesson_id)),
            ),
            () => {
              v(
                !@host.same(
                  @web.get(d, "source"),
                  @host.invoke(source, [context]),
                ),
              )
            },
          ),
        ) {
        abort(
          "The lesson, current version, history or reviews changed. Saved correction is kept, but cannot be resumed against different accepted guidance.",
        )
      }
      let retained : V = @host.coalesce(
        @web.opt(@web.get(q, "retained"), "items"),
        () => @host.sequence([]),
      )
      for c in @host.entries(@web.get(@web.get(d, "rehearsal"), "cases")) {
        if truthy(@web.get(c, "retained_from")) {
          let original : V = @web.call(retained, "find", [
            v(fn(v_value : V) -> V {
              @host.invoke(same_value, [
                @web.get(v_value, "retained_from"),
                @web.get(c, "retained_from"),
              ])
            }),
          ])
          if truthy(
              @host.fallback(
                @host.fallback(v(!truthy(original)), () => {
                  v(!@host.same(@web.get(c, "kind"), v("useful")))
                }),
                () => {
                  v(
                    !truthy(
                      @web.call(
                        @host.sequence([
                          v("name"),
                          v("input"),
                          v("original"),
                          v("required"),
                          v("forbidden"),
                        ]),
                        "every",
                        [
                          v(fn(k : V) -> V {
                            v(
                              @host.same(
                                @host.lookup(original, k),
                                @host.lookup(c, k),
                              ),
                            )
                          }),
                        ],
                      ),
                    ),
                  )
                },
              ),
            ) {
            abort(
              "A saved retained example no longer matches current lesson evidence. Nothing was restored.",
            )
          }
        }
      }
      for c in @host.entries(@web.get(@web.get(d, "rehearsal"), "cases")) {
        if truthy(
            @host.then_value(@web.get(c, "practice_from"), () => {
              @host.fallback(
                v(
                  !truthy(
                    @host.invoke(same_value, [
                      @web.get(
                        @web.get(@web.get(c, "practice_from"), "lesson"),
                        "reference",
                      ),
                      @web.get(@web.get(context, "binding"), "original"),
                    ]),
                  ),
                ),
                () => {
                  v(
                    !@host.same(
                      @web.get(
                        @web.get(@web.get(c, "practice_from"), "lesson"),
                        "guidance",
                      ),
                      @web.get(context, "original_guidance"),
                    ),
                  )
                },
              )
            }),
          ) {
          abort(
            "Saved practice belongs to different original guidance. Nothing was restored.",
          )
        }
      }
      let binding : V = @host.merge([
        obj([]),
        @web.get(context, "binding"),
        obj([
          (
            "fields",
            @web.call(@web.global("Object"), "fromEntries", [
              @web.call(
                @host.sequence([
                  v("guidance"),
                  v("reason"),
                  v("applicability"),
                  v("invalidation"),
                ]),
                "map",
                [
                  v(fn(k : V) -> V {
                    @host.sequence([k, @host.lookup(@web.get(d, "fields"), k)])
                  }),
                ],
              ),
            ]),
          ),
        ]),
      ])
      let rehearsal : V = obj([
        ("revision", v(0)),
        ("binding", binding),
        ("guidance", @web.get(@web.get(d, "rehearsal"), "guidance")),
        ("rationale", @web.get(@web.get(d, "rehearsal"), "rationale")),
        (
          "cases",
          @web.call(@web.get(@web.get(d, "rehearsal"), "cases"), "map", [
            v(fn(c : V, i : V) -> V {
              @host.merge([
                obj([("id", @host.combine(v("case-"), @host.combine(i, v(1))))]),
                c,
                obj([]),
              ])
            }),
          ]),
        ),
        (
          "next_id",
          @host.combine(
            @web.get(@web.get(@web.get(d, "rehearsal"), "cases"), "length"),
            v(1),
          ),
        ),
        ("preview", @values.absent),
        ("staged", v(false)),
        (
          "intake",
          obj([
            ("text", @web.get(@web.get(d, "rehearsal"), "intake")),
            ("preview", @values.absent),
            ("input_error", v("")),
          ]),
        ),
      ])
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("fields", @web.get(d, "fields")),
          ("rehearsal", rehearsal),
          (
            "recovery",
            obj([
              ("raw", raw),
              ("draft", d),
              ("problem", v("")),
              (
                "notice",
                v(
                  "Correction resumed as editable text. Compare the supplied cases and stage again before saving for named-human review. The saved browser copy remains available.",
                ),
              ),
            ]),
          ),
        ]),
      ])
    }
    abort("Unsupported correction draft operation.")
  }) catch {
    problem => {
      let error = problem_info(problem)
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          (
            "error",
            @host.combine(
              v("Browser correction: "),
              @host.invoke(@web.global("String"), [
                @host.fallback(@web.get(error, "message"), () => error),
              ]),
            ),
          ),
        ]),
      ])
    }
  }
}
