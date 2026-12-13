///|
using @values {type V, v, truthy, string, obj}

///|
using @host {same}

///|
let app : Ref[V] = Ref(@web.undef())

///|
let state_el : V = obj([
  ("list", @web.element("skill-list")),
  ("search", @web.element("search")),
  ("name", @web.element("detail-name")),
  ("path", @web.element("detail-path")),
  ("category", @web.element("detail-category")),
  ("origin", @web.element("detail-origin")),
  ("snapshotsMeta", @web.element("detail-snapshots")),
  ("editor", @web.element("editor")),
  ("snapshots", @web.element("snapshots")),
  ("debug", @web.element("debug")),
  ("save", @web.element("save-btn")),
  ("rollback", @web.element("rollback-btn")),
  ("refresh", @web.element("refresh-btn")),
  ("compare", @web.element("compare-btn")),
])

///|
let q : V = v((v_value : V) => {
  @host.invoke(@web.global("encodeURIComponent"), [
    @host.fallback(v_value, () => v("")),
  ])
})

///|
fn load() -> V {
  v(
    @web.promise(() => {
      let group_768 : V = @web.wait(() => {
        @web.call(@web.global("Promise"), "all", [
          @host.sequence([
            @web.call(
              @host.invoke(@web.global("fetch"), [v("/api/state")]),
              "then",
              [v((r : V) => @web.call(r, "json", []))],
            ),
            @web.call(
              @host.invoke(@web.global("fetch"), [v("/api/debug")]),
              "then",
              [v((r : V) => @web.call(r, "json", []))],
            ),
          ]),
        ])
      })
      let state : V = @web.opt(group_768, "0")
      let debug_value : V = @web.opt(group_768, "1")
      app.val.set_with_string("state", state)
      app.val.set_with_string("debug", debug_value)
      render_list() |> ignore
      render_debug() |> ignore
      if truthy(
          @host.then_value(
            @host.then_value(v(!truthy(@web.opt(app.val, "selected"))), () => {
              @web.opt(state, "skills")
            }),
            () => @host.lookup(@web.opt(state, "skills"), v(0)),
          ),
        ) {
        select_skill(
          @web.opt(@host.lookup(@web.opt(state, "skills"), v(0)), "path"),
          @web.undef(),
        )
        |> ignore
      } else if truthy(@web.opt(app.val, "selected")) {
        select_skill(@web.opt(app.val, "selected"), v(false)) |> ignore
      }
      @web.undef()
    }),
  )
}

///|
fn render_list() -> V {
  let query : V = @web.call(
    @web.call(
      @host.fallback(@web.opt(@web.opt(state_el, "search"), "value"), () => {
        v("")
      }),
      "trim",
      [],
    ),
    "toLowerCase",
    [],
  )
  @host.put(@web.opt(state_el, "list"), "innerHTML", v("")) |> ignore
  @web.call(
    @web.call(
      @host.fallback(@web.opt(@web.opt(app.val, "state"), "skills"), () => {
        @host.sequence([])
      }),
      "filter",
      [
        v((skill : V) => {
          @host.fallback(v(!truthy(query)), () => {
            @web.call(
              @web.call(
                @web.call(
                  @host.sequence([
                    @web.opt(skill, "name"),
                    @web.opt(skill, "path"),
                    @web.opt(skill, "category"),
                    @web.opt(skill, "origin"),
                  ]),
                  "join",
                  [v(" ")],
                ),
                "toLowerCase",
                [],
              ),
              "includes",
              [query],
            )
          })
        }),
      ],
    ),
    "forEach",
    [
      v((skill : V) => {
        let button : V = @web.call(@web.global("document"), "createElement", [
          v("button"),
        ])
        button.set_with_string(
          "className",
          @host.combine(
            v("skill-item"),
            if same(@web.opt(app.val, "selected"), @web.opt(skill, "path")) {
              v(" active")
            } else {
              v("")
            },
          ),
        )
        button.set_with_string(
          "innerHTML",
          v(
            "<strong>" +
            string(escape_html(@web.opt(skill, "name"))) +
            "</strong><small>" +
            string(escape_html(@web.opt(skill, "category"))) +
            " · " +
            string(escape_html(@web.opt(skill, "path"))) +
            "</small>",
          ),
        )
        @host.put(
          button,
          "onclick",
          v(() => select_skill(@web.opt(skill, "path"), @web.undef())),
        )
        |> ignore
        @web.invoke(@web.opt(state_el, "list"), "appendChild", [button])
        @web.undef()
      }),
    ],
  )
  |> ignore
  @web.undef()
}

