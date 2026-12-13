///|
pub fn product_test_picker_failure(restore : V) -> V {
  if truthy(restore) {
    @host.put(
      @web.global("globalThis"),
      "document",
      @web.get(@web.global("globalThis"), "__productPickerDocument"),
    )
    |> ignore
    @web.invoke(@web.global("Reflect"), "deleteProperty", [
      @web.global("globalThis"),
      v("__productPickerDocument"),
    ])
    return @web.undef()
  }
  @host.put(
    @web.global("globalThis"),
    "__productPickerDocument",
    @web.get(@web.global("globalThis"), "document"),
  )
  |> ignore
  @host.put(
    @web.global("globalThis"),
    "document",
    obj([
      (
        "createElement",
        v(fn() -> V {
          let mut fixture_input = @web.undef()
          fixture_input = obj([
            (
              "files",
              @host.sequence([
                obj([
                  ("size", v(10)),
                  (
                    "text",
                    v(fn() -> V {
                      v(
                        @web.promise(() => {
                          fail(string(v("fixture file became unreadable")))
                        }),
                      )
                    }),
                  ),
                ]),
              ]),
            ),
            (
              "click",
              v(fn() -> V {
                @host.invoke(@web.global("queueMicrotask"), [
                  v(fn() -> V { @web.call(fixture_input, "onchange", []) }),
                ])
                |> ignore
                @web.undef()
              }),
            ),
          ])
          fixture_input
        }),
      ),
    ]),
  )
  |> ignore
  @web.undef()
}
