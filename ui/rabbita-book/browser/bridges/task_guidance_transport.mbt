///|
pub fn task_guidance_incoming_origin() -> V {
  return @web.checked(() => {
    let p : V = @web.create("URLSearchParams", [
      @host.fallback(
        @web.opt(@web.get(@web.global("globalThis"), "location"), "search"),
        () => v(""),
      ),
    ])
    let source : V = @web.call(p, "get", [v("proj_guidance_source")])
    let u : V = @web.create("URL", [source])
    return if truthy(
        @host.then_value(
          @host.then_value(@web.call(p, "get", [v("proj_guidance_nonce")]), () => {
            @web.call(@host.sequence([v("http:"), v("https:")]), "includes", [
              @web.get(u, "protocol"),
            ])
          }),
          () => v(@host.same(@web.get(u, "origin"), source)),
        ),
      ) {
      source
    } else {
      v("")
    }
  }) catch {
    _ => return v("")
  }
}

///|
pub fn task_guidance_export_fits(text : V) -> V {
  return @web.checked(() => {
    let v_value : V = @web.call(@web.global("JSON"), "parse", [text])
    let u : V = @web.create("URL", [@web.get(v_value, "book_origin")])
    return @host.then_value(
      @host.then_value(
        @host.then_value(
          @host.then_value(
            @host.then_value(
              @web.call(@host.sequence([v("http:"), v("https:")]), "includes", [
                @web.get(u, "protocol"),
              ]),
              () => {
                v(
                  @host.same(
                    @web.get(u, "origin"),
                    @web.get(v_value, "book_origin"),
                  ),
                )
              },
            ),
            () => {
              v(
                number(@web.get(@web.get(v_value, "book_origin"), "length")) <=
                2048.0,
              )
            },
          ),
          () => {
            v(
              number(
                @web.get(
                  @web.call(@web.create("TextEncoder", []), "encode", [text]),
                  "length",
                ),
              ) <=
              32768.0,
            )
          },
        ),
        () => {
          @web.call(@web.global("Number"), "isSafeInteger", [
            @web.get(v_value, "observed_at"),
          ])
        },
      ),
      () => v(number(@web.get(v_value, "observed_at")) >= 0.0),
    )
  }) catch {
    _ => return v(false)
  }
}

///|
pub fn task_guidance_cancel_on(browser : V) -> V {
  @host.optional_method(browser, "__moonbookGuidanceCancel", []) |> ignore
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    browser,
    v("__moonbookGuidanceSession"),
  ])
  @web.undef()
}