///|
fn render_debug() -> V {
  @host.put(
    @web.opt(state_el, "debug"),
    "textContent",
    @web.call(@web.global("JSON"), "stringify", [
      @web.opt(app.val, "debug"),
      @values.absent,
      v(2),
    ]),
  )
  |> ignore
  @web.undef()
}

///|
fn escape_html(text : V) -> V {
  return @web.call(
    @web.call(
      @web.call(
        @host.invoke(@web.global("String"), [@host.fallback(text, () => v(""))]),
        "replaceAll",
        [v("&"), v("&amp;")],
      ),
      "replaceAll",
      [v("<"), v("&lt;")],
    ),
    "replaceAll",
    [v(">"), v("&gt;")],
  )
}

///|
fn select_skill(path : V, arg_1 : V) -> V {
  v(
    @web.promise(() => {
      let load_snapshots : V = @host.default_value(arg_1, () => v(true))
      app.val.set_with_string("selected", path)
      let skill : V = @web.call(
        @host.fallback(@web.opt(@web.opt(app.val, "state"), "skills"), () => {
          @host.sequence([])
        }),
        "find",
        [v((item : V) => v(same(@web.opt(item, "path"), path)))],
      )
      if !truthy(skill) {
        return @web.undef()
      }
      @host.put(
        @web.opt(state_el, "name"),
        "textContent",
        @web.opt(skill, "name"),
      )
      |> ignore
      @host.put(
        @web.opt(state_el, "path"),
        "textContent",
        @web.opt(skill, "path"),
      )
      |> ignore
      @host.put(
        @web.opt(state_el, "category"),
        "textContent",
        @web.opt(skill, "category"),
      )
      |> ignore
      @host.put(
        @web.opt(state_el, "origin"),
        "textContent",
        @web.opt(skill, "origin"),
      )
      |> ignore
      @host.put(
        @web.opt(state_el, "snapshotsMeta"),
        "textContent",
        v(
          string(@host.fallback(@web.opt(skill, "snapshot_count"), () => v(0))) +
          " snapshots",
        ),
      )
      |> ignore
      @host.put(
        @web.opt(state_el, "editor"),
        "value",
        @host.fallback(@web.opt(skill, "content"), () => v("")),
      )
      |> ignore
      render_list() |> ignore
      if truthy(load_snapshots) {
        let snapshots : V = @web.wait(() => {
          @web.call(
            @host.invoke(@web.global("fetch"), [
              @host.combine(v("/api/snapshots?path="), @host.invoke(q, [path])),
            ]),
            "then",
            [v((r : V) => @web.call(r, "json", []))],
          )
        })
        render_snapshots(snapshots) |> ignore
      }
      @web.undef()
    }),
  )
}

///|
fn render_snapshots(snapshots : V) -> V {
  @host.put(@web.opt(state_el, "snapshots"), "innerHTML", v("")) |> ignore
  if !truthy(@web.opt(snapshots, "length")) {
    @host.put(
      @web.opt(state_el, "snapshots"),
      "innerHTML",
      v("<small>No snapshots yet.</small>"),
    )
    |> ignore
    return @web.undef()
  }
  @web.call(snapshots, "forEach", [
    v((snapshot : V) => {
      let div : V = @web.call(@web.global("document"), "createElement", [
        v("div"),
      ])
      @host.put(@web.opt(div, "style"), "marginTop", v(".65rem")) |> ignore
      let button : V = @web.call(@web.global("document"), "createElement", [
        v("button"),
      ])
      button.set_with_string("textContent", v("Rollback"))
      @host.put(button, "onclick", v(() => rollback(@web.opt(snapshot, "id"))))
      |> ignore
      div.set_with_string(
        "innerHTML",
        v(
          "<strong>" +
          string(escape_html(@web.opt(snapshot, "id"))) +
          "</strong><small> " +
          string(
            escape_html(
              @host.fallback(@web.opt(snapshot, "summary"), () => v("snapshot")),
            ),
          ) +
          "</small>",
        ),
      )
      @web.invoke(div, "appendChild", [button])
      @web.invoke(@web.opt(state_el, "snapshots"), "appendChild", [div])
      @web.undef()
    }),
  ])
  |> ignore
  @web.undef()
}

