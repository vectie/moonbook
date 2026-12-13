///|
pub fn saved_return_test_ack(
  b : V,
  origin : V,
  correct : V,
  nonce : V,
  text : V,
) -> V {
  @host.optional_method(b, "listener", [
    obj([
      ("origin", origin),
      ("source", if truthy(correct) { @web.get(b, "opener") } else { obj([]) }),
      (
        "data",
        obj([
          ("kind", v("moonproj.saved-lesson-received.v1")),
          ("nonce", nonce),
          ("payload", text),
        ]),
      ),
    ]),
  ])
}

///|
pub fn saved_return_test_expire(b : V) -> V {
  @host.optional_method(b, "timer", [])
}

///|
pub fn saved_return_test_closed(b : V) -> V {
  @host.put(@web.get(b, "opener"), "closed", v(true))
}

///|
pub fn saved_return_native_fixture() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONPROJ_LESSON_FIXTURE_OUTPUT",
      )
      if !truthy(path) {
        return v("")
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      return @web.wait(() => {
        @web.call(fs, "readFile", [
          @host.combine(path, v(".saved-retained.json")),
          v("utf8"),
        ])
      })
    }),
  )
}

///|
pub fn saved_return_write_fixture(text : V) -> V {
  v(
    @web.promise(() => {
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      @web.wait(() => {
        @web.call(fs, "writeFile", [
          @host.combine(
            @web.get(
              @web.get(@web.global("process"), "env"),
              "MOONPROJ_LESSON_FIXTURE_OUTPUT",
            ),
            v(".saved-return-ui.json"),
          ),
          text,
        ])
      })
      |> ignore
      @web.undef()
    }),
  )
}
