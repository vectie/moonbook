///|
pub fn find_write_evidence(before : V, html : V, restored : V, brief : V) -> V {
  v(
    @web.promise(() => {
      let root : V = @web.get(
        @web.get(@web.global("process"), "env"),
        "MOONBOOK_FIND_EVIDENCE",
      )
      if !truthy(root) {
        return v(false)
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      for
        element_3196 in @host.entries(
          @web.call(@web.global("Object"), "entries", [
            obj([
              ("collection.json", before),
              ("matching-history.html", html),
              ("recovered-collection.json", restored),
              ("recovered-brief.md", brief),
            ]),
          ]),
        ) {
        let group_3196 : V = element_3196
        let name : V = @web.opt(group_3196, "0")
        let data : V = @web.opt(group_3196, "1")
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @host.combine(@host.combine(root, v("/")), name),
            data,
          ])
        })
        |> ignore
      }
      return v(true)
    }),
  )
}