///|
fn save() -> V {
  v(
    @web.promise(() => {
      if !truthy(@web.opt(app.val, "selected")) {
        return @web.undef()
      }
      @web.wait(() => {
        @host.invoke(@web.global("fetch"), [
          v("/api/save"),
          obj([
            ("method", v("POST")),
            ("headers", obj([("content-type", v("application/json"))])),
            (
              "body",
              @web.call(@web.global("JSON"), "stringify", [
                obj([
                  ("path", @web.opt(app.val, "selected")),
                  ("content", @web.opt(@web.opt(state_el, "editor"), "value")),
                  ("summary", v("browser save")),
                ]),
              ]),
            ),
          ]),
        ])
      })
      |> ignore
      @web.wait(load) |> ignore
      @web.undef()
    }),
  )
}

///|
fn rollback(snapshot_id : V) -> V {
  v(
    @web.promise(() => {
      if !truthy(@web.opt(app.val, "selected")) {
        return @web.undef()
      }
      @web.wait(() => {
        @host.invoke(@web.global("fetch"), [
          v("/api/rollback"),
          obj([
            ("method", v("POST")),
            ("headers", obj([("content-type", v("application/json"))])),
            (
              "body",
              @web.call(@web.global("JSON"), "stringify", [
                obj([
                  ("path", @web.opt(app.val, "selected")),
                  ("snapshot_id", snapshot_id),
                ]),
              ]),
            ),
          ]),
        ])
      })
      |> ignore
      @web.wait(load) |> ignore
      @web.undef()
    }),
  )
}

///|
fn copy_compare() -> V {
  if !truthy(@web.opt(app.val, "selected")) {
    return @web.undef()
  }
  let skill : V = @web.call(
    @host.fallback(@web.opt(@web.opt(app.val, "state"), "skills"), () => {
      @host.sequence([])
    }),
    "find",
    [
      v((item : V) => {
        v(same(@web.opt(item, "path"), @web.opt(app.val, "selected")))
      }),
    ],
  )
  if !truthy(skill) {
    return @web.undef()
  }
  let cmd : V = v(
    "moonbook skill compare '" +
    string(@web.opt(skill, "name")) +
    "' '" +
    string(@web.opt(@web.opt(app.val, "state"), "root")) +
    "'",
  )
  (if truthy(
      @host.then_value(@web.opt(@web.global("navigator"), "clipboard"), () => {
        @web.opt(@web.global("window"), "isSecureContext")
      }),
    ) {
    @web.call(@web.opt(@web.global("navigator"), "clipboard"), "writeText", [
      cmd,
    ])
  } else {
    @web.call(@web.opt(state_el, "editor"), "setRangeText", [
      cmd,
      v(0),
      v(0),
      v("select"),
    ])
  })
  |> ignore
  @web.undef()
}

///|
let es : V = @web.create("EventSource", [v("/api/events")])

///|
fn main {
  app.val = obj([
    ("state", @values.absent),
    ("debug", @values.absent),
    ("selected", @values.absent),
  ])
  @web.invoke(@web.opt(state_el, "search"), "addEventListener", [
    v("input"),
    v(render_list),
  ])
  @web.invoke(@web.opt(state_el, "save"), "addEventListener", [
    v("click"),
    v(save),
  ])
  @web.call(@web.opt(state_el, "rollback"), "addEventListener", [
    v("click"),
    v(() => {
      @web.call(
        @web.call(
          @host.invoke(@web.global("fetch"), [
            @host.combine(
              v("/api/snapshots?path="),
              @host.invoke(q, [@web.opt(app.val, "selected")]),
            ),
          ]),
          "then",
          [v((r : V) => @web.call(r, "json", []))],
        ),
        "then",
        [
          v((items : V) => {
            @host.then_value(@host.lookup(items, v(0)), () => {
              rollback(@web.opt(@host.lookup(items, v(0)), "id"))
            })
          }),
        ],
      )
    }),
  ])
  |> ignore
  @web.invoke(@web.opt(state_el, "refresh"), "addEventListener", [
    v("click"),
    v(load),
  ])
  @web.invoke(@web.opt(state_el, "compare"), "addEventListener", [
    v("click"),
    v(copy_compare),
  ])
  @web.call(es, "addEventListener", [v("refresh"), v(() => load())]) |> ignore
  load() |> ignore
}
