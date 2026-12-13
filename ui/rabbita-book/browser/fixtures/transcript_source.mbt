///|
pub fn transcript_source_wire() -> V {
  v(
    @web.promise(() => {
      let dir : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_TRANSCRIPT_EVIDENCE",
      )
      return if truthy(dir) {
        @web.wait(() => {
          @web.call(
            @web.call(@web.global("process"), "getBuiltinModule", [
              v("node:fs/promises"),
            ]),
            "readFile",
            [@host.combine(dir, v("/transcript-http-wire.json")), v("utf8")],
          )
        })
      } else {
        v("")
      }
    }),
  )
}

///|
pub fn transcript_source_save(brief : V, archive : V) -> V {
  v(
    @web.promise(() => {
      let dir : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_TRANSCRIPT_EVIDENCE",
      )
      if truthy(dir) {
        let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
          v("node:fs/promises"),
        ])
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @host.combine(dir, v("/transcript-research-brief.md")),
            brief,
          ])
        })
        |> ignore
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @host.combine(dir, v("/transcript-collection.json")),
            archive,
          ])
        })
        |> ignore
      }
      return v(true)
    }),
  )
}
