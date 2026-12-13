///|
pub fn retained_native_wire() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_RETAINED_WIRE",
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
pub fn retained_native_binary_wire() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_RETAINED_BINARY_WIRE",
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
pub fn retained_export_finish(state : V, suffix : V) -> V {
  v(
    @web.promise(() => {
      let bytes : V = @web.create("Uint8Array", [
        @web.wait(() => @web.call(@web.get(state, "blob"), "arrayBuffer", [])),
      ])
      let result : V = obj([
        (
          "base64",
          @host.invoke(@web.global("btoa"), [
            @web.call(
              @web.call(@web.global("Array"), "from", [
                bytes,
                v(fn(b : V) -> V {
                  @web.call(@web.global("String"), "fromCharCode", [b])
                }),
              ]),
              "join",
              [v("")],
            ),
          ]),
        ),
        ("size", @web.get(bytes, "length")),
        ("filename", @web.get(state, "filename")),
        ("clicked", @web.get(state, "click")),
        ("type", @web.get(@web.get(state, "blob"), "type")),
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
        "MOONBOOK_RETAINED_UI_RECEIPT",
      )
      if truthy(output) {
        @web.wait(() => {
          @web.call(
            @web.call(@web.global("process"), "getBuiltinModule", [
              v("node:fs/promises"),
            ]),
            "writeFile",
            [
              @host.combine(output, suffix),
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
