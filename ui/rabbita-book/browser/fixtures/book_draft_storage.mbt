///|
pub fn draft_storage_fixture_install() -> V {
  let state : V = obj([
    (
      "descriptor",
      @web.call(@web.global("Object"), "getOwnPropertyDescriptor", [
        @web.global("globalThis"),
        v("localStorage"),
      ]),
    ),
    ("data", @web.create("Map", [])),
    ("blocked", v(false)),
    ("writes", v(0)),
  ])
  @host.put(@web.global("globalThis"), "__bookDraftStorage", state) |> ignore
  @web.call(@web.global("Object"), "defineProperty", [
    @web.global("globalThis"),
    v("localStorage"),
    obj([
      ("configurable", v(true)),
      (
        "value",
        obj([
          (
            "getItem",
            v(fn(key : V) -> V {
              if truthy(@web.get(state, "blocked")) {
                abort("blocked")
              }
              return @host.coalesce(
                @web.call(@web.get(state, "data"), "get", [key]),
                () => @values.absent,
              )
            }),
          ),
          (
            "setItem",
            v(fn(key : V, value : V) -> V {
              if truthy(@web.get(state, "blocked")) {
                abort("quota")
              }
              ({
                let prior = @web.get(state, "writes")
                @host.put(
                  state,
                  "writes",
                  @host.combine(@web.get(state, "writes"), v(1)),
                )
                |> ignore
                prior
              })
              |> ignore
              @web.invoke(@web.get(state, "data"), "set", [key, value])
              @web.undef()
            }),
          ),
          (
            "removeItem",
            v(fn(key : V) -> V {
              if truthy(@web.get(state, "blocked")) {
                abort("blocked")
              }
              @web.invoke(@web.get(state, "data"), "delete", [key])
              @web.undef()
            }),
          ),
        ]),
      ),
    ]),
  ])
  |> ignore
  @web.undef()
}

///|
pub fn draft_storage_fixture_restore() -> V {
  let state : V = @web.get(@web.global("globalThis"), "__bookDraftStorage")
  if truthy(@web.get(state, "descriptor")) {
    @web.invoke(@web.global("Object"), "defineProperty", [
      @web.global("globalThis"),
      v("localStorage"),
      @web.get(state, "descriptor"),
    ])
  } else {
    @web.invoke(@web.global("Reflect"), "deleteProperty", [
      @web.global("globalThis"),
      v("localStorage"),
    ])
  }
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__bookDraftStorage"),
  ])
  @web.undef()
}

///|
pub fn draft_storage_fixture_contents() -> V {
  @web.call(@web.global("JSON"), "stringify", [
    @web.call(@web.global("Array"), "from", [
      @web.call(
        @web.get(
          @web.get(@web.global("globalThis"), "__bookDraftStorage"),
          "data",
        ),
        "values",
        [],
      ),
    ]),
  ])
}

///|
pub fn draft_storage_fixture_block(block : V) -> V {
  @host.put(
    @web.get(@web.global("globalThis"), "__bookDraftStorage"),
    "blocked",
    block,
  )
  |> ignore
  @web.undef()
}

///|
pub fn draft_storage_fixture_corrupt(key : V, text : V) -> V {
  @web.call(
    @web.get(@web.get(@web.global("globalThis"), "__bookDraftStorage"), "data"),
    "set",
    [
      @host.combine(
        v("moonbook.review-summary.v1:"),
        @host.invoke(@web.global("encodeURIComponent"), [key]),
      ),
      text,
    ],
  )
}

///|
pub fn draft_language_fixture_run(change : V) -> V {
  let originals : V = @web.call(
    @host.sequence([
      v("window"),
      v("document"),
      v("navigator"),
      v("localStorage"),
    ]),
    "map",
    [
      v(fn(key : V) -> V {
        @host.sequence([
          key,
          @web.call(@web.global("Object"), "getOwnPropertyDescriptor", [
            @web.global("globalThis"),
            key,
          ]),
        ])
      }),
    ],
  )
  let mut reloads : V = v(0)
  let document : V = obj([
    ("cookie", v("")),
    ("documentElement", obj([("lang", v("en-US")), ("dir", v("ltr"))])),
  ])
  defer (for element_12050 in @host.entries(originals) {
    let group_12050 : V = element_12050
    let key : V = @web.opt(group_12050, "0")
    let descriptor : V = @web.opt(group_12050, "1")
    if truthy(descriptor) {
      @web.invoke(@web.global("Object"), "defineProperty", [
        @web.global("globalThis"),
        key,
        descriptor,
      ])
    } else {
      @web.invoke(@web.global("Reflect"), "deleteProperty", [
        @web.global("globalThis"),
        v(string(key)),
      ])
    }
  })
  let host : V = @web.get(@web.global("globalThis"), "window")
  @web.call(@web.global("Object"), "defineProperty", [
    @web.global("globalThis"),
    v("window"),
    obj([
      ("configurable", v(true)),
      (
        "value",
        obj([
          (
            "queueMicrotask",
            @web.call(@web.get(host, "queueMicrotask"), "bind", [host]),
          ),
          (
            "requestAnimationFrame",
            @web.call(@web.get(host, "requestAnimationFrame"), "bind", [host]),
          ),
          (
            "location",
            obj([
              (
                "reload",
                v(fn() -> V {
                  reloads = @host.combine(reloads, v(1))
                  @web.undef()
                }),
              ),
            ]),
          ),
        ]),
      ),
    ]),
  ])
  |> ignore
  @web.invoke(@web.global("Object"), "defineProperty", [
    @web.global("globalThis"),
    v("document"),
    obj([("configurable", v(true)), ("value", document)]),
  ])
  @web.invoke(@web.global("Object"), "defineProperty", [
    @web.global("globalThis"),
    v("navigator"),
    obj([
      ("configurable", v(true)),
      ("value", obj([("languages", @host.sequence([v("zh-CN")]))])),
    ]),
  ])
  @web.call(@web.global("Object"), "defineProperty", [
    @web.global("globalThis"),
    v("localStorage"),
    obj([
      ("configurable", v(true)),
      ("value", obj([("setItem", v(fn() -> V { abort("blocked") }))])),
    ]),
  ])
  |> ignore
  @host.invoke(change, []) |> ignore
  return @web.call(@web.global("JSON"), "stringify", [
    obj([
      ("reloads", reloads),
      ("lang", @web.get(@web.get(document, "documentElement"), "lang")),
      ("cookie", @web.get(document, "cookie")),
    ]),
  ])
}