///|
pub fn task_guidance_receive_on(browser : V) -> V {
  @web.create("Promise", [
    v(fn(resolve : V) -> V {
      @host.optional_method(browser, "__moonbookGuidanceCancel", []) |> ignore
      @web.invoke(@web.global("Reflect"), "deleteProperty", [
        browser,
        v("__moonbookGuidanceSession"),
      ])
      let mut nonce : V = @web.undef()
      let mut origin : V = @web.undef()
      let mut opener : V = @web.undef()
      try
        @web.checked(() => {
          let p : V = @web.create("URLSearchParams", [
            @web.get(@web.get(browser, "location"), "search"),
          ])
          let source : V = @web.call(p, "get", [v("proj_guidance_source")])
          let u : V = @web.create("URL", [source])
          nonce = @web.call(p, "get", [v("proj_guidance_nonce")])
          opener = @web.get(browser, "opener")
          if truthy(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(v(!truthy(nonce)), () => v(!truthy(opener))),
                    () => @web.get(opener, "closed"),
                  ),
                  () => {
                    v(
                      !truthy(
                        @web.call(
                          @host.sequence([v("http:"), v("https:")]),
                          "includes",
                          [@web.get(u, "protocol")],
                        ),
                      ),
                    )
                  },
                ),
                () => v(!@host.same(@web.get(u, "origin"), source)),
              ),
            ) {
            abort(string(@host.invoke(@web.global("Error"), [])))
          }
          origin = @web.get(u, "origin")
          @web.undef()
        })
        |> ignore
      catch {
        _ => {
          @host.invoke(resolve, [v("")]) |> ignore
          return @web.undef()
        }
      }
      let mut ended : V = v(false)
      let mut receive : V = @web.undef()
      let mut timer : V = @web.undef()
      let finish : V = v(fn(text : V) -> V {
        if truthy(ended) {
          return @web.undef()
        }
        ended = v(true)
        @web.invoke(browser, "clearTimeout", [timer])
        @web.invoke(browser, "removeEventListener", [v("message"), receive])
        @web.invoke(@web.global("Reflect"), "deleteProperty", [
          browser,
          v("__moonbookGuidanceCancel"),
        ])
        @host.invoke(resolve, [text]) |> ignore
        @web.undef()
      })
      receive = v(fn(e : V) -> V {
        if truthy(
            @host.fallback(
              @host.fallback(
                @host.fallback(v(!@host.same(@web.get(e, "source"), opener)), () => {
                  v(!@host.same(@web.get(e, "origin"), origin))
                }),
                () => {
                  v(!@host.same(@web.opt(@web.get(e, "data"), "nonce"), nonce))
                },
              ),
              () => {
                v(
                  !@host.same(
                    @web.opt(@web.get(e, "data"), "kind"),
                    v("moonproj.guidance-query.v1"),
                  ),
                )
              },
            ),
          ) {
          return @web.undef()
        }
        let text : V = @web.get(@web.get(e, "data"), "payload")
        if truthy(
            @host.fallback(
              v(!@host.same(v(@host.type_name(text)), v("string"))),
              () => {
                v(
                  number(
                    @web.get(
                      @web.call(@web.create("TextEncoder", []), "encode", [text]),
                      "length",
                    ),
                  ) >
                  32768.0,
                )
              },
            ),
          ) {
          return @web.undef()
        }
        try
          @web.checked(() => {
            let handoff : V = @web.call(@web.global("JSON"), "parse", [text])
            browser.set_with_string(
              "__moonbookGuidanceSession",
              obj([
                ("opener", opener),
                ("origin", origin),
                ("nonce", nonce),
                ("handoff", handoff),
              ]),
            )
            @host.invoke(finish, [text]) |> ignore
            @web.undef()
          })
          |> ignore
        catch {
          _ => @host.invoke(finish, [v("")]) |> ignore
        }
        @web.undef()
      })
      @host.put(
        browser,
        "__moonbookGuidanceCancel",
        v(fn() -> V { @host.invoke(finish, [v("")]) }),
      )
      |> ignore
      @web.invoke(browser, "addEventListener", [v("message"), receive])
      ({
        timer = @web.call(browser, "setTimeout", [
          v(fn() -> V { @host.invoke(finish, [v("")]) }),
          v(15000),
        ])
        timer
      })
      |> ignore
      try
        @web.checked(() => {
          @web.invoke(opener, "postMessage", [
            obj([("kind", v("moonbook.guidance-ready.v1")), ("nonce", nonce)]),
            origin,
          ])
          @web.undef()
        })
        |> ignore
      catch {
        _ => @host.invoke(finish, [v("")]) |> ignore
      }
      @web.undef()
    }),
  ])
}

