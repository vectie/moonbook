///|
pub fn guidance_test_browser(text : V, mode : V) -> V {
  let listeners : V = @web.create("Set", [])
  let timers : V = @web.create("Map", [])
  let mut serial : V = v(0)
  let browser : V = obj([
    (
      "location",
      obj([
        ("origin", v("https://book.example")),
        (
          "search",
          v(
            "?proj_guidance_source=https%3A%2F%2Fproj.example&proj_guidance_nonce=guidance-nonce",
          ),
        ),
      ]),
    ),
    (
      "test",
      obj([
        ("text", text),
        ("mode", mode),
        ("sent", @host.sequence([])),
        ("listeners", listeners),
        ("timers", timers),
      ]),
    ),
    (
      "setTimeout",
      v(fn(fn_value : V) -> V {
        @web.invoke(timers, "set", [
          {
            serial = @host.combine(serial, v(1))
            serial
          },
          fn_value,
        ])
        return serial
      }),
    ),
    ("clearTimeout", v(fn(id : V) -> V { @web.call(timers, "delete", [id]) })),
    (
      "addEventListener",
      v(fn(kind : V, fn_value : V) -> V {
        if @host.same(kind, v("message")) {
          @web.invoke(listeners, "add", [fn_value])
        }
        @web.undef()
      }),
    ),
    (
      "removeEventListener",
      v(fn(_kind : V, fn_value : V) -> V {
        @web.call(listeners, "delete", [fn_value])
      }),
    ),
  ])
  let dispatch : V = v(fn(e : V) -> V {
    @web.call(
      @host.sequence(
        @host.spread([v(@web.call(@web.global("Array"), "from", [listeners]))]).cast(),
      ),
      "forEach",
      [v(fn(fn_value : V) -> V { @host.invoke(fn_value, [e]) })],
    )
  })
  @host.put(@web.get(browser, "test"), "dispatch", dispatch) |> ignore
  @host.put(
    browser,
    "opener",
    obj([
      ("closed", v(false)),
      (
        "postMessage",
        v(fn(data : V, origin : V) -> V {
          @web.invoke(@web.get(@web.get(browser, "test"), "sent"), "push", [
            obj([("data", data), ("origin", origin)]),
          ])
          if @host.same(@web.get(data, "kind"), v("moonbook.guidance-ready.v1")) {
            let payload : V = @web.get(@web.get(browser, "test"), "text")
            let base : V = obj([
              ("source", @web.get(browser, "opener")),
              ("origin", v("https://proj.example")),
              (
                "data",
                obj([
                  ("kind", v("moonproj.guidance-query.v1")),
                  ("nonce", v("guidance-nonce")),
                  ("payload", payload),
                ]),
              ),
            ])
            @host.invoke(dispatch, [
              @host.merge([obj([]), base, obj([("source", obj([]))])]),
            ])
            |> ignore
            @host.invoke(dispatch, [
              @host.merge([
                obj([]),
                base,
                obj([("origin", v("https://other.example"))]),
              ]),
            ])
            |> ignore
            @host.invoke(dispatch, [
              @host.merge([
                obj([]),
                base,
                obj([
                  (
                    "data",
                    @host.merge([
                      obj([]),
                      @web.get(base, "data"),
                      obj([("nonce", v("wrong"))]),
                    ]),
                  ),
                ]),
              ]),
            ])
            |> ignore
            if !@host.same(@web.get(@web.get(browser, "test"), "mode"), v(1)) {
              @host.invoke(dispatch, [base]) |> ignore
            }
          } else if truthy(
              @host.then_value(
                v(
                  @host.same(
                    @web.get(data, "kind"),
                    v("moonbook.guidance-selection.v1"),
                  ),
                ),
                () => {
                  v(
                    !@host.same(
                      @web.get(@web.get(browser, "test"), "mode"),
                      v(2),
                    ),
                  )
                },
              ),
            ) {
            @host.invoke(dispatch, [
              obj([
                ("source", @web.get(browser, "opener")),
                ("origin", v("https://proj.example")),
                (
                  "data",
                  obj([
                    ("kind", v("moonproj.guidance-received.v1")),
                    ("nonce", v("guidance-nonce")),
                    (
                      "payload",
                      @host.combine(@web.get(data, "payload"), v("wrong")),
                    ),
                  ]),
                ),
              ]),
            ])
            |> ignore
            @host.invoke(dispatch, [
              obj([
                ("source", @web.get(browser, "opener")),
                ("origin", v("https://proj.example")),
                (
                  "data",
                  obj([
                    ("kind", v("moonproj.guidance-received.v1")),
                    ("nonce", v("guidance-nonce")),
                    ("payload", @web.get(data, "payload")),
                  ]),
                ),
              ]),
            ])
            |> ignore
          }
          @web.undef()
        }),
      ),
    ]),
  )
  |> ignore
  return browser
}

