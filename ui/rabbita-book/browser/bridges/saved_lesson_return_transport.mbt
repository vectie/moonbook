///|
pub fn lesson_requested_saved_reference() -> V {
  let value : V = @host.fallback(
    @web.get(@web.global("globalThis"), "__moonbookRequestedLesson"),
    () => v(""),
  )
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__moonbookRequestedLesson"),
  ])
  return value
}

///|
pub fn lesson_return_book_origin() -> V {
  @host.fallback(
    @web.opt(@web.get(@web.global("globalThis"), "location"), "origin"),
    () => v(""),
  )
}

///|
pub fn lesson_download_saved_receipt(text : V) -> V {
  let url : V = @web.call(@web.global("URL"), "createObjectURL", [
    @web.create("Blob", [
      @host.sequence([text]),
      obj([("type", v("application/json"))]),
    ]),
  ])
  let a : V = @web.call(@web.global("document"), "createElement", [v("a")])
  a.set_with_string("href", url)
  a.set_with_string("download", v("moonbook-saved-lesson-receipt.json"))
  @web.invoke(a, "click", [])
  @host.invoke(@web.global("setTimeout"), [
    v(fn() -> V { @web.call(@web.global("URL"), "revokeObjectURL", [url]) }),
    v(1000),
  ])
  |> ignore
  @web.undef()
}

///|
pub fn lesson_send_saved_receipt_on(browser : V, text : V) -> V {
  @web.create("Promise", [
    v(fn(resolve : V) -> V {
      let mut nonce : V = @web.undef()
      let mut origin : V = @web.undef()
      let mut opener : V = @web.undef()
      try
        @web.checked(() => {
          let params : V = @web.create("URLSearchParams", [
            @web.get(@web.get(browser, "location"), "search"),
          ])
          nonce = @web.call(params, "get", [v("proj_lesson_nonce")])
          let source : V = @web.call(params, "get", [v("proj_lesson_source")])
          let url : V = @web.create("URL", [source])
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
                          [@web.get(url, "protocol")],
                        ),
                      ),
                    )
                  },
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
          @host.invoke(resolve, [v(false)]) |> ignore
          return @web.undef()
        }
      }
      let mut ended : V = v(false)
      let mut receive : V = @web.undef()
      let mut timer : V = @web.undef()
      let finish : V = v(fn(result : V) -> V {
        if truthy(ended) {
          return @web.undef()
        }
        ended = v(true)
        @web.invoke(browser, "clearTimeout", [timer])
        @web.invoke(browser, "removeEventListener", [v("message"), receive])
        @host.invoke(resolve, [result]) |> ignore
        @web.undef()
      })
      receive = v(fn(event : V) -> V {
        if truthy(
            @host.fallback(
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
                      v("moonproj.saved-lesson-received.v1"),
                    ),
                  )
                },
              ),
              () => {
                v(
                  !@host.same(
                    @web.opt(@web.get(event, "data"), "payload"),
                    text,
                  ),
                )
              },
            ),
          ) {
          return @web.undef()
        }
        @host.invoke(finish, [v(true)]) |> ignore
        @web.undef()
      })
      try
        @web.checked(() => {
          @web.invoke(browser, "addEventListener", [v("message"), receive])
          ({
            timer = @web.call(browser, "setTimeout", [
              v(fn() -> V { @host.invoke(finish, [v(false)]) }),
              v(15000),
            ])
            timer
          })
          |> ignore
          @web.invoke(opener, "postMessage", [
            obj([
              ("kind", v("moonbook.saved-lesson-return.v1")),
              ("nonce", nonce),
              ("payload", text),
            ]),
            origin,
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
