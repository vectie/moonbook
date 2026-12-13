///|
pub fn refresh_write_evidence(archive : V, brief : V, html : V) -> V {
  v(
    @web.promise(() => {
      let root : V = @web.get(
        @web.get(@web.global("process"), "env"),
        "MOONBOOK_REFRESH_EVIDENCE",
      )
      if !truthy(root) {
        return v(false)
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      @web.wait(() => {
        @web.call(fs, "writeFile", [
          @host.combine(root, v("/refreshed-collection.json")),
          archive,
        ])
      })
      |> ignore
      @web.wait(() => {
        @web.call(fs, "writeFile", [
          @host.combine(root, v("/refreshed-brief.md")),
          brief,
        ])
      })
      |> ignore
      @web.wait(() => {
        @web.call(fs, "writeFile", [
          @host.combine(root, v("/refreshed-comparison.html")),
          html,
        ])
      })
      |> ignore
      return v(true)
    }),
  )
}
