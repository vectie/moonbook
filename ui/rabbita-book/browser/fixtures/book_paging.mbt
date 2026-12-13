///|
pub fn paging_native_wire() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_PAGING_WIRE",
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
pub fn paging_record_receipt(text : V) -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_PAGING_UI_RECEIPT",
      )
      if truthy(path) {
        @web.wait(() => {
          @web.call(
            @web.call(@web.global("process"), "getBuiltinModule", [
              v("node:fs/promises"),
            ]),
            "writeFile",
            [path, text],
          )
        })
        |> ignore
      }
      return v(true)
    }),
  )
}

///|
pub fn paging_export_capture_finish(state : V) -> V {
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
      return @web.call(@web.global("JSON"), "stringify", [result])
    }),
  )
}
