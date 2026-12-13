///|
pub fn product_outcome_pick_file() -> V {
  @web.create("Promise", [
    v(fn(resolve : V, reject : V) -> V {
      let input : V = @web.call(@web.global("document"), "createElement", [
        v("input"),
      ])
      input.set_with_string("type", v("file"))
      input.set_with_string("accept", v("application/json,.json"))
      @host.put(
        input,
        "onchange",
        v(fn() -> V {
          v(
            @web.promise(() => {
              try {
                let f : V = @host.lookup(@web.get(input, "files"), v(0))
                @host.invoke(resolve, [
                  if truthy(
                      @host.then_value(f, () => {
                        v(number(@web.get(f, "size")) <= 16777216.0)
                      }),
                    ) {
                    @web.wait(() => @web.call(f, "text", []))
                  } else {
                    v("")
                  },
                ])
                |> ignore
              } catch {
                problem => {
                  let error = problem_info(problem)
                  @host.invoke(reject, [error]) |> ignore
                }
              }
              @web.undef()
            }),
          )
        }),
      )
      |> ignore
      @host.put(
        input,
        "oncancel",
        v(fn() -> V { @host.invoke(resolve, [v("")]) }),
      )
      |> ignore
      @web.invoke(input, "click", [])
      @web.undef()
    }),
  ])
}

///|
pub fn product_outcome_download(text : V, name : V) -> V {
  let url : V = @web.call(@web.global("URL"), "createObjectURL", [
    @web.create("Blob", [
      @host.sequence([text]),
      obj([("type", v("application/json"))]),
    ]),
  ])
  let a : V = @web.call(@web.global("document"), "createElement", [v("a")])
  a.set_with_string("href", url)
  a.set_with_string("download", name)
  @web.invoke(a, "click", [])
  @host.invoke(@web.global("setTimeout"), [
    v(fn() -> V { @web.call(@web.global("URL"), "revokeObjectURL", [url]) }),
    v(1000),
  ])
  |> ignore
  @web.undef()
}
