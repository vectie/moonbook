///|
pub fn install_lesson_transport_fixture(response : V) -> V {
  @host.put(@web.global("globalThis"), "__lessonCalls", @host.sequence([]))
  |> ignore
  @host.put(@web.global("globalThis"), "__lessonResponse", response) |> ignore
  @web.undef()
}

///|
pub fn restore_lesson_transport_fixture() -> V {
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__lessonResponse"),
  ])
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__lessonCalls"),
  ])
  @web.undef()
}

///|
pub fn lesson_fixture_send(url : V, body : V) -> V {
  v(
    @web.immediate(() => {
      @web.invoke(
        @web.get(@web.global("globalThis"), "__lessonCalls"),
        "push",
        [
          obj([
            ("url", url),
            ("method", v("POST")),
            ("body", @web.call(@web.global("JSON"), "parse", [body])),
          ]),
        ],
      )
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("ok", v(true)),
          ("status", v(200)),
          ("body", @web.get(@web.global("globalThis"), "__lessonResponse")),
        ]),
      ])
    }),
  )
}

///|
pub fn lesson_transport_calls() -> V {
  @web.call(@web.global("JSON"), "stringify", [
    @web.get(@web.global("globalThis"), "__lessonCalls"),
  ])
}
