///|
pub fn install_live_reload(endpoint : V, notify : V) -> V {
  if @host.same(v(@host.type_name(@web.global("window"))), v("undefined")) {
    return @web.undef()
  }
  let existing : V = @web.get(@web.global("window"), "__moonbookLiveReload")
  if truthy(
      @host.then_value(
        @host.then_value(existing, () => {
          v(@host.same(@web.get(existing, "endpoint"), endpoint))
        }),
        () => endpoint,
      ),
    ) {
    existing.set_with_string("notify", notify)
    return @web.undef()
  }
  @host.put(@web.global("window"), "__moonbookLiveReload", @values.absent)
  |> ignore
  if truthy(@host.then_value(existing, () => @web.get(existing, "source"))) {
    try
      @web.checked(() => {
        @web.invoke(@web.get(existing, "source"), "close", [])
        @web.undef()
      })
      |> ignore
    catch {
      _ => ()
    }
  }
  if truthy(
      @host.fallback(v(!truthy(endpoint)), () => {
        v(!truthy(@web.get(@web.global("window"), "EventSource")))
      }),
    ) {
    return @web.undef()
  }
  let source : V = (
    @web.get(@web.global("window"), "EventSource").new(
      ([endpoint] : FixedArray[V]),
    ) : V)
  let subscription : V = obj([
    ("endpoint", endpoint),
    ("source", source),
    ("notify", notify),
    ("token", @values.absent),
  ])
  @host.put(@web.global("window"), "__moonbookLiveReload", subscription)
  |> ignore
  let changed : V = v(fn(event : V) -> V {
    if !@host.same(
        @web.get(@web.global("window"), "__moonbookLiveReload"),
        subscription,
      ) {
      return @web.undef()
    }
    let token : V = @host.invoke(@web.global("String"), [
      @host.fallback(@web.get(event, "data"), () => v("")),
    ])
    if truthy(
        @host.then_value(token, () => {
          v(@host.same(token, @web.get(subscription, "token")))
        }),
      ) {
      return @web.undef()
    }
    subscription.set_with_string("token", token)
    @web.invoke(subscription, "notify", [])
    @web.undef()
  })
  @web.invoke(source, "addEventListener", [v("reload"), changed])
  @web.invoke(source, "addEventListener", [v("ready"), changed])
  @host.put(source, "onerror", v(fn() -> V { @web.undef() })) |> ignore
  @web.undef()
}
