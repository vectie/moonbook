///|
pub fn search_native_wire() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_SEARCH_WIRE",
      )
      return if truthy(path) {
        @web.wait(() => {
          @web.call(
            @web.call(@web.global("process"), "getBuiltinModule", [
              v("node:fs/promises"),
            ]),
            "readFile",
            [path, v("utf8")],
          )
        })
      } else {
        v("")
      }
    }),
  )
}

///|
pub fn search_capture_transport(response : V) -> V {
  obj([("response", response), ("calls", @host.sequence([]))])
}

///|
pub fn search_send_capture(
  fixture : V,
  method_value : V,
  route : V,
  body : V,
) -> V {
  v(
    @web.immediate(() => {
      @web.invoke(@web.get(fixture, "calls"), "push", [
        obj([
          ("method", method_value),
          ("route", route),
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
pub fn search_captured_calls(fixture : V) -> V {
  @web.call(@web.global("JSON"), "stringify", [@web.get(fixture, "calls")])
}

///|
pub fn search_export_capture_start() -> V {
  let state : V = obj([
    ("clipboard", v("")),
    ("blob", @values.absent),
    ("filename", v("")),
    ("click", v(false)),
    (
      "nav",
      @web.call(@web.global("Object"), "getOwnPropertyDescriptor", [
        @web.global("globalThis"),
        v("navigator"),
      ]),
    ),
    ("doc", @web.get(@web.global("globalThis"), "document")),
    ("create", @web.get(@web.global("URL"), "createObjectURL")),
    ("revoke", @web.get(@web.global("URL"), "revokeObjectURL")),
  ])
  @web.call(@web.global("Object"), "defineProperty", [
    @web.global("globalThis"),
    v("navigator"),
    obj([
      ("configurable", v(true)),
      (
        "value",
        obj([
          (
            "clipboard",
            obj([
              (
                "writeText",
                v(fn(text : V) -> V {
                  v(
                    @web.immediate(() => {
                      state.set_with_string("clipboard", text)
                      @web.undef()
                    }),
                  )
                }),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  ])
  |> ignore
  @host.put(
    @web.global("globalThis"),
    "document",
    obj([
      ("body", obj([("appendChild", v(fn() -> V { @web.undef() }))])),
      (
        "createElement",
        v(fn() -> V {
          return @host.setter(
            obj([
              (
                "click",
                v(fn() -> V {
                  state.set_with_string("click", v(true))
                  @web.undef()
                }),
              ),
              ("remove", v(fn() -> V { @web.undef() })),
            ]),
            "download",
            v(fn(value : V) -> V {
              state.set_with_string("filename", value)
              @web.undef()
            }),
          )
        }),
      ),
    ]),
  )
  |> ignore
  @host.put(
    @web.global("URL"),
    "createObjectURL",
    v(fn(blob : V) -> V {
      state.set_with_string("blob", blob)
      return v("blob:captured")
    }),
  )
  |> ignore
  @host.put(
    @web.global("URL"),
    "revokeObjectURL",
    v(fn() -> V { @web.undef() }),
  )
  |> ignore
  return state
}

///|
pub fn search_export_capture_finish(state : V) -> V {
  v(
    @web.promise(() => {
      let result : V = obj([
        ("clipboard", @web.get(state, "clipboard")),
        (
          "download",
          @web.wait(() => @web.call(@web.get(state, "blob"), "text", [])),
        ),
        ("filename", @web.get(state, "filename")),
        ("clicked", @web.get(state, "click")),
      ])
      if truthy(@web.get(state, "nav")) {
        @web.invoke(@web.global("Object"), "defineProperty", [
          @web.global("globalThis"),
          v("navigator"),
          @web.get(state, "nav"),
        ])
      } else {
        @web.invoke(@web.global("Reflect"), "deleteProperty", [
          @web.global("globalThis"),
          v("navigator"),
        ])
      }
      @host.put(@web.global("globalThis"), "document", @web.get(state, "doc"))
      |> ignore
      @host.put(
        @web.global("URL"),
        "createObjectURL",
        @web.get(state, "create"),
      )
      |> ignore
      @host.put(
        @web.global("URL"),
        "revokeObjectURL",
        @web.get(state, "revoke"),
      )
      |> ignore
      let output : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_SEARCH_UI_RECEIPT",
      )
      if truthy(output) {
        @web.wait(() => {
          @web.call(
            @web.call(@web.global("process"), "getBuiltinModule", [
              v("node:fs/promises"),
            ]),
            "writeFile",
            [
              output,
              @web.call(@web.global("JSON"), "stringify", [
                result,
                @values.absent,
                v(2),
              ]),
            ],
          )
        })
        |> ignore
      }
      return @web.call(@web.global("JSON"), "stringify", [result])
    }),
  )
}
