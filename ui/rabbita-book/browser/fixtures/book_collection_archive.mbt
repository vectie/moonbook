///|
pub fn archive_write_evidence(archive : V, brief : V) -> V {
  v(
    @web.promise(() => {
      let root : V = @web.get(
        @web.get(@web.global("process"), "env"),
        "MOONBOOK_ARCHIVE_EVIDENCE",
      )
      if !truthy(root) {
        fail(string(v("evidence path required")))
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      @web.wait(() => {
        @web.call(fs, "writeFile", [
          @host.combine(root, v("/portable-collection.json")),
          archive,
        ])
      })
      |> ignore
      @web.wait(() => {
        @web.call(fs, "writeFile", [
          @host.combine(root, v("/resumed-brief.md")),
          brief,
        ])
      })
      |> ignore
      return v(true)
    }),
  )
}

///|
pub fn archive_file_capture_start(text : V) -> V {
  @host.put(
    @web.global("globalThis"),
    "__archiveOldDocument",
    @web.get(@web.global("globalThis"), "document"),
  )
  |> ignore
  @host.put(
    @web.global("globalThis"),
    "document",
    obj([
      (
        "createElement",
        v(fn(tag : V) -> V {
          if !@host.same(tag, v("input")) {
            abort("expected file input")
          }
          let mut fixture_input = @web.undef()
          fixture_input = obj([
            (
              "files",
              @host.sequence([
                obj([
                  (
                    "size",
                    @web.get(
                      @web.call(@web.create("TextEncoder", []), "encode", [text]),
                      "length",
                    ),
                  ),
                  (
                    "text",
                    v(fn() -> V { v(@web.immediate(() => { return text })) }),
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

///|
pub fn archive_file_capture_finish() -> V {
  @host.put(
    @web.global("globalThis"),
    "document",
    @web.get(@web.global("globalThis"), "__archiveOldDocument"),
  )
  |> ignore
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__archiveOldDocument"),
  ])
  @web.undef()
}
