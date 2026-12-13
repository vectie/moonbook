///|
pub fn restore_write_evidence(
  before : V,
  restored : V,
  brief : V,
  html : V,
) -> V {
  v(
    @web.promise(() => {
      let root : V = @web.get(
        @web.get(@web.global("process"), "env"),
        "MOONBOOK_RESTORE_EVIDENCE",
      )
      if !truthy(root) {
        return v(false)
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      for
        element_7384 in @host.entries(
          @web.call(@web.global("Object"), "entries", [
            obj([
              ("before-restore.json", before),
              ("restored-session.json", restored),
              ("restored-brief.md", brief),
              ("restore-preview.html", html),
            ]),
          ]),
        ) {
        let group_7384 : V = element_7384
        let name : V = @web.opt(group_7384, "0")
        let data : V = @web.opt(group_7384, "1")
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
