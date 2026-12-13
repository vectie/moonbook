///|
pub fn html_brief_structure(html : V, count : V) -> V {
  let ids : V = @web.call(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(html, "matchAll", [
              @web.create("RegExp", [v("\\bid=\"([^\"]*)\""), v("g")]),
            ]),
          ]),
        ),
      ]).cast(),
    ),
    "map",
    [v(fn(m : V) -> V { @host.lookup(m, v(1)) })],
  )
  let hrefs : V = @web.call(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(html, "matchAll", [
              @web.create("RegExp", [v("\\bhref=\"([^\"]*)\""), v("g")]),
            ]),
          ]),
        ),
      ]).cast(),
    ),
    "map",
    [v(fn(m : V) -> V { @host.lookup(m, v(1)) })],
  )
  let tags : V = @web.call(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(html, "matchAll", [
              @web.create("RegExp", [
                v("<\\/?([a-zA-Z][a-zA-Z0-9]*)\\b"),
                v("g"),
              ]),
            ]),
          ]),
        ),
      ]).cast(),
    ),
    "map",
    [v(fn(m : V) -> V { @web.call(@host.lookup(m, v(1)), "toLowerCase", []) })],
  )
  let allowed : V = @web.create("Set", [
    @host.sequence([
      v("html"),
      v("head"),
      v("meta"),
      v("title"),
      v("style"),
      v("body"),
      v("main"),
      v("header"),
      v("p"),
      v("h1"),
      v("h2"),
      v("h3"),
      v("section"),
      v("div"),
      v("nav"),
      v("ol"),
      v("li"),
      v("a"),
      v("article"),
      v("dl"),
      v("dt"),
      v("dd"),
      v("span"),
      v("footer"),
    ]),
  ])
  return @host.then_value(
    @host.then_value(
      @host.then_value(
        @host.then_value(
          @host.then_value(
            @host.then_value(
              v(
                @host.same(
                  @web.get(@web.create("Set", [ids]), "size"),
                  @web.get(ids, "length"),
                ),
              ),
              () => {
                v(
                  @host.same(
                    @web.get(ids, "length"),
                    @host.combine(v(2), v(3.0 * number(count))),
                  ),
                )
              },
            ),
            () => {
              @web.call(hrefs, "every", [
                v(fn(h : V) -> V {
                  @host.then_value(@web.call(h, "startsWith", [v("#")]), () => {
                    @web.call(ids, "includes", [@web.call(h, "slice", [v(1)])])
                  })
                }),
              ])
            },
          ),
          () => {
            v(
              @host.same(
                @web.get(hrefs, "length"),
                @host.combine(v(1), v(4.0 * number(count))),
              ),
            )
          },
        ),
        () => {
          @web.call(tags, "every", [
            v(fn(t : V) -> V { @web.call(allowed, "has", [t]) }),
          ])
        },
      ),
      () => {
        v(
          !truthy(
            @web.call(
              @web.create("RegExp", [
                v("<[^>]*\\s(?:src|on\\w+|srcdoc)\\s*="),
                v("i"),
              ]),
              "test",
              [html],
            ),
          ),
        )
      },
    ),
    () => {
      v(
        !truthy(
          @web.call(
            @web.create("RegExp", [v("url\\s*\\(|@import"), v("i")]),
            "test",
            [html],
          ),
        ),
      )
    },
  )
}

///|
pub fn html_brief_before(html : V, first : V, second : V) -> V {
  @host.then_value(v(number(@web.call(html, "indexOf", [first])) >= 0.0), () => {
    v(
      number(@web.call(html, "indexOf", [first])) <
      number(@web.call(html, "indexOf", [second])),
    )
  })
}

