///|
pub fn lesson_pick_task_file() -> V {
  @web.create("Promise", [
    v(fn(resolve : V) -> V {
      let input : V = @web.call(@web.global("document"), "createElement", [
        v("input"),
      ])
      input.set_with_string("type", v("file"))
      input.set_with_string("accept", v(".json,application/json"))
      let mut ended : V = v(false)
      let mut timer : V = @web.undef()
      let done : V = v(fn(text : V) -> V {
        if truthy(ended) {
          return @web.undef()
        }
        ended = v(true)
        @host.invoke(@web.global("clearTimeout"), [timer]) |> ignore
        @host.invoke(resolve, [text]) |> ignore
        @web.undef()
      })
      timer = @host.invoke(@web.global("setTimeout"), [
        v(fn() -> V { @host.invoke(done, [v("")]) }),
        v(120000),
      ])
      @host.put(input, "oncancel", v(fn() -> V { @host.invoke(done, [v("")]) }))
      |> ignore
      @host.put(
        input,
        "onchange",
        v(fn() -> V {
          v(
            @web.promise(() => {
              let file : V = @host.lookup(@web.get(input, "files"), v(0))
              if truthy(
                  @host.fallback(v(!truthy(file)), () => {
                    v(number(@web.get(file, "size")) > 2097152.0)
                  }),
                ) {
                @host.invoke(done, [v("")]) |> ignore
                return @web.undef()
              }
              try
                @host.invoke(done, [
                  @web.wait(() => @web.call(file, "text", [])),
                ])
                |> ignore
              catch {
                _ => @host.invoke(done, [v("")]) |> ignore
              }
              @web.undef()
            }),
          )
        }),
      )
      |> ignore
      @web.invoke(input, "click", [])
      @web.undef()
    }),
  ])
}

///|
pub fn lesson_receiver_browser() -> V {
  @web.global("globalThis")
}

///|
pub fn lesson_receive_task_on(browser : V) -> V {
  @web.create("Promise", [
    v(fn(resolve : V) -> V {
      let params : V = @web.create("URLSearchParams", [
        @web.get(@web.get(browser, "location"), "search"),
      ])
      let nonce : V = @web.call(params, "get", [v("proj_lesson_nonce")])
      let source : V = @web.call(params, "get", [v("proj_lesson_source")])
      let mut origin : V = @web.undef()
      try
        @web.checked(() => {
          let url : V = @web.create("URL", [source])
          if truthy(
              @host.fallback(
                v(
                  !truthy(
                    @web.call(
                      @host.sequence([v("https:"), v("http:")]),
                      "includes",
                      [@web.get(url, "protocol")],
                    ),
                  ),
                ),
                () => v(!@host.same(@web.get(url, "origin"), source)),
              ),
            ) {
            abort(string(@host.invoke(@web.global("Error"), [])))
          }
          origin = @web.get(url, "origin")
          @web.undef()
        })
        |> ignore
      catch {
        _ => {
          @host.invoke(resolve, [v("")]) |> ignore
          return @web.undef()
        }
      }
      if truthy(
          @host.fallback(v(!truthy(nonce)), () => {
            v(!truthy(@web.get(browser, "opener")))
          }),
        ) {
        @host.invoke(resolve, [v("")]) |> ignore
        return @web.undef()
      }
      let opener : V = @web.get(browser, "opener")
      let mut receive : V = @web.undef()
      let mut timer : V = @web.undef()
      let mut ended : V = v(false)
      let finish : V = v(fn(text : V) -> V {
        if truthy(ended) {
          return @web.undef()
        }
        ended = v(true)
        @web.invoke(browser, "clearTimeout", [timer])
        @web.invoke(browser, "removeEventListener", [v("message"), receive])
        @host.invoke(resolve, [text]) |> ignore
        @web.undef()
      })
      receive = v(fn(event : V) -> V {
        if truthy(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  v(!@host.same(@web.get(event, "source"), opener)),
                  () => v(!@host.same(@web.get(event, "origin"), origin)),
                ),
                () => {
                  v(
                    !@host.same(
                      @web.opt(@web.get(event, "data"), "nonce"),
                      nonce,
                    ),
                  )
                },
              ),
              () => {
                v(
                  !@host.same(
                    @web.opt(@web.get(event, "data"), "kind"),
                    v("moonproj.lesson-handoff.v1"),
                  ),
                )
              },
            ),
          ) {
          return @web.undef()
        }
        let text : V = @web.get(@web.get(event, "data"), "payload")
        if truthy(
            @host.then_value(
              v(@host.same(v(@host.type_name(text)), v("string"))),
              () => v(number(@web.get(text, "length")) <= 2097152.0),
            ),
          ) {
          browser.set_with_string(
            "__moonbookRequestedLesson",
            @web.call(@web.global("JSON"), "stringify", [
              @host.coalesce(
                @web.get(@web.get(event, "data"), "selected_lesson"),
                () => @values.absent,
              ),
            ]),
          )
          @host.invoke(finish, [text]) |> ignore
        }
        @web.undef()
      })
      @web.invoke(browser, "addEventListener", [v("message"), receive])
      ({
        timer = @web.call(browser, "setTimeout", [
          v(fn() -> V { @host.invoke(finish, [v("")]) }),
          v(15000),
        ])
        timer
      })
      |> ignore
      @web.invoke(opener, "postMessage", [
        obj([("kind", v("moonbook.lesson-ready.v1")), ("nonce", nonce)]),
        origin,
      ])
      @web.undef()
    }),
  ])
}

///|
pub fn lesson_send_task_readback(text : V) -> V {
  let params : V = @web.create("URLSearchParams", [
    @web.get(@web.global("location"), "search"),
  ])
  let nonce : V = @web.call(params, "get", [v("proj_lesson_nonce")])
  let source : V = @web.call(params, "get", [v("proj_lesson_source")])
  try
    @web.checked(() => {
      let url : V = @web.create("URL", [source])
      if truthy(
          @host.then_value(
            @host.then_value(
              @host.then_value(@web.get(@web.global("window"), "opener"), () =>
                nonce),
              () => {
                @web.call(
                  @host.sequence([v("http:"), v("https:")]),
                  "includes",
                  [@web.get(url, "protocol")],
                )
              },
            ),
            () => v(@host.same(@web.get(url, "origin"), source)),
          ),
        ) {
        @web.invoke(@web.get(@web.global("window"), "opener"), "postMessage", [
          obj([
            ("kind", v("moonbook.lesson-readback.v1")),
            ("nonce", nonce),
            ("payload", text),
          ]),
          @web.get(url, "origin"),
        ])
      }
      @web.undef()
    })
    |> ignore
  catch {
    _ => ()
  }
  @web.undef()
}

///|
pub fn lesson_incoming_origin() -> V {
  return @web.checked(() => {
    let params : V = @web.create("URLSearchParams", [
      @host.fallback(
        @web.opt(@web.get(@web.global("globalThis"), "location"), "search"),
        () => v(""),
      ),
    ])
    let source : V = @web.call(params, "get", [v("proj_lesson_source")])
    let url : V = @web.create("URL", [source])
    return if truthy(
        @host.then_value(
          @host.then_value(@web.call(params, "get", [v("proj_lesson_nonce")]), () => {
            @web.call(@host.sequence([v("http:"), v("https:")]), "includes", [
              @web.get(url, "protocol"),
            ])
          }),
          () => v(@host.same(@web.get(url, "origin"), source)),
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