///|
pub fn guidance_test_browser_change(b : V, mode : V) -> V {
  if @host.same(mode, v("url")) {
    @host.put(
      @web.get(b, "location"),
      "search",
      v(
        "?proj_guidance_source=https%3A%2F%2Fother.example&proj_guidance_nonce=guidance-nonce",
      ),
    )
    |> ignore
  } else if @host.same(mode, v("opener")) {
    @host.put(
      b,
      "opener",
      obj([
        ("closed", v(false)),
        ("postMessage", v(fn() -> V { abort("wrong opener") })),
      ]),
    )
    |> ignore
  } else if @host.same(mode, v("timeout")) {
    for
      fn_value in @host.entries(
        @host.sequence(
          @host.spread([
            v(
              @web.call(@web.global("Array"), "from", [
                @web.call(@web.get(@web.get(b, "test"), "timers"), "values", []),
              ]),
            ),
          ]).cast(),
        ),
      ) {
      @host.invoke(fn_value, []) |> ignore
    }
  }
  @web.undef()
}

///|
pub fn guidance_test_browser_counts(b : V) -> V {
  @web.call(@web.global("JSON"), "stringify", [
    obj([
      ("sent", @web.get(@web.get(@web.get(b, "test"), "sent"), "length")),
      (
        "listeners",
        @web.get(@web.get(@web.get(b, "test"), "listeners"), "size"),
      ),
      ("timers", @web.get(@web.get(@web.get(b, "test"), "timers"), "size")),
    ]),
  ])
}

///|
pub fn guidance_test_browser_ack(b : V, text : V) -> V {
  @web.call(@web.get(b, "test"), "dispatch", [
    obj([
      ("source", @web.opt(@web.get(b, "__moonbookGuidanceSession"), "opener")),
      ("origin", v("https://proj.example")),
      (
        "data",
        obj([
          ("kind", v("moonproj.guidance-received.v1")),
          ("nonce", v("guidance-nonce")),
          ("payload", text),
        ]),
      ),
    ]),
  ])
}

///|
pub fn guidance_wire_read() -> V {
  v(
    @web.promise(() => {
      let path : V = @web.opt(
        @web.opt(@web.get(@web.global("globalThis"), "process"), "env"),
        "MOONBOOK_GUIDANCE_WIRE",
      )
      if !truthy(path) {
        return v("")
      }
      return @web.wait(() => {
        @web.call(
          @web.call(@web.global("process"), "getBuiltinModule", [
            v("node:fs/promises"),
          ]),
          "readFile",
          [path, v("utf8")],
        )
      })
    }),
  )
}

///|
pub fn guidance_wire_install(text : V, browser : V) -> V {
  let wire : V = @web.call(@web.global("JSON"), "parse", [text])
  let keys : V = @host.sequence([
    v("location"),
    v("opener"),
    v("addEventListener"),
    v("removeEventListener"),
    v("__moonbookGuidanceSession"),
    v("__moonbookGuidanceCancel"),
  ])
  let descriptors : V = @web.call(@web.global("Object"), "fromEntries", [
    @web.call(keys, "map", [
      v(fn(k : V) -> V {
        @host.sequence([
          k,
          @web.call(@web.global("Object"), "getOwnPropertyDescriptor", [
            @web.global("globalThis"),
            k,
          ]),
        ])
      }),
    ]),
  ])
  let state : V = obj([
    ("wire", wire),
    ("browser", browser),
    ("keys", keys),
    ("descriptors", descriptors),
    ("oldFetch", @web.get(@web.global("globalThis"), "fetch")),
    ("requests", @host.sequence([])),
  ])
  @host.put(@web.global("globalThis"), "__bookGuidanceWire", state) |> ignore
  for
    key in @host.entries(
      @host.sequence([
        v("location"),
        v("opener"),
        v("addEventListener"),
        v("removeEventListener"),
      ]),
    ) {
    @web.invoke(@web.global("Object"), "defineProperty", [
      @web.global("globalThis"),
      key,
      obj([
        ("value", @host.lookup(browser, key)),
        ("writable", v(true)),
        ("configurable", v(true)),
      ]),
    ])
  }
  @host.put(
    @web.global("globalThis"),
    "fetch",
    v(fn(url : V, arg_1 : V) -> V {
      v(
        @web.promise(() => {
          let options : V = @host.default_value(arg_1, () => obj([]))
          let url = @web.get(
            @web.create("URL", [url, v("http://localhost.test/")]),
            "pathname",
          )
          let response : V = if @host.same(
              url,
              v("/api/bookkeeper/lessons/guidance-query"),
            ) {
            @web.get(wire, "query_response")
          } else if @host.same(url, v("/api/bookkeeper/lessons/retrieve")) {
            @web.get(wire, "retrieval_response")
          } else if @host.same(
              url,
              v("/api/bookkeeper/lessons/guidance-select"),
            ) {
            @web.get(wire, "selection_response")
          } else {
            @values.absent
          }
          if !truthy(response) {
            fail(string(@host.combine(v("Unexpected request "), url)))
          }
          @web.invoke(@web.get(state, "requests"), "push", [
            obj([
              ("url", url),
              (
                "body",
                @web.call(@web.global("JSON"), "parse", [
                  if @host.same(
                      v(@host.type_name(@web.get(options, "body"))),
                      v("string"),
                    ) {
                    @web.get(options, "body")
                  } else {
                    @web.call(@web.create("TextDecoder", []), "decode", [
                      @web.get(options, "body"),
                    ])
                  },
                ]),
              ),
              ("response", response),
            ]),
          ])
          return @web.create("Response", [
            @web.call(@web.global("JSON"), "stringify", [response]),
            obj([("status", v(200))]),
          ])
        }),
      )
    }),
  )
  |> ignore
  @web.undef()
}

