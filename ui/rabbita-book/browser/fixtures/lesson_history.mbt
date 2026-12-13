///|
pub fn history_transport_fixture(response : V) -> V {
  obj([("response", response), ("calls", @host.sequence([]))])
}

///|
pub fn history_transport_send(fixture : V, url : V, body : V) -> V {
  v(
    @web.immediate(() => {
      @web.invoke(@web.get(fixture, "calls"), "push", [
        obj([
          ("url", url),
          ("method", v("POST")),
          ("body", @web.call(@web.global("JSON"), "parse", [body])),
        ]),
      ])
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("ok", v(true)),
          ("status", v(200)),
          ("body", @web.get(fixture, "response")),
        ]),
      ])
    }),
  )
}

///|
pub fn history_transport_calls(fixture : V) -> V {
  @web.call(@web.global("JSON"), "stringify", [@web.get(fixture, "calls")])
}
