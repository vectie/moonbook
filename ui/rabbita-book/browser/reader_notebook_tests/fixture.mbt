///|
fn boot(input : V) -> V {
  let options = @host.default_value(input, () => obj([]))
  let store = @host.default_value(@web.get(options, "store"), () => {
    @web.create("Map", [])
  })
  let href = @host.default_value(@web.get(options, "href"), () => {
    v("https://example.test/library/aurora/__moonbook/notebook.html")
  })
  let payload = @host.default_value(@web.get(options, "payload"), () => data)
  let ids = @web.create("Map", [])
  for
    key in [
      "notebook-selected-review", "notebook-selected-preview", "notebook-selected-items",
      "notebook-selected-count", "notebook-selected-message", "notebook-selected-all",
      "notebook-selected-none", "notebook-selected-markdown", "notebook-selected-archive",
      "notebook-selected-cancel", "notebook-archive-items", "notebook-archive-selection",
      "notebook-archive-all", "notebook-archive-none", "notebook-recovery-source",
      "notebook-recovery-target", "notebook-recovery-review", "notebook-recovery-message",
      "notebook-recovery-preview", "notebook-recovery-summary", "notebook-recovery-original",
      "notebook-recovery-current", "notebook-recovery-mode", "notebook-recovery-result",
      "notebook-recovery-apply", "notebook-recovery-cancel", "notebook-progress-export",
      "notebook-progress-file", "notebook-progress-preview", "notebook-progress-summary",
      "notebook-progress-items", "notebook-progress-position", "notebook-progress-apply",
      "notebook-progress-cancel", "notebook-progress-message", "notebook-progress-status",
      "notebook-read-toggle", "notebook-next-unread", "notebook-resume", "notebook-query",
      "notebook-filter", "notebook-query-clear", "notebook-matches", "notebook-matches-status",
      "notebook-data", "notebook-chapters", "notebook-note", "notebook-status", "notebook-save",
      "notebook-export", "notebook-open", "notebook-archive-export", "notebook-archive-file",
      "notebook-archive-preview", "notebook-archive-summary", "notebook-archive-conflicts",
      "notebook-archive-apply", "notebook-archive-cancel",
    ] {
    @web.invoke(ids, "set", [v(key), @testkit.element(key)])
  }
  fn node(name : String) -> V {
    @web.call(ids, "get", [v("notebook-" + name)])
  }
  node("data").set_with_string("textContent", @testkit.stringify(payload))
  let downloads = @host.sequence([])
  let revoked = @host.sequence([])
  let writes = @host.sequence([])
  let window_events = @web.create("Map", [])
  let url = @web.call(@web.global("URL"), "bind", [@values.absent])
  url.set_with_string("createObjectURL", (blob : V) => {
    @web.invoke(downloads, "push", [blob])
    "blob:reading-notes"
  })
  url.set_with_string("revokeObjectURL", (key : V) => {
    @web.invoke(revoked, "push", [key])
  })
  let body = @testkit.element("body")
  let document = obj([
    ("getElementById", v((id : V) => @web.call(ids, "get", [id]))),
    ("createElement", v((key : String) => @testkit.element(key))),
    ("body", body),
  ])
  let storage = obj([
    (
      "getItem",
      v((key : V) => {
        if truthy(@web.get(options, "failRead")) {
          abort("denied")
        }
        @host.coalesce(@web.call(store, "get", [key]), () => @values.absent)
      }),
    ),
    (
      "setItem",
      v((key : V, value : V) => {
        if truthy(@web.get(options, "failWrite")) {
          abort("quota")
        }
        @web.invoke(writes, "push", [@host.sequence([key, value])])
        @web.invoke(store, "set", [key, value])
      }),
    ),
  ])
  let window = obj([
    (
      "addEventListener",
      v((name : V, listener : V) => {
        let previous = @web.call(window_events, "get", [name])
        @web.invoke(window_events, "set", [
          name,
          v((event : V) => {
            @host.optional_invoke(previous, [event]) |> ignore
            @host.invoke(listener, [event]) |> ignore
          }),
        ])
      }),
    ),
  ])
  @web.invoke(vm, "runInNewContext", [
    script,
    obj([
      ("document", document),
      ("window", window),
      ("location", obj([("href", href)])),
      ("URL", url),
      ("Blob", @web.global("Blob")),
      ("localStorage", storage),
      ("setTimeout", v((callback : V) => @host.invoke(callback, []))),
    ]),
    obj([("timeout", v(1000))]),
  ])
  let edit = (text : V) => {
    node("note").set_with_string("value", text)
    @web.invoke(node("note"), "fire", [v("input")])
  }
  let select = (path : V) => {
    node("chapters").set_with_string("value", path)
    @web.invoke(node("chapters"), "fire", [v("change")])
  }
  let read = (text : V, extra : V) => {
    let file = @host.merge([
      obj([
        ("size", @web.call(@web.global("Buffer"), "byteLength", [text])),
        ("text", v(() => @web.call(@web.global("Promise"), "resolve", [text]))),
      ]),
      extra,
    ])
    node("archive-file").set_with_string("files", @host.sequence([file]))
    @web.call(node("archive-file"), "fire", [v("change")])
  }
  let choices = () => {
    let fields = @host.entries(@web.get(node("archive-conflicts"), "children"))
    @values.array(
      fields.map(field => {
        @testkit.get(
          @web.call(@web.get(field, "children"), "at", [v(-1)]),
          "children.0",
        )
      }),
    )
  }
  obj([
    ("ids", ids),
    ("store", store),
    ("downloads", downloads),
    ("body", body),
    ("revoked", revoked),
    ("writes", writes),
    ("windowEvents", window_events),
    ("edit", v(edit)),
    ("save", v(() => @web.invoke(node("save"), "click", []))),
    ("select", v(select)),
    (
      "archive",
      v(() => {
        @web.invoke(node("archive-export"), "click", [])
        @host.optional_method(@web.call(downloads, "at", [v(-1)]), "text", [])
      }),
    ),
    ("import", v(read)),
    ("apply", v(() => @web.invoke(node("archive-apply"), "click", []))),
    ("cancel", v(() => @web.invoke(node("archive-cancel"), "click", []))),
    ("choices", v(choices)),
    (
      "export",
      v(() => {
        @web.invoke(node("export"), "click", [])
        @web.call(@web.call(downloads, "at", [v(-1)]), "text", [])
      }),
    ),
  ])
}
