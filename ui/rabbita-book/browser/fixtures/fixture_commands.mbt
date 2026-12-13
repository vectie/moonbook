///|
pub fn fixture_command_dom_begin(load : V, mount : V, on_frame : V) -> V {
  let group_18318 : V = @host.invoke(load, [v("jsdom")])
  let j_s_d_o_m : V = @web.opt(group_18318, "JSDOM")
  let dom : V = j_s_d_o_m.new([
    v("<!doctype html><div id=\"command-fixture\"></div>"),
    obj([("url", v("http://localhost.test/")), ("pretendToBeVisual", v(true))]),
  ])
  let win : V = @web.get(dom, "window")
  let old_window : V = @web.get(@web.global("globalThis"), "window")
  let old_document : V = @web.get(@web.global("globalThis"), "document")
  if truthy(@web.opt(old_window, "EventSource")) {
    win.set_with_string("EventSource", @web.get(old_window, "EventSource"))
  }
  let get : V = @web.call(
    @web.get(@web.get(win, "document"), "getElementById"),
    "bind",
    [@web.get(win, "document")],
  )
  @host.put(
    @web.get(win, "document"),
    "getElementById",
    v(fn(id : V) -> V {
      @host.fallback(
        @host.fallback(@host.invoke(get, [id]), () => {
          @host.optional_method(old_document, "getElementById", [id])
        }),
        () => @values.absent,
      )
    }),
  )
  |> ignore
  let names : V = @host.sequence(
    @host.spread([
      v(
        @web.call(@web.global("Array"), "from", [
          @web.create("Set", [
            @host.sequence(
              @host.spread([
                @host.sequence([v("window")]),
                @host.sequence([v("document")]),
                @host.sequence([v("navigator")]),
                @host.sequence([v("location")]),
                @host.sequence([v("history")]),
                @host.sequence([v("Node")]),
                @host.sequence([v("Element")]),
                @host.sequence([v("HTMLElement")]),
                @host.sequence([v("SVGElement")]),
                @host.sequence([v("Event")]),
                @host.sequence([v("MouseEvent")]),
                @host.sequence([v("KeyboardEvent")]),
                @host.sequence([v("CustomEvent")]),
                @host.sequence([v("Text")]),
                @host.sequence([v("DocumentFragment")]),
                @host.sequence([v("MutationObserver")]),
                @host.sequence([v("requestAnimationFrame")]),
                @host.sequence([v("cancelAnimationFrame")]),
                v(
                  @web.call(@web.global("Array"), "from", [
                    @web.call(
                      @web.call(@web.global("Object"), "getOwnPropertyNames", [
                        win,
                      ]),
                      "filter",
                      [
                        v(fn(n : V) -> V {
                          @web.call(
                            @web.create("RegExp", [
                              v("^(HTML|SVG).+Element$"),
                              v(""),
                            ]),
                            "test",
                            [n],
                          )
                        }),
                      ],
                    ),
                  ]),
                ),
              ]).cast(),
            ),
          ]),
        ]),
      ),
    ]).cast(),
  )
  let previous : V = @web.create("Map", [
    @web.call(names, "map", [
      v(fn(n : V) -> V {
        @host.sequence([
          n,
          @web.call(@web.global("Object"), "getOwnPropertyDescriptor", [
            @web.global("globalThis"),
            n,
          ]),
        ])
      }),
    ]),
  ])
  let old_flush : V = @web.get(
    @web.global("globalThis"),
    "__commandFixtureFlush",
  )
  let queue : V = @host.sequence([])
  let frames : V = @host.sequence([])
  let mut draining : V = v(false)
  @host.put(
    win,
    "queueMicrotask",
    v(fn(f : V) -> V { @web.call(queue, "push", [f]) }),
  )
  |> ignore
  @host.put(
    win,
    "requestAnimationFrame",
    v(fn(f : V) -> V {
      @web.invoke(frames, "push", [f])
      return @web.get(frames, "length")
    }),
  )
  |> ignore
  @host.put(win, "cancelAnimationFrame", v(fn() -> V { @web.undef() }))
  |> ignore
  for n in @host.entries(names) {
    @web.invoke(@web.global("Object"), "defineProperty", [
      @web.global("globalThis"),
      n,
      obj([
        ("configurable", v(true)),
        ("writable", v(true)),
        (
          "value",
          if @host.same(n, v("window")) {
            win
          } else if truthy(
              @host.fallback(v(@host.same(n, v("requestAnimationFrame"))), () => {
                v(@host.same(n, v("cancelAnimationFrame")))
              }),
            ) {
            @web.call(@host.lookup(win, n), "bind", [win])
          } else {
            @host.lookup(win, n)
          },
        ),
      ]),
    ])
  }
  let close : V = v(fn() -> V {
    @web.invoke(@web.get(dom, "window"), "close", [])
    for element_19768 in @host.entries(previous) {
      let group_19768 : V = element_19768
      let n : V = @web.opt(group_19768, "0")
      let d : V = @web.opt(group_19768, "1")
      if truthy(d) {
        @web.invoke(@web.global("Object"), "defineProperty", [
          @web.global("globalThis"),
          n,
          d,
        ])
      } else {
        @web.invoke(@web.global("Reflect"), "deleteProperty", [
          @web.global("globalThis"),
          v(string(n)),
        ])
      }
    }
    if truthy(old_flush) {
      @host.put(@web.global("globalThis"), "__commandFixtureFlush", old_flush)
      |> ignore
    } else {
      @web.invoke(@web.global("Reflect"), "deleteProperty", [
        @web.global("globalThis"),
        v("__commandFixtureFlush"),
      ])
    }
    @web.undef()
  })
  @host.put(
    @web.global("globalThis"),
    "__commandFixtureFlush",
    v(fn() -> V {
      if truthy(draining) {
        return @web.undef()
      }
      draining = v(true)
      let mut steps : V = v(0)
      defer {
        draining = v(false)
      }
      while truthy(
              @host.fallback(@web.get(queue, "length"), () => {
                @web.get(frames, "length")
              }),
            ) {
        if number(
            {
              steps = @host.combine(steps, v(1))
              steps
            },
          ) >
          1000.0 {
          abort("Unbounded fixture command loop")
        }
        while truthy(@web.get(queue, "length")) {
          @host.invoke(@web.call(queue, "shift", []), []) |> ignore
        }
        if truthy(@web.get(frames, "length")) {
          @host.invoke(on_frame, []) |> ignore
          @host.invoke(@web.call(frames, "shift", []), [v(0)]) |> ignore
        }
      }
      @web.undef()
    }),
  )
  |> ignore
  return @web.checked(() => {
    @host.invoke(mount, [v("command-fixture")]) |> ignore
    @web.invoke(@web.global("globalThis"), "__commandFixtureFlush", [])
    return close
  }) catch {
    problem => {
      let e = problem_info(problem)
      @host.invoke(close, []) |> ignore
      abort(string(e))
    }
  }
}

///|
pub fn fixture_command_flush() -> V {
  @web.call(@web.global("globalThis"), "__commandFixtureFlush", [])
}
