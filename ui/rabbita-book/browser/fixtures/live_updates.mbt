///|
pub fn live_test_event_source(install : V, notify : V) -> V {
  let had_window : V = @web.call(
    @web.get(@web.get(@web.global("Object"), "prototype"), "hasOwnProperty"),
    "call",
    [@web.global("globalThis"), v("window")],
  )
  let previous : V = @web.get(@web.global("globalThis"), "window")
  let sources : V = @host.sequence([])
  let mut reloads : V = v(0)
  let mut old_callback : V = v(0)
  let mut current_callback : V = v(0)
  let fake_event_source = event_source_factory(sources, true)
  @host.put(
    @web.global("globalThis"),
    "window",
    obj([
      ("EventSource", fake_event_source),
      (
        "location",
        obj([
          (
            "reload",
            v(fn() -> V {
              reloads = @host.combine(reloads, v(1))
              @web.undef()
            }),
          ),
        ]),
      ),
    ]),
  )
  |> ignore
  defer (if truthy(had_window) {
    @host.put(@web.global("globalThis"), "window", previous) |> ignore
  } else {
    @web.invoke(@web.global("Reflect"), "deleteProperty", [
      @web.global("globalThis"),
      v("window"),
    ])
  })
  @host.invoke(install, [
    v("/events"),
    v(fn() -> V {
      old_callback = @host.combine(old_callback, v(1))
      @web.undef()
    }),
  ])
  |> ignore
  @host.invoke(install, [
    v("/events"),
    v(fn() -> V {
      current_callback = @host.combine(current_callback, v(1))
      @host.invoke(notify, []) |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  let source : V = @host.lookup(sources, v(0))
  @web.invoke(source, "emit", [v("ready"), v("a")])
  @web.invoke(source, "emit", [v("reload"), v("a")])
  @web.invoke(source, "emit", [v("reload"), v("b")])
  @web.invoke(source, "onerror", [])
  @web.invoke(source, "emit", [v("ready"), v("c")])
  @web.invoke(source, "emit", [v("ready"), v("c")])
  @host.invoke(install, [
    v("/replacement"),
    v(fn() -> V {
      current_callback = @host.combine(current_callback, v(1))
      @host.invoke(notify, []) |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.invoke(source, "emit", [v("reload"), v("late-from-closed")])
  @web.invoke(@host.lookup(sources, v(1)), "emit", [v("reload"), v("d")])
  @host.invoke(install, [
    v(""),
    v(fn() -> V {
      old_callback = @host.combine(old_callback, v(1))
      @web.undef()
    }),
  ])
  |> ignore
  @web.invoke(@host.lookup(sources, v(1)), "emit", [
    v("reload"),
    v("late-after-static"),
  ])
  return @web.call(
    @host.sequence([
      @web.get(sources, "length"),
      @web.get(@web.get(@web.get(source, "listeners"), "reload"), "length"),
      @web.get(@web.get(@web.get(source, "listeners"), "ready"), "length"),
      @web.get(source, "closed"),
      @web.get(@host.lookup(sources, v(1)), "closed"),
      old_callback,
      current_callback,
      reloads,
      v(
        @host.same(
          @web.get(@web.global("window"), "__moonbookLiveReload"),
          @values.absent,
        ),
      ),
    ]),
    "join",
    [v(",")],
  )
}
