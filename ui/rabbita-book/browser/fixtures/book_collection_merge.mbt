///|
pub fn merge_write_evidence(
  current : V,
  incoming : V,
  combined : V,
  brief : V,
  html : V,
) -> V {
  v(
    @web.promise(() => {
      let root : V = @web.get(
        @web.get(@web.global("process"), "env"),
        "MOONBOOK_MERGE_EVIDENCE",
      )
      if !truthy(root) {
        return v(false)
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      for
        element_6647 in @host.entries(
          @web.call(@web.global("Object"), "entries", [
            obj([
              ("current-session.json", current),
              ("incoming-session.json", incoming),
              ("combined-session.json", combined),
              ("combined-brief.md", brief),
              ("combination-preview.html", html),
            ]),
          ]),
        ) {
        let group_6647 : V = element_6647
        let name : V = @web.opt(group_6647, "0")
        let data : V = @web.opt(group_6647, "1")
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
