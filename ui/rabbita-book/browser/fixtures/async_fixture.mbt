///|
pub fn book_async_fixture_ticket() -> V {
  let key : V = v("__moonbookAsyncFixtureQueue")
  let queue : V = @host.fallback(@host.lookup(@web.global("globalThis"), key), () => {
    @host.put(
      @web.global("globalThis"),
      string(key),
      obj([
        ("tail", @web.call(@web.global("Promise"), "resolve", [])),
        ("registered", v(0)),
        ("completed", v(0)),
      ]),
    )
  })
  let ready : V = @web.get(queue, "tail")
  let mut release : V = @web.undef()
  @host.put(
    queue,
    "tail",
    @web.create("Promise", [
      v(fn(resolve : V) -> V {
        release = resolve
        @web.undef()
      }),
    ]),
  )
  |> ignore
  ({
    let prior = @web.get(queue, "registered")
    @host.put(
      queue,
      "registered",
      @host.combine(@web.get(queue, "registered"), v(1)),
    )
    |> ignore
    prior
  })
  |> ignore
  let mut released : V = v(false)
  return obj([
    ("ready", ready),
    (
      "release",
      v(fn() -> V {
        if truthy(released) {
          abort("Async fixture released twice")
        }
        released = v(true)
        ({
          let prior = @web.get(queue, "completed")
          @host.put(
            queue,
            "completed",
            @host.combine(@web.get(queue, "completed"), v(1)),
          )
          |> ignore
          prior
        })
        |> ignore
        @host.invoke(release, []) |> ignore
        if @host.same(
            @web.get(queue, "completed"),
            @web.get(queue, "registered"),
          ) {
          @web.invoke(@web.global("console"), "log", [
            @host.combine(
              v("BOOK_ASYNC_TESTS_COMPLETE="),
              @web.call(@web.global("JSON"), "stringify", [
                obj([
                  ("registered", @web.get(queue, "registered")),
                  ("completed", @web.get(queue, "completed")),
                ]),
              ]),
            ),
          ])
          @web.invoke(@web.global("Reflect"), "deleteProperty", [
            @web.global("globalThis"),
            v(string(key)),
          ])
        }
        @web.undef()
      }),
    ),
  ])
}

///|
pub fn ticket_ready(ticket : V) -> V {
  @web.get(ticket, "ready")
}

///|
pub fn ticket_release(ticket : V) -> V {
  @web.call(ticket, "release", [])
}