///|
pub fn html_brief_capture_start(fail_click : V) -> V {
  let s : V = obj([
    ("doc", @web.get(@web.global("globalThis"), "document")),
    ("create", @web.get(@web.global("URL"), "createObjectURL")),
    ("revoke", @web.get(@web.global("URL"), "revokeObjectURL")),
    ("timer", @web.get(@web.global("globalThis"), "setTimeout")),
    ("blob", @values.absent),
    ("filename", v("")),
    ("clicked", v(false)),
    ("removed", v(false)),
    ("revoked", v(false)),
    ("timers", @host.sequence([])),
  ])
  @host.put(
    @web.global("globalThis"),
    "document",
    obj([
      ("body", obj([("appendChild", v(fn() -> V { @web.undef() }))])),
      (
        "createElement",
        v(fn(tag : V) -> V {
          if !@host.same(tag, v("a")) {
            abort("unexpected element")
          }
          return @host.setter(
            obj([
              (
                "click",
                v(fn() -> V {
                  if truthy(fail_click) {
                    abort("download blocked")
                  }
                  s.set_with_string("clicked", v(true))
                  @web.undef()
                }),
              ),
              (
                "remove",
                v(fn() -> V {
                  s.set_with_string("removed", v(true))
                  @web.undef()
                }),
              ),
            ]),
            "download",
            v(fn(v_value : V) -> V {
              s.set_with_string("filename", v_value)
              @web.undef()
            }),
          )
        }),
      ),
    ]),
  )
  |> ignore
  @host.put(
    @web.global("URL"),
    "createObjectURL",
    v(fn(blob : V) -> V {
      s.set_with_string("blob", blob)
      return v("blob:html-brief-fixture")
    }),
  )
  |> ignore
  @host.put(
    @web.global("URL"),
    "revokeObjectURL",
    v(fn(url : V) -> V {
      if @host.same(url, v("blob:html-brief-fixture")) {
        s.set_with_string("revoked", v(true))
      }
      @web.undef()
    }),
  )
  |> ignore
  @host.put(
    @web.global("globalThis"),
    "setTimeout",
    v(fn(fn_value : V, delay : V) -> V {
      if @host.same(delay, v(1000)) {
        @host.invoke(fn_value, []) |> ignore
        return v(0)
      }
      return @web.call(s, "timer", [fn_value, delay])
    }),
  )
  |> ignore
  return s
}

///|
pub fn html_brief_capture_finish(s : V, expected : V) -> V {
  v(
    @web.promise(() => {
      defer {
        @host.put(@web.global("globalThis"), "document", @web.get(s, "doc"))
        |> ignore
        @host.put(@web.global("URL"), "createObjectURL", @web.get(s, "create"))
        |> ignore
        @host.put(@web.global("URL"), "revokeObjectURL", @web.get(s, "revoke"))
        |> ignore
        @host.put(@web.global("globalThis"), "setTimeout", @web.get(s, "timer"))
        |> ignore
      }
      for fn_value in @host.entries(@web.get(s, "timers")) {
        @host.invoke(fn_value, []) |> ignore
      }
      let bytes : V = @web.call(@web.global("Buffer"), "from", [
        @web.wait(() => @web.call(@web.get(s, "blob"), "arrayBuffer", [])),
      ])
      return @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("text", @web.wait(() => @web.call(@web.get(s, "blob"), "text", []))),
          ("mime", @web.get(@web.get(s, "blob"), "type")),
          ("filename", @web.get(s, "filename")),
          ("size", @web.get(@web.get(s, "blob"), "size")),
          ("byteCount", @web.get(bytes, "length")),
          (
            "bytesExact",
            @web.call(bytes, "equals", [
              @web.call(@web.global("Buffer"), "from", [expected, v("utf8")]),
            ]),
          ),
          ("clicked", @web.get(s, "clicked")),
          ("removed", @web.get(s, "removed")),
          ("revoked", @web.get(s, "revoked")),
        ]),
      ])
    }),
  )
}

///|
pub fn html_brief_tick() -> V {
  v(
    @web.promise(() => {
      @web.wait(() => @web.call(@web.global("Promise"), "resolve", []))
      |> ignore
      @web.wait(() => @web.call(@web.global("Promise"), "resolve", []))
      |> ignore
      @web.undef()
    }),
  )
}

///|
pub fn html_brief_evidence(
  archive : V,
  html : V,
  receipt : V,
  ui : V,
  markdown : V,
) -> V {
  v(
    @web.promise(() => {
      let root : V = @web.get(
        @web.get(@web.global("process"), "env"),
        "MOONBOOK_HTML_EVIDENCE",
      )
      if !truthy(root) {
        return v(false)
      }
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      for
        element_6243 in @host.entries(
          @web.call(@web.global("Object"), "entries", [
            obj([
              ("collection.json", archive),
              ("research-brief.html", html),
              ("download-receipt.json", receipt),
              ("authoring-panel.html", ui),
              ("research-brief.md", markdown),
            ]),
          ]),
        ) {
        let group_6243 : V = element_6243
        let name : V = @web.opt(group_6243, "0")
        let data : V = @web.opt(group_6243, "1")
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @host.combine(@host.combine(root, v("/")), name),
            data,
            v("utf8"),
          ])
        })
        |> ignore
      }
      return v(true)
    }),
  )
}
