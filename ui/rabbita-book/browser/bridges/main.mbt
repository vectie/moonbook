///|
pub fn bookkeeper_nonce() -> V {
  let id : V = @host.fallback(
    @host.optional_method(
      @web.get(@web.global("globalThis"), "crypto"),
      "randomUUID",
      [],
    ),
    () => {
      v(
        string(@web.call(@web.global("Date"), "now", [])) +
        "-" +
        string(
          @web.call(
            @web.call(
              @web.call(@web.global("Math"), "random", []),
              "toString",
              [v(16)],
            ),
            "slice",
            [v(2)],
          ),
        ),
      )
    },
  )
  return id
}

///|
pub fn bookkeeper_unix_seconds() -> V {
  @web.call(@web.global("Math"), "floor", [
    v(number(@web.call(@web.global("Date"), "now", [])) / 1000.0),
  ])
}

///|
pub fn post_bookkeeper_json(url : V, body : V) -> V {
  v(
    @web.promise(() => {
      try {
        let response : V = @web.wait(() => {
          @host.invoke(@web.global("fetch"), [
            url,
            obj([
              ("method", v("POST")),
              ("headers", obj([("Content-Type", v("application/json"))])),
              ("body", body),
            ]),
          ])
        })
        return @web.call(@web.global("JSON"), "stringify", [
          obj([
            ("ok", @web.get(response, "ok")),
            ("status", @web.get(response, "status")),
            ("body", @web.wait(() => @web.call(response, "text", []))),
          ]),
        ])
      } catch {
        problem => {
          let error = problem_info(problem)
          return @web.call(@web.global("JSON"), "stringify", [
            obj([
              ("ok", v(false)),
              ("status", v(0)),
              ("body", v("")),
              ("error", v(string(error))),
            ]),
          ])
        }
      }
    }),
  )
}