///|
pub fn guidance_wire_restore() -> V {
  let s : V = @web.get(@web.global("globalThis"), "__bookGuidanceWire")
  @host.optional_method(@web.global("globalThis"), "__moonbookGuidanceCancel", [])
  |> ignore
  for key in @host.entries(@web.get(s, "keys")) {
    if truthy(@host.lookup(@web.get(s, "descriptors"), key)) {
      @web.invoke(@web.global("Object"), "defineProperty", [
        @web.global("globalThis"),
        key,
        @host.lookup(@web.get(s, "descriptors"), key),
      ])
    } else {
      @web.invoke(@web.global("Reflect"), "deleteProperty", [
        @web.global("globalThis"),
        v(string(key)),
      ])
    }
  }
  @host.put(@web.global("globalThis"), "fetch", @web.get(s, "oldFetch"))
  |> ignore
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__bookGuidanceWire"),
  ])
  @web.undef()
}

///|
pub fn guidance_wire_sent() -> V {
  @web.call(@web.global("JSON"), "stringify", [
    @web.call(
      @web.call(
        @web.get(
          @web.get(
            @web.get(
              @web.get(@web.global("globalThis"), "__bookGuidanceWire"),
              "browser",
            ),
            "test",
          ),
          "sent",
        ),
        "filter",
        [
          v(fn(item : V) -> V {
            v(
              @host.same(
                @web.get(@web.get(item, "data"), "kind"),
                v("moonbook.guidance-selection.v1"),
              ),
            )
          }),
        ],
      ),
      "map",
      [
        v(fn(item : V) -> V {
          @web.call(@web.global("JSON"), "parse", [
            @web.get(@web.get(item, "data"), "payload"),
          ])
        }),
      ],
    ),
  ])
}

///|
pub fn guidance_wire_write(selection : V) -> V {
  v(
    @web.promise(() => {
      let fs : V = @web.call(@web.global("process"), "getBuiltinModule", [
        v("node:fs/promises"),
      ])
      let s : V = @web.get(@web.global("globalThis"), "__bookGuidanceWire")
      let env : V = @web.get(
        @web.get(@web.global("globalThis"), "process"),
        "env",
      )
      if truthy(@web.get(env, "MOONBOOK_GUIDANCE_SELECTION")) {
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @web.get(env, "MOONBOOK_GUIDANCE_SELECTION"),
            selection,
          ])
        })
        |> ignore
      }
      if truthy(@web.get(env, "MOONBOOK_GUIDANCE_UI_REQUESTS")) {
        @web.wait(() => {
          @web.call(fs, "writeFile", [
            @web.get(env, "MOONBOOK_GUIDANCE_UI_REQUESTS"),
            @web.call(@web.global("JSON"), "stringify", [
              obj([
                ("journal_root", @web.get(@web.get(s, "wire"), "journal_root")),
                ("requests", @web.get(s, "requests")),
              ]),
              @values.absent,
              v(2),
            ]),
          ])
        })
        |> ignore
      }
      @web.undef()
    }),
  )
}
