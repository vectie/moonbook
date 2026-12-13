///|
pub fn book_collection_archive_download(text : V) -> V {
  v(
    @web.immediate(() => {
      let blob : V = @web.create("Blob", [
        @host.sequence([text]),
        obj([("type", v("application/json;charset=utf-8"))]),
      ])
      download_blob(blob, v("moonbook-research-collection.json"))
      return v(
        "Collection JSON download requested. Keep it to resume your notes and snapshots later.",
      )
    }),
  )
}

///|
pub fn book_collection_archive_open() -> V {
  @web.create("Promise", [
    v(fn(resolve : V, reject : V) -> V {
      let input : V = @web.call(@web.global("document"), "createElement", [
        v("input"),
      ])
      input.set_with_string("type", v("file"))
      input.set_with_string("accept", v(".json,application/json"))
      let mut done : V = v(false)
      let mut timer : V = @web.undef()
      let finish : V = v(fn(text : V, error : V) -> V {
        if truthy(done) {
          return @web.undef()
        }
        done = v(true)
        @host.invoke(@web.global("clearTimeout"), [timer]) |> ignore
        (if truthy(error) {
          @host.invoke(reject, [error])
        } else {
          @host.invoke(resolve, [text])
        })
        |> ignore
        @web.undef()
      })
      timer = @host.invoke(@web.global("setTimeout"), [
        v(fn() -> V { @host.invoke(finish, [v("")]) }),
        v(120000),
      ])
      @host.put(
        input,
        "oncancel",
        v(fn() -> V { @host.invoke(finish, [v("")]) }),
      )
      |> ignore
      @host.put(
        input,
        "onchange",
        v(fn() -> V {
          v(
            @web.promise(() => {
              try {
                let file : V = @host.lookup(@web.get(input, "files"), v(0))
                if !truthy(file) {
                  @host.invoke(finish, [v("")]) |> ignore
                  return @web.undef()
                }
                if number(@web.get(file, "size")) > 16777216.0 {
                  @host.invoke(finish, [
                    v(""),
                    @web.create("Error", [v("File too large")]),
                  ])
                  |> ignore
                  return @web.undef()
                }
                @host.invoke(finish, [
                  @web.wait(() => @web.call(file, "text", [])),
                ])
                |> ignore
              } catch {
                problem => {
                  let error = problem_info(problem)
                  @host.invoke(finish, [v(""), error]) |> ignore
                }
              }
              @web.undef()
            }),
          )
        }),
      )
      |> ignore
      @web.invoke(input, "click", [])
      @web.undef()
    }),
  ])
}
