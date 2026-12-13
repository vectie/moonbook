///|
pub fn collection_native_wire() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_COLLECTION_WIRE",
      )
      return if truthy(path) {
        @web.wait(() => {
          @web.call(
            @web.call(@web.global("process"), "getBuiltinModule", [
              v("node:fs/promises"),
            ]),
            "readFile",
            [path, v("utf8")],
          )
        })
      } else {
        v("")
      }
    }),
  )
}

///|
pub fn collection_record_receipt(receipt : V, brief : V) -> V {
  v(
    @web.promise(() => {
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      let env : V = @web.get(
        @web.get(@web.global("globalThis"), "process"),
        "env",
      )
      if truthy(@web.get(env, "MOONBOOK_COLLECTION_UI_RECEIPT")) {
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @web.get(env, "MOONBOOK_COLLECTION_UI_RECEIPT"),
            receipt,
          ])
        })
        |> ignore
      }
      if truthy(@web.get(env, "MOONBOOK_COLLECTION_EXPORT")) {
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @web.get(env, "MOONBOOK_COLLECTION_EXPORT"),
            brief,
          ])
        })
        |> ignore
      }
      return v(true)
    }),
  )
}
