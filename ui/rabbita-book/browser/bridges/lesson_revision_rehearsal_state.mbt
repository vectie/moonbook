///|
pub fn lesson_revision_rehearsal_transition_json(text : V) -> V {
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
  let blank : V = v(fn(id : V, kind : V) -> V {
    obj([
      ("id", id),
      ("kind", kind),
      ("name", v("")),
      ("input", v("")),
      ("original", v("")),
      ("revised", v("")),
      ("required", v("")),
      ("forbidden", v("")),
    ])
  })
  let csv_header : V = @host.sequence([
    v("kind"),
    v("name"),
    v("input"),
    v("original"),
    v("revised"),
    v("required"),
    v("forbidden"),
  ])
  let csv_limit : V = v(131072)
  let csv_input_error : V = v(fn(text : V) -> V {
    if !@host.same(v(@host.type_name(text)), v("string")) {
      return v("CSV input must be text.")
    }
    if number(@web.get(text, "length")) > number(csv_limit) {
      return v("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.")
    }
    let mut bytes : V = v(0)
    let mut i = v(0)
    while number(i) < number(@web.get(text, "length")) {
      defer {
        i = v(number(i) + 1.0)
      }
      let c : V = @web.call(text, "charCodeAt", [i])
      if truthy(
          @host.then_value(v(number(c) >= 55296.0), () => {
            v(number(c) <= 56319.0)
          }),
        ) {
        let low : V = @web.call(text, "charCodeAt", [
          {
            i = @host.combine(i, v(1))
            i
          },
        ])
        if !truthy(
            @host.then_value(v(number(low) >= 56320.0), () => {
              v(number(low) <= 57343.0)
            }),
          ) {
          return v("CSV contains an unpaired Unicode surrogate.")
        }
        bytes = @host.combine(bytes, v(4))
      } else if truthy(
          @host.then_value(v(number(c) >= 56320.0), () => {
            v(number(c) <= 57343.0)
          }),
        ) {
        return v("CSV contains an unpaired Unicode surrogate.")
      } else {
        bytes = @host.combine(
          bytes,
          if number(c) < 128.0 {
            v(1)
          } else if number(c) < 2048.0 {
            v(2)
          } else {
            v(3)
          },
        )
      }
      if number(bytes) > number(csv_limit) {
        return v("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.")
      }
    }
    return v("")
  })
  let parse_csv : V = v(fn(text : V) -> V {
    let result : V = obj([
      ("rows", @host.sequence([])),
      ("errors", @host.sequence([])),
      ("complete", v(false)),
    ])
    try
      @web.checked(() => {
        let bad : V = @host.invoke(csv_input_error, [text])
        if truthy(bad) {
          abort(string(bad))
        }
        let text = if @host.same(
            @web.call(text, "charCodeAt", [v(0)]),
            v(65279),
          ) {
          @web.call(text, "slice", [v(1)])
        } else {
          text
        }
        if !truthy(@web.get(text, "length")) {
          abort("Paste the exact header and 1–6 case records.")
        }
        let records : V = @host.sequence([])
        let mut row : V = @host.sequence([])
        let mut field : V = v("")
        let mut mode : V = v("start")
        let field_end : V = v(fn() -> V {
          @web.invoke(row, "push", [field])
          field = v("")
          mode = v("start")
          if number(@web.get(row, "length")) > 7.0 {
            abort(
              string(
                @host.combine(
                  @host.combine(
                    v("Record "),
                    @host.combine(@web.get(records, "length"), v(1)),
                  ),
                  v(" has more than 7 fields."),
                ),
              ),
            )
          }
          @web.undef()
        })
        let row_end : V = v(fn() -> V {
          @host.invoke(field_end, []) |> ignore
          @web.invoke(records, "push", [row])
          row = @host.sequence([])
          if number(@web.get(records, "length")) > 7.0 {
            abort("CSV exceeds 6 case records; the whole import is rejected.")
          }
          @web.undef()
        })
        let mut i = v(0)
        while number(i) < number(@web.get(text, "length")) {
          defer {
            i = v(number(i) + 1.0)
          }
          let c : V = @host.lookup(text, i)
          if truthy(
              @host.then_value(v(@host.same(c, v("\r"))), () => {
                v(
                  !@host.same(
                    @host.lookup(text, @host.combine(i, v(1))),
                    v("\n"),
                  ),
                )
              }),
            ) {
            abort(
              string(
                @host.combine(
                  @host.combine(
                    v("Bare CR at character "),
                    @host.combine(i, v(1)),
                  ),
                  v("; use LF or CRLF."),
                ),
              ),
            )
          }
          if truthy(
              @web.call(
                @web.create("RegExp", [
                  v("[\\u0000-\\u0008\\u000b\\u000c\\u000e-\\u001f\\u007f]"),
                  v(""),
                ]),
                "test",
                [c],
              ),
            ) {
            abort(
              string(
                @host.combine(
                  @host.combine(
                    v("Unsupported control character at character "),
                    @host.combine(i, v(1)),
                  ),
                  v("."),
                ),
              ),
            )
          }
          if @host.same(mode, v("quoted")) {
            if @host.same(c, v("\"")) {
              if @host.same(@host.lookup(text, @host.combine(i, v(1))), v("\"")) {
                field = @host.combine(field, v("\""))
                i = @host.combine(i, v(1))
              } else {
                mode = v("closed")
              }
            } else {
              field = @host.combine(field, c)
              if @host.same(c, v("\r")) {
                field = @host.combine(field, v("\n"))
                i = @host.combine(i, v(1))
              }
            }
          } else if @host.same(c, v(",")) {
            @host.invoke(field_end, []) |> ignore
          } else if truthy(
              @host.fallback(v(@host.same(c, v("\n"))), () => {
                v(@host.same(c, v("\r")))
              }),
            ) {
            @host.invoke(row_end, []) |> ignore
            if @host.same(c, v("\r")) {
              i = @host.combine(i, v(1))
            }
          } else if @host.same(mode, v("closed")) {
            abort(
              string(
                @host.combine(
                  @host.combine(
                    v("Unexpected text after a closing quote at character "),
                    @host.combine(i, v(1)),
                  ),
                  v("."),
                ),
              ),
            )
          } else if @host.same(c, v("\"")) {
            if !@host.same(mode, v("start")) {
              abort(
                string(
                  @host.combine(
                    @host.combine(
                      v("Quote inside an unquoted field at character "),
                      @host.combine(i, v(1)),
                    ),
                    v("."),
                  ),
                ),
              )
            }
            mode = v("quoted")
          } else {
            field = @host.combine(field, c)
            mode = v("plain")
          }
          if number(@web.get(field, "length")) > 8192.0 {
            abort(
              string(
                @host.combine(
                  @host.combine(
                    v("Record "),
                    @host.combine(@web.get(records, "length"), v(1)),
                  ),
                  v(" field exceeds 8192 characters; nothing was truncated."),
                ),
              ),
            )
          }
        }
        if @host.same(mode, v("quoted")) {
          abort("Unterminated quoted field; no cases were imported.")
        }
        if truthy(
            @host.fallback(
              @host.fallback(@web.get(row, "length"), () => {
                @web.get(field, "length")
              }),
              () => v(!@host.same(mode, v("start"))),
            ),
          ) {
          @host.invoke(row_end, []) |> ignore
        }
        if !truthy(
            @host.invoke(same_value, [@host.lookup(records, v(0)), csv_header]),
          ) {
          abort(
            string(
              @host.combine(
                v("Header must be exactly: "),
                @web.call(csv_header, "join", [v(",")]),
              ),
            ),
          )
        }
        if @host.same(@web.get(records, "length"), v(1)) {
          abort("CSV needs 1–6 case records after the header.")
        }
        result.set_with_string("complete", v(true))
        @web.call(@web.call(records, "slice", [v(1)]), "forEach", [
          v(fn(values : V, index : V) -> V {
            let record : V = @host.combine(index, v(2))
            let item : V = obj([("record", record), ("fields", values)])
            @web.invoke(@web.get(result, "rows"), "push", [item])
            let error : V = v(fn(field : V, message : V) -> V {
              @web.call(@web.get(result, "errors"), "push", [
                obj([("record", record), ("field", field), ("message", message)]),
              ])
            })
            if !@host.same(@web.get(values, "length"), v(7)) {
              @host.invoke(error, [
                v("record"),
                @host.combine(
                  @host.combine(
                    v("Expected exactly 7 fields, received "),
                    @web.get(values, "length"),
                  ),
                  v("."),
                ),
              ])
              |> ignore
              return @web.undef()
            }
            let c : V = @web.call(@web.global("Object"), "fromEntries", [
              @web.call(csv_header, "map", [
                v(fn(key : V, i : V) -> V {
                  @host.sequence([key, @host.lookup(values, i)])
                }),
              ]),
            ])
            item.set_with_string("value", c)
            if !truthy(
                @web.call(
                  @host.sequence([v("useful"), v("adverse")]),
                  "includes",
                  [@web.get(c, "kind")],
                ),
              ) {
              @host.invoke(error, [
                v("kind"),
                v("Use exactly useful or adverse."),
              ])
              |> ignore
            }
            for key in @host.entries(@web.call(csv_header, "slice", [v(1)])) {
              let limit : V = if @host.same(key, v("name")) {
                v(256)
              } else if truthy(
                  @web.call(
                    @host.sequence([v("required"), v("forbidden")]),
                    "includes",
                    [key],
                  ),
                ) {
                v(5140)
              } else {
                v(8192)
              }
              if number(@web.get(@host.lookup(c, key), "length")) >
                number(limit) {
                @host.invoke(error, [
                  key,
                  @host.combine(
                    @host.combine(v("Limit is "), limit),
                    v(" UTF-16 code units; nothing was truncated."),
                  ),
                ])
                |> ignore
              }
              if truthy(
                  @host.then_value(
                    @web.call(
                      @host.sequence([v("name"), v("input"), v("original")]),
                      "includes",
                      [key],
                    ),
                    () => v(!truthy(@host.invoke(str, [@host.lookup(c, key)]))),
                  ),
                ) {
                @host.invoke(error, [key, v("A nonblank value is required.")])
                |> ignore
              }
              if truthy(
                  @host.then_value(
                    @host.then_value(v(@host.same(key, v("revised"))), () => {
                      v(!@host.same(@host.lookup(c, key), v("")))
                    }),
                    () => v(!truthy(@host.invoke(str, [@host.lookup(c, key)]))),
                  ),
                ) {
                @host.invoke(error, [
                  key,
                  v(
                    "Use an empty field for a missing revised output, or supply nonblank text.",
                  ),
                ])
                |> ignore
              }
            }
            let fragments : V = v(fn(key : V) -> V {
              if @host.same(@host.lookup(c, key), v("")) {
                @host.sequence([])
              } else {
                @web.call(@host.lookup(c, key), "split", [
                  @web.create("RegExp", [v("\\r?\\n"), v("")]),
                ])
              }
            })
            let required : V = @host.invoke(fragments, [v("required")])
            let forbidden : V = @host.invoke(fragments, [v("forbidden")])
            let all : V = @host.sequence(
              @host.spread([
                v(@web.call(@web.global("Array"), "from", [required])),
                v(@web.call(@web.global("Array"), "from", [forbidden])),
              ]).cast(),
            )
            if truthy(
                @host.fallback(v(!truthy(@web.get(all, "length"))), () => {
                  v(number(@web.get(all, "length")) > 20.0)
                }),
              ) {
              @host.invoke(error, [
                v("checks"),
                v("Supply 1–20 literal fragments in total."),
              ])
              |> ignore
            }
            for
              key in @host.entries(
                @host.sequence([v("required"), v("forbidden")]),
              ) {
              let parts : V = @host.invoke(fragments, [key])
              if truthy(
                  @web.call(parts, "some", [
                    v(fn(v_value : V) -> V {
                      @host.fallback(
                        @host.fallback(
                          v(!truthy(@web.get(v_value, "length"))),
                          () => {
                            v(
                              !@host.same(
                                @web.call(v_value, "trim", []),
                                v_value,
                              ),
                            )
                          },
                        ),
                        () => v(number(@web.get(v_value, "length")) > 256.0),
                      )
                    }),
                  ]),
                ) {
                @host.invoke(error, [
                  key,
                  v(
                    "Each fragment must be nonblank, at most 256 characters, with no surrounding whitespace or empty lines.",
                  ),
                ])
                |> ignore
              }
              if !@host.same(
                  @web.get(@web.create("Set", [parts]), "size"),
                  @web.get(parts, "length"),
                ) {
                @host.invoke(error, [
                  key,
                  v("Duplicate fragments are ambiguous."),
                ])
                |> ignore
              }
            }
            if truthy(
                @web.call(required, "some", [
                  v(fn(r : V) -> V {
                    @web.call(forbidden, "some", [
                      v(fn(f : V) -> V { @web.call(r, "includes", [f]) }),
                    ])
                  }),
                ]),
              ) {
              @host.invoke(error, [
                v("checks"),
                v("A required fragment contains a forbidden fragment."),
              ])
              |> ignore
            }
            @web.undef()
          }),
        ])
        |> ignore
        @web.undef()
      })
      |> ignore
    catch {
      problem => {
        let error = problem_info(problem)
        @web.invoke(@web.get(result, "errors"), "push", [
          obj([
            ("record", @values.absent),
            ("field", v("CSV")),
            (
              "message",
              @host.invoke(@web.global("String"), [
                @host.fallback(@web.get(error, "message"), () => error),
              ]),
            ),
          ]),
        ])
      }
    }
    return result
  })
  let mut state : V = @values.absent
  return @web.checked(() => {
    let request : V = @web.call(@web.global("JSON"), "parse", [text])
    let action : V = @host.fallback(@web.get(request, "action"), () => {
      obj([("kind", v("inspect"))])
    })
    let context : V = @web.get(request, "context")
    state = @host.coalesce(@web.get(request, "state"), () => @values.absent)
    let request_id : V = @host.coalesce(@web.get(request, "request_id"), () => {
      v(0)
    })
    if truthy(
        @host.then_value(
          @web.call(@web.get(action, "kind"), "startsWith", [v("csv_")]),
          () => v(!@host.same(@web.get(action, "expected_request"), request_id)),
        ),
      ) {
      abort(
        "A request started after this CSV control was rendered. Preview again with the current controls.",
      )
    }
    let revision : V = if @host.same(state, @values.absent) {
      @values.absent
    } else {
      @web.get(state, "revision")
    }
    if truthy(
        @host.then_value(
          v(!@host.same(@web.get(action, "kind"), v("inspect"))),
          () => {
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(@web.get(request, "pending"), () => {
                      v(!truthy(context))
                    }),
                    () => {
                      v(
                        !@host.same(
                          @web.get(action, "expected_change"),
                          @web.get(@web.get(context, "binding"), "change_id"),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        @host.invoke(str, [
                          @web.get(
                            @web.get(context, "binding"),
                            "rehearsal_epoch",
                          ),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !@host.same(
                      @web.get(action, "expected_epoch"),
                      @web.get(@web.get(context, "binding"), "rehearsal_epoch"),
                    ),
                  )
                },
              ),
              () => {
                v(!@host.same(@web.get(action, "expected_revision"), revision))
              },
            )
          },
        ),
      ) {
      abort(
        "The draft or request changed. Use the current rehearsal controls after the pending request finishes.",
      )
    }
    if @host.same(@web.get(action, "kind"), v("discard")) {
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", @values.absent),
          ("current", v(false)),
          ("preview_current", v(false)),
        ]),
      ])
    }
    let eligible : V = @host.then_value(v(!(!truthy(context))), () => {
      v(@host.same(@web.get(context, "eligible"), v(true)))
    })
    let retained : V = @host.fallback(@web.get(request, "retained_cases"), () => {
      obj([
        ("items", @host.sequence([])),
        ("unavailable", @host.sequence([])),
        ("notice", v("")),
      ])
    })
    let remembered : V = v(fn(id : V) -> V {
      @web.call(@web.get(retained, "items"), "find", [
        v(fn(c : V) -> V { v(@host.same(@web.get(c, "id"), id)) }),
      ])
    })
    if truthy(
        @host.then_value(v(@host.same(@web.get(action, "kind"), v("reuse"))), () => {
          v(!truthy(@host.invoke(remembered, [@web.get(action, "case_id")])))
        }),
      ) {
      abort("That retained example is unavailable in the exact current lesson.")
    }
    if truthy(
        @host.then_value(v(@host.same(state, @values.absent)), () => {
          @web.call(@host.sequence([v("begin"), v("reuse")]), "includes", [
            @web.get(action, "kind"),
          ])
        }),
      ) {
      if !truthy(eligible) {
        abort(
          "Rehearse only a revision of the exact currently accepted lesson. Refresh history or start a new current-version revision.",
        )
      }
      state = obj([
        ("revision", v(0)),
        ("binding", @web.get(context, "binding")),
        (
          "guidance",
          @web.get(@web.get(@web.get(context, "binding"), "fields"), "guidance"),
        ),
        (
          "rationale",
          @web.get(@web.get(@web.get(context, "binding"), "fields"), "reason"),
        ),
        (
          "cases",
          @host.sequence([
            @host.invoke(blank, [v("case-1"), v("useful")]),
            @host.invoke(blank, [v("case-2"), v("adverse")]),
          ]),
        ),
        ("next_id", v(3)),
        ("preview", @values.absent),
        ("staged", v(false)),
        (
          "intake",
          obj([
            ("text", v("")),
            ("preview", @values.absent),
            ("input_error", v("")),
          ]),
        ),
      ])
    } else if @host.same(@web.get(action, "kind"), v("begin")) {
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", state),
          (
            "error",
            v("A rehearsal is already open. Continue it or discard it first."),
          ),
        ]),
      ])
    }
    if truthy(
        @host.then_value(v(!@host.same(state, @values.absent)), () => {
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
                                  !truthy(
                                    @web.call(
                                      @web.global("Number"),
                                      "isSafeInteger",
                                      [@web.get(state, "revision")],
                                    ),
                                  ),
                                ),
                                () => {
                                  v(number(@web.get(state, "revision")) < 0.0)
                                },
                              ),
                              () => {
                                v(
                                  !truthy(
                                    @web.call(
                                      @web.global("Number"),
                                      "isSafeInteger",
                                      [@web.get(state, "next_id")],
                                    ),
                                  ),
                                )
                              },
                            ),
                            () => v(number(@web.get(state, "next_id")) < 3.0),
                          ),
                          () => {
                            v(
                              !@host.same(
                                v(@host.type_name(@web.get(state, "guidance"))),
                                v("string"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !@host.same(
                              v(@host.type_name(@web.get(state, "rationale"))),
                              v("string"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !@host.same(
                            v(@host.type_name(@web.get(state, "staged"))),
                            v("boolean"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          @web.call(@web.global("Array"), "isArray", [
                            @web.get(state, "cases"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      number(@web.get(@web.get(state, "cases"), "length")) < 2.0,
                    )
                  },
                ),
                () => {
                  v(number(@web.get(@web.get(state, "cases"), "length")) > 6.0)
                },
              ),
              () => {
                @web.call(@web.get(state, "cases"), "some", [
                  v(fn(c : V) -> V {
                    @host.fallback(
                      @host.fallback(
                        @host.fallback(v(!truthy(c)), () => {
                          v(!truthy(@host.invoke(str, [@web.get(c, "id")])))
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
                        @web.call(
                          @host.sequence([
                            v("name"),
                            v("input"),
                            v("original"),
                            v("revised"),
                            v("required"),
                            v("forbidden"),
                          ]),
                          "some",
                          [
                            v(fn(k : V) -> V {
                              v(
                                !@host.same(
                                  v(@host.type_name(@host.lookup(c, k))),
                                  v("string"),
                                ),
                              )
                            }),
                          ],
                        )
                      },
                    )
                  }),
                ])
              },
            ),
            () => {
              v(
                !@host.same(
                  @web.get(
                    @web.create("Set", [
                      @web.call(@web.get(state, "cases"), "map", [
                        v(fn(c : V) -> V { @web.get(c, "id") }),
                      ]),
                    ]),
                    "size",
                  ),
                  @web.get(@web.get(state, "cases"), "length"),
                ),
              )
            },
          )
        }),
      ) {
      abort("The local rehearsal is malformed. Discard it and start again.")
    }
    let current : V = v(fn() -> V {
      @host.then_value(@host.then_value(v(!(!truthy(state))), () => eligible), () => {
        @host.invoke(same_value, [
          @web.get(state, "binding"),
          @web.get(context, "binding"),
        ])
      })
    })
    let fingerprint : V = v(fn() -> V {
      @host.invoke(canonical, [
        obj([
          ("binding", @web.get(state, "binding")),
          ("guidance", @web.get(state, "guidance")),
          ("rationale", @web.get(state, "rationale")),
          ("cases", @web.get(state, "cases")),
        ]),
      ])
    })
    let preview_current : V = v(fn() -> V {
      @host.then_value(
        @host.then_value(
          @host.then_value(v(!truthy(@web.get(request, "pending"))), () => {
            @host.invoke(current, [])
          }),
          () => v(!(!truthy(@web.get(state, "preview")))),
        ),
        () => {
          v(
            @host.same(
              @web.get(@web.get(state, "preview"), "binding"),
              @host.invoke(fingerprint, []),
            ),
          )
        },
      )
    })
    let intake : V = v(fn() -> V {
      @host.fallback(@web.opt(state, "intake"), () => {
        obj([
          ("text", v("")),
          ("preview", @values.absent),
          ("input_error", v("")),
        ])
      })
    })
    let csv_binding : V = v(fn() -> V {
      @host.invoke(canonical, [
        obj([
          ("rehearsal", @host.invoke(fingerprint, [])),
          ("text", @web.get(@host.invoke(intake, []), "text")),
          ("request_id", request_id),
        ]),
      ])
    })
    let csv_current : V = v(fn() -> V {
      @host.then_value(
        @host.then_value(
          @host.then_value(
            @host.then_value(v(!truthy(@web.get(request, "pending"))), () => {
              @host.invoke(current, [])
            }),
            () => v(!truthy(@web.get(@host.invoke(intake, []), "input_error"))),
          ),
          () => v(!(!truthy(@web.get(@host.invoke(intake, []), "preview")))),
        ),
        () => {
          v(
            @host.same(
              @web.get(@web.get(@host.invoke(intake, []), "preview"), "binding"),
              @host.invoke(csv_binding, []),
            ),
          )
        },
      )
    })
    let respond : V = v(fn(arg_0 : V) -> V {
      let extra : V = @host.default_value(arg_0, () => obj([]))
      @web.call(@web.global("JSON"), "stringify", [
        @host.merge([
          obj([
            ("state", state),
            ("current", @host.invoke(current, [])),
            ("preview_current", @host.invoke(preview_current, [])),
            ("csv_preview_current", @host.invoke(csv_current, [])),
            ("eligible", eligible),
            ("retained", retained),
          ]),
          extra,
          obj([]),
        ]),
      ])
    })
    if truthy(
        @host.fallback(v(@host.same(@web.get(action, "kind"), v("inspect"))), () => {
          v(@host.same(@web.get(action, "kind"), v("begin")))
        }),
      ) {
      return @host.invoke(respond, [])
    }
    if !truthy(@host.invoke(current, [])) {
      abort(
        "The accepted lesson, current choice, reviews or revision guidance, scope or rationale changed. Your cases are kept; discard this rehearsal and restart from refreshed history.",
      )
    }
    let edit : V = v(fn(fields : V) -> V {
      state = @host.merge([
        obj([]),
        state,
        obj([
          (
            "intake",
            @host.merge([
              obj([]),
              @host.invoke(intake, []),
              obj([("preview", @values.absent)]),
            ]),
          ),
        ]),
        fields,
        obj([
          ("revision", @host.combine(@web.get(state, "revision"), v(1))),
          ("preview", @values.absent),
          ("staged", v(false)),
        ]),
      ])
      @web.undef()
    })
    let validate_practice : V = v(fn(c : V) -> V {
      let p : V = @web.opt(c, "practice_from")
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(v(!truthy(p)), () => {
                        v(
                          !@host.same(
                            @web.get(p, "schema"),
                            v("moonbook.practice-correction-source.v1"),
                          ),
                        )
                      }),
                      () => {
                        v(
                          !@host.same(@web.get(p, "operator_reported"), v(true)),
                        )
                      },
                    ),
                    () => {
                      v(!@host.same(@web.get(p, "model_executed"), v(false)))
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        @host.invoke(same_value, [
                          @web.opt(@web.get(p, "lesson"), "reference"),
                          @web.get(@web.get(context, "binding"), "original"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !@host.same(
                      @web.opt(@web.get(p, "lesson"), "guidance"),
                      @web.get(context, "original_guidance"),
                    ),
                  )
                },
              ),
              () => {
                v(!@host.same(@web.get(p, "exercise"), @web.get(c, "input")))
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
        ) {
        abort(
          "The practice case no longer matches its exact captured lesson, exercise or first response.",
        )
      }
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(
                        @host.fallback(
                          v(
                            !truthy(
                              @web.call(
                                @web.global("Number"),
                                "isSafeInteger",
                                [@web.get(p, "observation_index")],
                              ),
                            ),
                          ),
                          () => {
                            v(number(@web.get(p, "observation_index")) < 0.0)
                          },
                        ),
                        () => {
                          v(number(@web.get(p, "observation_index")) >= 12.0)
                        },
                      ),
                      () => {
                        v(
                          !@host.same(
                            v(@host.type_name(@web.get(p, "learner"))),
                            v("string"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        number(@web.get(@web.get(p, "learner"), "length")) >
                        256.0,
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
                          @host.fallback(
                            v(
                              !@host.same(
                                v(@host.type_name(@host.lookup(p, k))),
                                v("string"),
                              ),
                            ),
                            () => {
                              v(
                                number(@web.get(@host.lookup(p, k), "length")) >
                                16384.0,
                              )
                            },
                          )
                        }),
                      ],
                    )
                  },
                ),
                () => v(!truthy(@host.invoke(str, [@web.get(p, "objective")]))),
              ),
              () => v(!truthy(@host.invoke(str, [@web.get(p, "exercise")]))),
            ),
            () => v(!truthy(@host.invoke(str, [@web.get(p, "first_response")]))),
          ),
        ) {
        abort(
          "The practice source is malformed or exceeds the existing workbook limits.",
        )
      }
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                v(
                  !truthy(
                    @web.call(
                      @host.sequence([v("useful"), v("adverse")]),
                      "includes",
                      [@web.get(c, "kind")],
                    ),
                  ),
                ),
                () => v(!truthy(@host.invoke(str, [@web.get(c, "name")]))),
              ),
              () => v(number(@web.get(@web.get(c, "name"), "length")) > 256.0),
            ),
            () => {
              @web.call(
                @host.sequence([@web.get(c, "input"), @web.get(c, "original")]),
                "some",
                [
                  v(fn(v_value : V) -> V {
                    @host.fallback(v(!truthy(@host.invoke(str, [v_value]))), () => {
                      v(number(@web.get(v_value, "length")) > 8192.0)
                    })
                  }),
                ],
              )
            },
          ),
        ) {
        abort(
          "Name the useful/adverse case and keep its exact input and first response within the rehearsal's 8192-character limit; nothing was truncated.",
        )
      }
      @web.undef()
    })
    if @host.same(@web.get(action, "kind"), v("practice_import")) {
      let c : V = @web.get(action, "practice_case")
      @host.invoke(validate_practice, [c]) |> ignore
      if !@host.same(@web.get(c, "revised"), v("")) {
        abort("Observed practice begins with a blank revised-guidance output.")
      }
      if truthy(
          @web.call(@host.sequence([v("required"), v("forbidden")]), "some", [
            v(fn(k : V) -> V {
              @host.fallback(
                v(
                  !@host.same(
                    v(@host.type_name(@host.lookup(c, k))),
                    v("string"),
                  ),
                ),
                () => v(number(@web.get(@host.lookup(c, k), "length")) > 5140.0),
              )
            }),
          ]),
        ) {
        abort("Use at most 5140 characters per literal-check field.")
      }
      let required : V = @web.call(
        @web.call(
          @web.call(@web.get(c, "required"), "split", [v("\n")]),
          "map",
          [v(fn(v_value : V) -> V { @web.call(v_value, "trim", []) })],
        ),
        "filter",
        [@web.global("Boolean")],
      )
      let forbidden : V = @web.call(
        @web.call(
          @web.call(@web.get(c, "forbidden"), "split", [v("\n")]),
          "map",
          [v(fn(v_value : V) -> V { @web.call(v_value, "trim", []) })],
        ),
        "filter",
        [@web.global("Boolean")],
      )
      let fragments : V = @host.sequence(
        @host.spread([
          v(@web.call(@web.global("Array"), "from", [required])),
          v(@web.call(@web.global("Array"), "from", [forbidden])),
        ]).cast(),
      )
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(v(!truthy(@web.get(fragments, "length"))), () => {
                  v(number(@web.get(fragments, "length")) > 20.0)
                }),
                () => {
                  @web.call(fragments, "some", [
                    v(fn(v_value : V) -> V {
                      v(number(@web.get(v_value, "length")) > 256.0)
                    }),
                  ])
                },
              ),
              () => {
                v(
                  !@host.same(
                    @web.get(@web.create("Set", [required]), "size"),
                    @web.get(required, "length"),
                  ),
                )
              },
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
        ) {
        abort(
          "Use 1–20 unique literal fragments per case, each at most 256 characters.",
        )
      }
      if truthy(
          @web.call(required, "some", [
            v(fn(r : V) -> V {
              @web.call(forbidden, "some", [
                v(fn(f : V) -> V { @web.call(r, "includes", [f]) }),
              ])
            }),
          ]),
        ) {
        abort(
          "Contradictory checks: a required fragment contains a forbidden fragment.",
        )
      }
      if truthy(
          @web.call(@web.get(state, "cases"), "some", [
            v(fn(v_value : V) -> V {
              v(
                @host.same(
                  @web.call(@web.get(v_value, "input"), "trim", []),
                  @web.call(@web.get(c, "input"), "trim", []),
                ),
              )
            }),
          ]),
        ) {
        abort(
          "This practice input is already in the rehearsal. Existing cases were kept.",
        )
      }
      let vacant : V = @web.call(@web.get(state, "cases"), "find", [
        v(fn(v_value : V) -> V {
          @host.then_value(
            @host.then_value(
              @host.then_value(
                v(@host.same(@web.get(v_value, "kind"), @web.get(c, "kind"))),
                () => v(!truthy(@web.get(v_value, "retained_from"))),
              ),
              () => v(!truthy(@web.get(v_value, "practice_from"))),
            ),
            () => {
              @web.call(@web.call(csv_header, "slice", [v(1)]), "every", [
                v(fn(k : V) -> V {
                  v(@host.same(@host.lookup(v_value, k), v("")))
                }),
              ])
            },
          )
        }),
      ])
      if truthy(
          @host.then_value(v(!truthy(vacant)), () => {
            v(@host.same(@web.get(@web.get(state, "cases"), "length"), v(6)))
          }),
        ) {
        abort(
          "Keep at most six cases. Remove an unwanted case before adding this practice.",
        )
      }
      let value : V = @host.merge([
        obj([]),
        c,
        obj([
          (
            "id",
            if truthy(vacant) {
              @web.get(vacant, "id")
            } else {
              @host.combine(v("case-"), @web.get(state, "next_id"))
            },
          ),
        ]),
      ])
      @host.invoke(edit, [
        obj([
          (
            "cases",
            if truthy(vacant) {
              @web.call(@web.get(state, "cases"), "map", [
                v(fn(v_value : V) -> V {
                  if @host.same(@web.get(v_value, "id"), @web.get(vacant, "id")) {
                    value
                  } else {
                    v_value
                  }
                }),
              ])
            } else {
              @host.sequence(
                @host.spread([
                  v(
                    @web.call(@web.global("Array"), "from", [
                      @web.get(state, "cases"),
                    ]),
                  ),
                  @host.sequence([value]),
                ]).cast(),
              )
            },
          ),
          (
            "next_id",
            if truthy(vacant) {
              @web.get(state, "next_id")
            } else {
              @host.combine(@web.get(state, "next_id"), v(1))
            },
          ),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [
        obj([
          (
            "notice",
            v(
              "Added observed practice as an operator-reported case. Supply a fresh revised-guidance output, compare and stage through the existing named-review lane.",
            ),
          ),
        ]),
      ])
    }
    if truthy(
        @host.fallback(v(@host.same(@web.get(action, "kind"), v("csv_edit"))), () => {
          v(@host.same(@web.get(action, "kind"), v("csv_clear")))
        }),
      ) {
      let value : V = if @host.same(@web.get(action, "kind"), v("csv_clear")) {
        v("")
      } else {
        @web.get(action, "value")
      }
      let error : V = @host.invoke(csv_input_error, [value])
      @host.invoke(edit, [
        obj([
          (
            "intake",
            obj([
              (
                "text",
                if truthy(error) {
                  @web.get(@host.invoke(intake, []), "text")
                } else {
                  value
                },
              ),
              ("preview", @values.absent),
              (
                "input_error",
                if truthy(error) {
                  @host.combine(
                    error,
                    v(
                      " Previous CSV text is kept; paste a valid replacement before previewing.",
                    ),
                  )
                } else {
                  v("")
                },
              ),
            ]),
          ),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [])
    }
    let prepare_csv : V = v(fn() -> V {
      let result : V = @host.invoke(parse_csv, [
        @web.get(@host.invoke(intake, []), "text"),
      ])
      let mut next_id : V = @web.get(state, "next_id")
      let candidates : V = @web.call(@web.get(state, "cases"), "map", [
        v(fn(c : V) -> V { @host.merge([obj([]), c, obj([])]) }),
      ])
      let plan : V = @host.sequence([])
      for row in @host.entries(@web.get(result, "rows")) {
        if !truthy(@web.get(row, "value")) {
          continue
        }
        let c : V = @web.get(row, "value")
        if truthy(
            @web.call(candidates, "some", [
              v(fn(v_value : V) -> V {
                @host.then_value(@host.invoke(str, [@web.get(c, "input")]), () => {
                  v(
                    @host.same(
                      @web.call(@web.get(v_value, "input"), "trim", []),
                      @web.call(@web.get(c, "input"), "trim", []),
                    ),
                  )
                })
              }),
            ]),
          ) {
          @web.invoke(@web.get(result, "errors"), "push", [
            obj([
              ("record", @web.get(row, "record")),
              ("field", v("input")),
              (
                "message",
                v("This input duplicates a CSV or existing rehearsal case."),
              ),
            ]),
          ])
        }
        let vacant : V = @web.call(candidates, "find", [
          v(fn(v_value : V) -> V {
            @host.then_value(
              @host.then_value(
                v(@host.same(@web.get(v_value, "kind"), @web.get(c, "kind"))),
                () => v(!truthy(@web.get(v_value, "retained_from"))),
              ),
              () => {
                @web.call(@web.call(csv_header, "slice", [v(1)]), "every", [
                  v(fn(k : V) -> V {
                    v(@host.same(@host.lookup(v_value, k), v("")))
                  }),
                ])
              },
            )
          }),
        ])
        let id : V = if truthy(vacant) {
          @web.get(vacant, "id")
        } else {
          @host.combine(
            v("case-"),
            {
              let prior = next_id
              ({
                next_id = @host.combine(next_id, v(1))
                next_id
              })
              |> ignore
              prior
            },
          )
        }
        let value : V = @host.merge([obj([("id", id)]), c, obj([])])
        if truthy(vacant) {
          @host.put(
            candidates,
            string(@web.call(candidates, "indexOf", [vacant])),
            value,
          )
          |> ignore
        } else {
          @web.invoke(candidates, "push", [value])
        }
        @web.invoke(plan, "push", [
          obj([
            ("record", @web.get(row, "record")),
            ("id", id),
            (
              "operation",
              if truthy(vacant) {
                v("fill_empty")
              } else {
                v("append")
              },
            ),
            ("value", value),
          ]),
        ])
      }
      if number(@web.get(candidates, "length")) > 6.0 {
        @web.invoke(@web.get(result, "errors"), "push", [
          obj([
            ("record", @values.absent),
            ("field", v("capacity")),
            (
              "message",
              @host.combine(
                @host.combine(
                  v("Import would leave "),
                  @web.get(candidates, "length"),
                ),
                v(" cases. Keep at most 6; remove unneeded manual cases first."),
              ),
            ),
          ]),
        ])
      }
      return @host.merge([
        obj([]),
        result,
        obj([
          ("plan", plan),
          ("cases", candidates),
          ("next_id", next_id),
          (
            "ready",
            @host.then_value(@web.get(result, "complete"), () => {
              v(
                @host.same(@web.get(@web.get(result, "errors"), "length"), v(0)),
              )
            }),
          ),
        ]),
      ])
    })
    if @host.same(@web.get(action, "kind"), v("csv_preview")) {
      if truthy(@web.get(@host.invoke(intake, []), "input_error")) {
        abort(string(@web.get(@host.invoke(intake, []), "input_error")))
      }
      let result : V = @host.invoke(prepare_csv, [])
      let binding : V = @host.invoke(csv_binding, [])
      @host.invoke(edit, [
        obj([
          (
            "intake",
            @host.merge([
              obj([]),
              @host.invoke(intake, []),
              obj([
                (
                  "preview",
                  @host.merge([obj([("binding", binding)]), result, obj([])]),
                ),
              ]),
            ]),
          ),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [])
    }
    if @host.same(@web.get(action, "kind"), v("csv_import")) {
      if !truthy(@host.invoke(csv_current, [])) {
        abort(
          "Preview the exact CSV and current rehearsal again before importing.",
        )
      }
      let result : V = @host.invoke(prepare_csv, [])
      if truthy(
          @host.fallback(v(!truthy(@web.get(result, "ready"))), () => {
            v(
              !truthy(
                @host.invoke(same_value, [
                  @host.merge([
                    obj([("binding", @host.invoke(csv_binding, []))]),
                    result,
                    obj([]),
                  ]),
                  @web.get(@host.invoke(intake, []), "preview"),
                ]),
              ),
            )
          }),
        ) {
        abort(
          "CSV has validation errors or the preview changed. Preview again; no cases were imported.",
        )
      }
      @host.invoke(edit, [
        obj([
          ("cases", @web.get(result, "cases")),
          ("next_id", @web.get(result, "next_id")),
          (
            "intake",
            obj([
              ("text", @web.get(@host.invoke(intake, []), "text")),
              ("preview", @values.absent),
              ("input_error", v("")),
            ]),
          ),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [
        obj([
          (
            "notice",
            @host.combine(
              @host.combine(
                v("Imported "),
                @web.get(@web.get(result, "plan"), "length"),
              ),
              v(
                " operator-reported cases. Existing authored and retained cases are kept. Edit, compare and stage through the ordinary revision review flow.",
              ),
            ),
          ),
        ]),
      ])
    }
    if @host.same(@web.get(action, "kind"), v("reuse")) {
      let source : V = @host.invoke(remembered, [@web.get(action, "case_id")])
      if !truthy(
          @host.invoke(same_value, [
            @web.get(@web.get(source, "retained_from"), "lesson"),
            @web.get(@web.get(context, "binding"), "original"),
          ]),
        ) {
        abort("The remembered example belongs to another lesson.")
      }
      if truthy(
          @web.call(@web.get(state, "cases"), "some", [
            v(fn(c : V) -> V {
              @host.then_value(@web.get(c, "retained_from"), () => {
                @host.invoke(same_value, [
                  @web.get(c, "retained_from"),
                  @web.get(source, "retained_from"),
                ])
              })
            }),
          ]),
        ) {
        abort("This retained example is already in the rehearsal.")
      }
      if truthy(
          @web.call(@web.get(state, "cases"), "some", [
            v(fn(c : V) -> V {
              v(
                @host.same(
                  @web.call(@web.get(c, "input"), "trim", []),
                  @web.call(@web.get(source, "input"), "trim", []),
                ),
              )
            }),
          ]),
        ) {
        abort("This example input is already in the rehearsal.")
      }
      let vacant : V = @web.call(@web.get(state, "cases"), "find", [
        v(fn(c : V) -> V {
          @host.then_value(
            @host.then_value(v(@host.same(@web.get(c, "kind"), v("useful"))), () => {
              v(!truthy(@web.get(c, "retained_from")))
            }),
            () => {
              @web.call(
                @host.sequence([
                  v("name"),
                  v("input"),
                  v("original"),
                  v("revised"),
                  v("required"),
                  v("forbidden"),
                ]),
                "every",
                [v(fn(k : V) -> V { v(@host.same(@host.lookup(c, k), v(""))) })],
              )
            },
          )
        }),
      ])
      if truthy(
          @host.then_value(v(!truthy(vacant)), () => {
            v(@host.same(@web.get(@web.get(state, "cases"), "length"), v(6)))
          }),
        ) {
        abort(
          "Keep 2–6 cases, including room for a new adverse case. Remove a case before reusing another.",
        )
      }
      let value : V = @host.merge([
        obj([]),
        source,
        obj([
          (
            "id",
            if truthy(vacant) {
              @web.get(vacant, "id")
            } else {
              @host.combine(v("case-"), @web.get(state, "next_id"))
            },
          ),
          ("kind", v("useful")),
          ("revised", v("")),
        ]),
      ])
      @host.invoke(edit, [
        obj([
          (
            "cases",
            if truthy(vacant) {
              @web.call(@web.get(state, "cases"), "map", [
                v(fn(c : V) -> V {
                  if @host.same(@web.get(c, "id"), @web.get(vacant, "id")) {
                    value
                  } else {
                    c
                  }
                }),
              ])
            } else {
              @host.sequence(
                @host.spread([
                  v(
                    @web.call(@web.global("Array"), "from", [
                      @web.get(state, "cases"),
                    ]),
                  ),
                  @host.sequence([value]),
                ]).cast(),
              )
            },
          ),
          (
            "next_id",
            if truthy(vacant) {
              @web.get(state, "next_id")
            } else {
              @host.combine(@web.get(state, "next_id"), v(1))
            },
          ),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [])
    }
    if @host.same(@web.get(action, "kind"), v("add")) {
      if @host.same(@web.get(@web.get(state, "cases"), "length"), v(6)) {
        abort(
          "Keep 2–6 contrasting cases; remove a case before adding another.",
        )
      }
      if !truthy(
          @web.call(@host.sequence([v("useful"), v("adverse")]), "includes", [
            @web.get(action, "case_kind"),
          ]),
        ) {
        abort("Choose a known-useful or adverse case.")
      }
      @host.invoke(edit, [
        obj([
          (
            "cases",
            @host.sequence(
              @host.spread([
                v(
                  @web.call(@web.global("Array"), "from", [
                    @web.get(state, "cases"),
                  ]),
                ),
                @host.sequence([
                  @host.invoke(blank, [
                    @host.combine(v("case-"), @web.get(state, "next_id")),
                    @web.get(action, "case_kind"),
                  ]),
                ]),
              ]).cast(),
            ),
          ),
          ("next_id", @host.combine(@web.get(state, "next_id"), v(1))),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [])
    }
    if @host.same(@web.get(action, "kind"), v("remove")) {
      if @host.same(@web.get(@web.get(state, "cases"), "length"), v(2)) {
        abort("Keep at least two contrasting cases.")
      }
      if !truthy(
          @web.call(@web.get(state, "cases"), "some", [
            v(fn(c : V) -> V {
              v(@host.same(@web.get(c, "id"), @web.get(action, "case_id")))
            }),
          ]),
        ) {
        abort("That case is no longer in this rehearsal.")
      }
      @host.invoke(edit, [
        obj([
          (
            "cases",
            @web.call(@web.get(state, "cases"), "filter", [
              v(fn(c : V) -> V {
                v(!@host.same(@web.get(c, "id"), @web.get(action, "case_id")))
              }),
            ]),
          ),
        ]),
      ])
      |> ignore
      return @host.invoke(respond, [])
    }
    if @host.same(@web.get(action, "kind"), v("edit")) {
      let limit : V = if truthy(
          @web.call(
            @host.sequence([v("required"), v("forbidden")]),
            "includes",
            [@web.get(action, "field")],
          ),
        ) {
        v(5140)
      } else if @host.same(@web.get(action, "field"), v("name")) {
        v(256)
      } else {
        v(8192)
      }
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
                number(limit),
              )
            },
          ),
        ) {
        abort(
          string(
            @host.combine(
              @host.combine(v("This field exceeds "), limit),
              v(" characters; nothing was truncated."),
            ),
          ),
        )
      }
      if truthy(
          @web.call(
            @host.sequence([v("guidance"), v("rationale")]),
            "includes",
            [@web.get(action, "field")],
          ),
        ) {
        @host.invoke(edit, [
          obj([(string(@web.get(action, "field")), @web.get(action, "value"))]),
        ])
        |> ignore
      } else {
        if truthy(
            @host.fallback(
              v(
                !truthy(
                  @web.call(
                    @host.sequence([
                      v("name"),
                      v("input"),
                      v("original"),
                      v("revised"),
                      v("required"),
                      v("forbidden"),
                    ]),
                    "includes",
                    [@web.get(action, "field")],
                  ),
                ),
              ),
              () => {
                v(
                  !truthy(
                    @web.call(@web.get(state, "cases"), "some", [
                      v(fn(c : V) -> V {
                        v(
                          @host.same(
                            @web.get(c, "id"),
                            @web.get(action, "case_id"),
                          ),
                        )
                      }),
                    ]),
                  ),
                )
              },
            ),
          ) {
          abort("Unknown case or field.")
        }
        if truthy(
            @host.then_value(
              @web.opt(
                @web.call(@web.get(state, "cases"), "find", [
                  v(fn(c : V) -> V {
                    v(
                      @host.same(@web.get(c, "id"), @web.get(action, "case_id")),
                    )
                  }),
                ]),
                "retained_from",
              ),
              () => v(!@host.same(@web.get(action, "field"), v("revised"))),
            ),
          ) {
          abort(
            "Retained input, baseline, name and checks are read-only. Remove the case to author a separate manual example.",
          )
        }
        if truthy(
            @host.then_value(
              @web.opt(
                @web.call(@web.get(state, "cases"), "find", [
                  v(fn(c : V) -> V {
                    v(
                      @host.same(@web.get(c, "id"), @web.get(action, "case_id")),
                    )
                  }),
                ]),
                "practice_from",
              ),
              () => {
                @web.call(
                  @host.sequence([v("input"), v("original")]),
                  "includes",
                  [@web.get(action, "field")],
                )
              },
            ),
          ) {
          abort(
            "Practice input and first response preserve the exact observation. Remove the case to author a separate manual example.",
          )
        }
        @host.invoke(edit, [
          obj([
            (
              "cases",
              @web.call(@web.get(state, "cases"), "map", [
                v(fn(c : V) -> V {
                  if @host.same(@web.get(c, "id"), @web.get(action, "case_id")) {
                    @host.merge([
                      obj([]),
                      c,
                      obj([
                        (
                          string(@web.get(action, "field")),
                          @web.get(action, "value"),
                        ),
                      ]),
                    ])
                  } else {
                    c
                  }
                }),
              ]),
            ),
          ]),
        ])
        |> ignore
      }
      return @host.invoke(respond, [])
    }
    let evaluate : V = v(fn() -> V {
      if !truthy(
          @web.call(
            @host.sequence([
              @web.get(state, "guidance"),
              @web.get(state, "rationale"),
            ]),
            "every",
            [
              v(fn(v_value : V) -> V {
                @host.then_value(@host.invoke(str, [v_value]), () => {
                  v(number(@web.get(v_value, "length")) <= 8192.0)
                })
              }),
            ],
          ),
        ) {
        abort(
          "Supply revised guidance and your rationale, at most 8192 characters each.",
        )
      }
      if @host.same(
          @web.get(state, "guidance"),
          @web.get(context, "original_guidance"),
        ) {
        abort("Revise the guidance before rehearsing this correction.")
      }
      if truthy(
          @host.fallback(
            v(
              !truthy(
                @web.call(@web.get(state, "cases"), "some", [
                  v(fn(c : V) -> V {
                    v(@host.same(@web.get(c, "kind"), v("useful")))
                  }),
                ]),
              ),
            ),
            () => {
              v(
                !truthy(
                  @web.call(@web.get(state, "cases"), "some", [
                    v(fn(c : V) -> V {
                      v(@host.same(@web.get(c, "kind"), v("adverse")))
                    }),
                  ]),
                ),
              )
            },
          ),
        ) {
        abort("Include at least one known-useful case and one adverse case.")
      }
      if !@host.same(
          @web.get(
            @web.create("Set", [
              @web.call(@web.get(state, "cases"), "map", [
                v(fn(c : V) -> V { @web.call(@web.get(c, "input"), "trim", []) }),
              ]),
            ]),
            "size",
          ),
          @web.get(@web.get(state, "cases"), "length"),
        ) {
        abort("Use distinct contrasting example inputs.")
      }
      let cases : V = @web.call(@web.get(state, "cases"), "map", [
        v(fn(c : V) -> V {
          if truthy(@web.get(c, "practice_from")) {
            @host.invoke(validate_practice, [c]) |> ignore
          }
          if truthy(@web.get(c, "retained_from")) {
            let source : V = @web.call(@web.get(retained, "items"), "find", [
              v(fn(item : V) -> V {
                @host.invoke(same_value, [
                  @web.get(item, "retained_from"),
                  @web.get(c, "retained_from"),
                ])
              }),
            ])
            if truthy(
                @host.fallback(
                  @host.fallback(v(!truthy(source)), () => {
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
                                  @host.lookup(source, k),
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
                "A remembered baseline changed. Remove it and reuse the exact retained example.",
              )
            }
          }
          if truthy(
              @host.fallback(
                @host.fallback(
                  v(!truthy(@host.invoke(str, [@web.get(c, "name")]))),
                  () => {
                    v(number(@web.get(@web.get(c, "name"), "length")) > 256.0)
                  },
                ),
                () => {
                  v(
                    !truthy(
                      @web.call(
                        @host.sequence([
                          @web.get(c, "input"),
                          @web.get(c, "original"),
                          @web.get(c, "revised"),
                        ]),
                        "every",
                        [
                          v(fn(v_value : V) -> V {
                            @host.then_value(@host.invoke(str, [v_value]), () => {
                              v(number(@web.get(v_value, "length")) <= 8192.0)
                            })
                          }),
                        ],
                      ),
                    ),
                  )
                },
              ),
            ) {
            abort(
              "Name every case and supply its input and both outputs, at most 8192 characters each.",
            )
          }
          let parse : V = v(fn(text : V) -> V {
            if number(@web.get(text, "length")) > 5140.0 {
              abort("Check text exceeds 5140 characters.")
            }
            return @web.call(
              @web.call(@web.call(text, "split", [v("\n")]), "map", [
                v(fn(v_value : V) -> V { @web.call(v_value, "trim", []) }),
              ]),
              "filter",
              [@web.global("Boolean")],
            )
          })
          let required : V = @host.invoke(parse, [@web.get(c, "required")])
          let forbidden : V = @host.invoke(parse, [@web.get(c, "forbidden")])
          let fragments : V = @host.sequence(
            @host.spread([
              v(@web.call(@web.global("Array"), "from", [required])),
              v(@web.call(@web.global("Array"), "from", [forbidden])),
            ]).cast(),
          )
          if truthy(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(v(!truthy(@web.get(fragments, "length"))), () => {
                      v(number(@web.get(fragments, "length")) > 20.0)
                    }),
                    () => {
                      @web.call(fragments, "some", [
                        v(fn(v_value : V) -> V {
                          v(number(@web.get(v_value, "length")) > 256.0)
                        }),
                      ])
                    },
                  ),
                  () => {
                    v(
                      !@host.same(
                        @web.get(@web.create("Set", [required]), "size"),
                        @web.get(required, "length"),
                      ),
                    )
                  },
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
            ) {
            abort(
              "Use 1–20 unique literal fragments per case, each at most 256 characters.",
            )
          }
          if truthy(
              @web.call(required, "some", [
                v(fn(r : V) -> V {
                  @web.call(forbidden, "some", [
                    v(fn(f : V) -> V { @web.call(r, "includes", [f]) }),
                  ])
                }),
              ]),
            ) {
            abort(
              "Contradictory checks: a required fragment contains a forbidden fragment.",
            )
          }
          let checks : V = @web.call(
            @host.sequence(
              @host.spread([
                v(
                  @web.call(@web.global("Array"), "from", [
                    @web.call(required, "map", [
                      v(fn(text : V) -> V {
                        obj([("kind", v("required")), ("text", text)])
                      }),
                    ]),
                  ]),
                ),
                v(
                  @web.call(@web.global("Array"), "from", [
                    @web.call(forbidden, "map", [
                      v(fn(text : V) -> V {
                        obj([("kind", v("forbidden")), ("text", text)])
                      }),
                    ]),
                  ]),
                ),
              ]).cast(),
            ),
            "map",
            [
              v(fn(check : V) -> V {
                @host.merge([
                  obj([]),
                  check,
                  obj([
                    (
                      "original_passed",
                      if @host.same(@web.get(check, "kind"), v("required")) {
                        @web.call(@web.get(c, "original"), "includes", [
                          @web.get(check, "text"),
                        ])
                      } else {
                        v(
                          !truthy(
                            @web.call(@web.get(c, "original"), "includes", [
                              @web.get(check, "text"),
                            ]),
                          ),
                        )
                      },
                    ),
                    (
                      "revised_passed",
                      if @host.same(@web.get(check, "kind"), v("required")) {
                        @web.call(@web.get(c, "revised"), "includes", [
                          @web.get(check, "text"),
                        ])
                      } else {
                        v(
                          !truthy(
                            @web.call(@web.get(c, "revised"), "includes", [
                              @web.get(check, "text"),
                            ]),
                          ),
                        )
                      },
                    ),
                  ]),
                ])
              }),
            ],
          )
          return @host.merge([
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
            obj([
              ("id", @web.get(c, "id")),
              ("kind", @web.get(c, "kind")),
              ("name", @web.get(c, "name")),
              ("input", @web.get(c, "input")),
              ("original_output", @web.get(c, "original")),
              ("revised_output", @web.get(c, "revised")),
              ("checks", checks),
              (
                "original_passed",
                @web.get(
                  @web.call(checks, "filter", [
                    v(fn(c : V) -> V { @web.get(c, "original_passed") }),
                  ]),
                  "length",
                ),
              ),
              (
                "revised_passed",
                @web.get(
                  @web.call(checks, "filter", [
                    v(fn(c : V) -> V { @web.get(c, "revised_passed") }),
                  ]),
                  "length",
                ),
              ),
              ("total", @web.get(checks, "length")),
              (
                "regressions",
                @web.get(
                  @web.call(checks, "filter", [
                    v(fn(c : V) -> V {
                      @host.then_value(@web.get(c, "original_passed"), () => {
                        v(!truthy(@web.get(c, "revised_passed")))
                      })
                    }),
                  ]),
                  "length",
                ),
              ),
            ]),
          ])
        }),
      ])
      let ready : V = @host.then_value(
        @host.then_value(
          @web.call(
            @web.call(cases, "filter", [
              v(fn(c : V) -> V {
                v(@host.same(@web.get(c, "kind"), v("useful")))
              }),
            ]),
            "every",
            [
              v(fn(c : V) -> V {
                v(
                  @host.same(
                    @web.get(c, "original_passed"),
                    @web.get(c, "total"),
                  ),
                )
              }),
            ],
          ),
          () => {
            @web.call(cases, "every", [
              v(fn(c : V) -> V {
                v(
                  @host.same(
                    @web.get(c, "revised_passed"),
                    @web.get(c, "total"),
                  ),
                )
              }),
            ])
          },
        ),
        () => {
          @web.call(cases, "some", [
            v(fn(c : V) -> V {
              @host.then_value(
                v(@host.same(@web.get(c, "kind"), v("adverse"))),
                () => {
                  v(
                    number(@web.get(c, "original_passed")) <
                    number(@web.get(c, "total")),
                  )
                },
              )
            }),
          ])
        },
      )
      return obj([
        ("cases", cases),
        ("ready", ready),
        ("model_executed", v(false)),
        ("factual_review_complete", v(false)),
        ("activation_authorized", v(false)),
        ("evaluation_kind", v("operator_supplied_literal_revision_rehearsal")),
      ])
    })
    if @host.same(@web.get(action, "kind"), v("compare")) {
      let result : V = @host.invoke(evaluate, [])
      state = @host.merge([
        obj([]),
        state,
        obj([
          (
            "intake",
            @host.merge([
              obj([]),
              @host.invoke(intake, []),
              obj([("preview", @values.absent)]),
            ]),
          ),
          ("revision", @host.combine(@web.get(state, "revision"), v(1))),
          (
            "preview",
            @host.merge([
              obj([("binding", @host.invoke(fingerprint, []))]),
              result,
              obj([]),
            ]),
          ),
          ("staged", v(false)),
        ]),
      ])
      return @host.invoke(respond, [])
    }
    if @host.same(@web.get(action, "kind"), v("stage")) {
      if truthy(@web.get(state, "staged")) {
        return @host.invoke(respond, [])
      }
      if !truthy(@host.invoke(preview_current, [])) {
        abort(
          "Compare this exact guidance, rationale, cases and checks before staging.",
        )
      }
      let result : V = @host.invoke(evaluate, [])
      if !truthy(
          @host.invoke(same_value, [
            @host.merge([
              obj([]),
              result,
              obj([("binding", @host.invoke(fingerprint, []))]),
            ]),
            @web.get(state, "preview"),
          ]),
        ) {
        abort("Recompare the exact supplied cases before staging.")
      }
      if !truthy(@web.get(result, "ready")) {
        abort(
          "Preserve all known-useful baseline checks, pass every revised check, and fix at least one adverse baseline failure before staging.",
        )
      }
      let report : V = @host.merge([
        obj([]),
        result,
        obj([
          ("source_lesson", @web.get(@web.get(context, "binding"), "original")),
          ("original_guidance", @web.get(context, "original_guidance")),
          ("revised_guidance", @web.get(state, "guidance")),
          ("operator_rationale", @web.get(state, "rationale")),
        ]),
      ])
      let reason : V = @host.combine(
        v(
          "Operator-reported contrasting-case rehearsal. Supplied outputs and case labels are unverified; literal matches do not demonstrate generalization or a model run. Named-human review is still required.\n",
        ),
        @web.call(@web.global("JSON"), "stringify", [
          report,
          @values.absent,
          v(2),
        ]),
      )
      let stage : V = obj([
        ("guidance", @web.get(state, "guidance")),
        ("reason", reason),
      ])
      state = @host.merge([
        obj([]),
        state,
        obj([
          (
            "intake",
            @host.merge([
              obj([]),
              @host.invoke(intake, []),
              obj([("preview", @values.absent)]),
            ]),
          ),
          ("revision", @host.combine(@web.get(state, "revision"), v(1))),
          ("staged", v(true)),
          ("preview", @values.absent),
          (
            "binding",
            @host.merge([
              obj([]),
              @web.get(context, "binding"),
              obj([
                (
                  "fields",
                  @host.merge([
                    obj([]),
                    @web.get(@web.get(context, "binding"), "fields"),
                    obj([]),
                    stage,
                    obj([]),
                  ]),
                ),
              ]),
            ]),
          ),
        ]),
      ])
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", state),
          ("stage", stage),
          ("current", v(true)),
          ("preview_current", v(false)),
          ("eligible", v(true)),
        ]),
      ])
    }
    abort("Unknown rehearsal action.")
  }) catch {
    problem => {
      let error = problem_info(problem)
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("state", state),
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
