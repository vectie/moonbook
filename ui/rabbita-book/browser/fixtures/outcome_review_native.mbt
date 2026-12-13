///|
pub fn outcome_native_fixture_read() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_OUTCOME_UI_FIXTURE",
      )
      if !truthy(path) {
        return v("")
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      return @web.wait(() => @web.call(fs, "readFile", [path, v("utf8")]))
    }),
  )
}

///|
pub fn outcome_native_fixture_install(text : V, ui_state : V) -> V {
  let wire : V = @web.call(@web.global("JSON"), "parse", [text])
  let state : V = obj([
    ("oldFetch", @web.get(@web.global("globalThis"), "fetch")),
    ("requests", @host.sequence([])),
    ("continued", v(false)),
  ])
  @host.put(@web.global("globalThis"), "__bookOutcomeWire", state) |> ignore
  @host.put(
    @web.global("globalThis"),
    "fetch",
    v(fn(url : V, arg_1 : V) -> V {
      v(
        @web.promise(() => {
          let options : V = @host.default_value(arg_1, () => obj([]))
          @web.invoke(@web.get(state, "requests"), "push", [
            obj([
              ("url", url),
              (
                "method",
                @host.fallback(@web.get(options, "method"), () => v("GET")),
              ),
              (
                "body",
                if truthy(@web.get(options, "body")) {
                  @web.call(@web.global("JSON"), "parse", [
                    @web.get(options, "body"),
                  ])
                } else {
                  @values.absent
                },
              ),
            ]),
          ])
          let mut value : V = @web.undef()
          if @host.same(url, v("/api/bookkeeper/lessons/outcome-import")) {
            value = @web.get(wire, "imported")
          } else if @host.same(
              url,
              v("/api/bookkeeper/lessons/outcome-continue"),
            ) {
            state.set_with_string("continued", v(true))
            value = @web.get(wire, "continued")
          } else if @host.same(url, v("/api/bookkeeper/lessons/task-handoff")) {
            value = if truthy(@web.get(state, "continued")) {
              @web.get(wire, "reviewed")
            } else {
              @web.get(wire, "ready_to_continue")
            }
          } else if @host.same(url, v("/api/bookkeeper/state")) {
            value = @web.get(wire, "snapshot")
          } else if @host.same(url, v("/api/bookkeeper/authorities")) {
            value = obj([
              ("contract_version", v("moonbook.bookkeeper.authority.v1")),
              ("grants", @host.sequence([])),
            ])
          } else if @host.same(url, v("./moonbook-ui-state.json")) {
            value = @web.call(@web.global("JSON"), "parse", [ui_state])
          } else {
            fail(string(@host.combine(v("Unexpected request "), url)))
          }
          return obj([
            ("ok", v(true)),
            ("status", v(200)),
            (
              "text",
              v(fn() -> V {
                v(
                  @web.promise(() => {
                    @web.call(@web.global("JSON"), "stringify", [value])
                  }),
                )
              }),
            ),
          ])
        }),
      )
    }),
  )
  |> ignore
  @web.undef()
}

///|
pub fn outcome_native_fixture_restore() -> V {
  @host.put(
    @web.global("globalThis"),
    "fetch",
    @web.get(
      @web.get(@web.global("globalThis"), "__bookOutcomeWire"),
      "oldFetch",
    ),
  )
  |> ignore
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__bookOutcomeWire"),
  ])
  @web.undef()
}

///|
pub fn outcome_native_fixture_tick() -> V {
  @web.create("Promise", [
    v(fn(resolve : V) -> V {
      @host.invoke(@web.global("setTimeout"), [resolve, v(0)])
    }),
  ])
}

///|
pub fn outcome_native_fixture_requests() -> V {
  let requests : V = @web.get(
    @web.get(@web.global("globalThis"), "__bookOutcomeWire"),
    "requests",
  )
  return @web.call(@web.global("JSON"), "stringify", [
    obj([
      (
        "import_request",
        @web.opt(
          @web.call(requests, "find", [
            v(fn(r : V) -> V {
              v(
                @host.same(
                  @web.get(r, "url"),
                  v("/api/bookkeeper/lessons/outcome-import"),
                ),
              )
            }),
          ]),
          "body",
        ),
      ),
      (
        "continue_request",
        @web.opt(
          @web.call(requests, "find", [
            v(fn(r : V) -> V {
              v(
                @host.same(
                  @web.get(r, "url"),
                  v("/api/bookkeeper/lessons/outcome-continue"),
                ),
              )
            }),
          ]),
          "body",
        ),
      ),
      ("requests", requests),
    ]),
  ])
}

///|
pub fn outcome_native_fixture_write(text : V) -> V {
  v(
    @web.promise(() => {
      let output : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_OUTCOME_UI_REQUESTS",
      )
      if !truthy(output) {
        return @web.undef()
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      @web.wait(() => @web.call(fs, "writeFile", [output, text])) |> ignore
      @web.undef()
    }),
  )
}
