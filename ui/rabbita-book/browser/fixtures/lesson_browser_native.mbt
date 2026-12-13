///|
pub fn browser_native_wire_read() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_BROWSER_WIRE",
      )
      if !truthy(path) {
        return v("")
      }
      return @web.wait(() => {
        @web.call(
          @web.call(@web.global("process"), "getBuiltinModule", [
            v("node:fs/promises"),
          ]),
          "readFile",
          [path, v("utf8")],
        )
      })
    }),
  )
}