///|
pub fn task_guidance_send_on(browser : V, text : V, expected_origin : V) -> V {
  @web.create("Promise", [
    v(fn(resolve : V) -> V {
      let mut stable : V = @web.undef()
      stable = v(fn(v_value : V) -> V {
        if truthy(@web.call(@web.global("Array"), "isArray", [v_value])) {
          @web.call(v_value, "map", [stable])
        } else if truthy(
            @host.then_value(v_value, () => {
              v(@host.same(v(@host.type_name(v_value)), v("object")))
            }),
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
                  @host.sequence([
                    k,
                    @host.invoke(stable, [@host.lookup(v_value, k)]),
                  ])
                }),
              ],
            ),
          ])
        } else {
          v_value
        }
      })
      let session : V = @web.get(browser, "__moonbookGuidanceSession")
      try
        @web.checked(() => {
          let p : V = @web.create("URLSearchParams", [
            @web.get(@web.get(browser, "location"), "search"),
          ])
          let v_value : V = @web.call(@web.global("JSON"), "parse", [text])
          if truthy(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(
                      @host.fallback(
                        @host.fallback(
                          @host.fallback(
                            @host.fallback(
                              @host.fallback(v(!truthy(session)), () => {
                                v(!truthy(expected_origin))
                              }),
                              () => {
                                v(
                                  !@host.same(
                                    @web.get(session, "origin"),
                                    expected_origin,
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !@host.same(
                                  @web.get(session, "opener"),
                                  @web.get(browser, "opener"),
                                ),
                              )
                            },
                          ),
                          () => @web.get(@web.get(session, "opener"), "closed"),
                        ),
                        () => {
                          v(
                            !@host.same(
                              @web.call(p, "get", [v("proj_guidance_nonce")]),
                              @web.get(session, "nonce"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !@host.same(
                            @web.call(p, "get", [v("proj_guidance_source")]),
                            @web.get(session, "origin"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !@host.same(
                          @web.call(@web.global("JSON"), "stringify", [
                            @host.invoke(stable, [@web.get(v_value, "handoff")]),
                          ]),
                          @web.call(@web.global("JSON"), "stringify", [
                            @host.invoke(stable, [@web.get(session, "handoff")]),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !@host.same(
                        @web.get(v_value, "book_origin"),
                        @web.get(@web.get(browser, "location"), "origin"),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    number(
                      @web.get(
                        @web.call(@web.create("TextEncoder", []), "encode", [
                          text,
                        ]),
                        "length",
                      ),
                    ) >
                    32768.0,
                  )
                },
              ),
            ) {
            abort(string(@host.invoke(@web.global("Error"), [])))
          }
          @web.undef()
        })
        |> ignore
      catch {
        _ => {
          @host.invoke(resolve, [v(false)]) |> ignore
          return @web.undef()
        }
      }
      @host.optional_method(browser, "__moonbookGuidanceCancel", []) |> ignore
      let mut ended : V = v(false)
      let mut receive : V = @web.undef()
      let mut timer : V = @web.undef()
      let finish : V = v(fn(ok : V) -> V {
        if truthy(ended) {
          return @web.undef()
        }
        ended = v(true)
        @web.invoke(browser, "clearTimeout", [timer])
        @web.invoke(browser, "removeEventListener", [v("message"), receive])
        @web.invoke(@web.global("Reflect"), "deleteProperty", [
          browser,
          v("__moonbookGuidanceCancel"),
        ])
        @host.invoke(resolve, [ok]) |> ignore
        @web.undef()
      })
      receive = v(fn(e : V) -> V {
        let p : V = @web.create("URLSearchParams", [
          @web.get(@web.get(browser, "location"), "search"),
        ])
        if truthy(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  v(
                    !@host.same(
                      @web.get(browser, "__moonbookGuidanceSession"),
                      session,
                    ),
                  ),
                  () => {
                    v(
                      !@host.same(
                        @web.get(browser, "opener"),
                        @web.get(session, "opener"),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !@host.same(
                      @web.call(p, "get", [v("proj_guidance_source")]),
                      @web.get(session, "origin"),
                    ),
                  )
                },
              ),
              () => {
                v(
                  !@host.same(
                    @web.call(p, "get", [v("proj_guidance_nonce")]),
                    @web.get(session, "nonce"),
                  ),
                )
              },
            ),
          ) {
          @host.invoke(finish, [v(false)]) |> ignore
          return @web.undef()
        }
        if truthy(
            @host.then_value(
              @host.then_value(
                @host.then_value(
                  @host.then_value(
                    v(
                      @host.same(
                        @web.get(e, "source"),
                        @web.get(session, "opener"),
                      ),
                    ),
                    () => {
                      v(
                        @host.same(
                          @web.get(e, "origin"),
                          @web.get(session, "origin"),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      @host.same(
                        @web.opt(@web.get(e, "data"), "nonce"),
                        @web.get(session, "nonce"),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    @host.same(
                      @web.opt(@web.get(e, "data"), "kind"),
                      v("moonproj.guidance-received.v1"),
                    ),
                  )
                },
              ),
              () => {
                v(@host.same(@web.opt(@web.get(e, "data"), "payload"), text))
              },
            ),
          ) {
          @host.invoke(finish, [v(true)]) |> ignore
        }
        @web.undef()
      })
      @host.put(
        browser,
        "__moonbookGuidanceCancel",
        v(fn() -> V { @host.invoke(finish, [v(false)]) }),
      )
      |> ignore
      @web.invoke(browser, "addEventListener", [v("message"), receive])
      ({
        timer = @web.call(browser, "setTimeout", [
          v(fn() -> V { @host.invoke(finish, [v(false)]) }),
          v(15000),
        ])
        timer
      })
      |> ignore
      try
        @web.checked(() => {
          @web.invoke(@web.get(session, "opener"), "postMessage", [
            obj([
              ("kind", v("moonbook.guidance-selection.v1")),
              ("nonce", @web.get(session, "nonce")),
              ("payload", text),
            ]),
            @web.get(session, "origin"),
          ])
          @web.undef()
        })
        |> ignore
      catch {
        _ => @host.invoke(finish, [v(false)]) |> ignore
      }
      @web.undef()
    }),
  ])
}
