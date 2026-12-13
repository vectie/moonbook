///|
pub fn live_effect_fixture_install() -> V {
  let state : V = obj([
    ("oldFetch", @web.get(@web.global("globalThis"), "fetch")),
    ("oldWindow", @web.get(@web.global("globalThis"), "window")),
    (
      "hadWindow",
      @web.call(
        @web.get(@web.get(@web.global("Object"), "prototype"), "hasOwnProperty"),
        "call",
        [@web.global("globalThis"), v("window")],
      ),
    ),
    ("requests", @host.sequence([])),
    ("sources", @host.sequence([])),
    ("reloads", v(0)),
  ])
  @host.put(@web.global("globalThis"), "__bookLiveEffects", state) |> ignore
  @host.put(
    @web.global("globalThis"),
    "fetch",
    v(fn(input : V, arg_1 : V) -> V {
      let options : V = @host.default_value(arg_1, () => obj([]))
      let resolved : V = @web.create("URL", [input, v("http://localhost.test/")])
      if !@host.same(@web.get(resolved, "origin"), v("http://localhost.test")) {
        abort("Unexpected fixture origin")
      }
      let url : V = if @host.same(
          @web.get(resolved, "pathname"),
          v("/moonbook-ui-state.json"),
        ) {
        v("./moonbook-ui-state.json")
      } else {
        @host.combine(
          @web.get(resolved, "pathname"),
          @web.get(resolved, "search"),
        )
      }
      return @web.create("Promise", [
        v(fn(resolve : V, reject : V) -> V {
          @web.call(@web.get(state, "requests"), "push", [
            obj([
              ("url", url),
              (
                "method",
                @host.fallback(@web.get(options, "method"), () => v("GET")),
              ),
              (
                "body",
                if @host.same(
                    v(@host.type_name(@web.get(options, "body"))),
                    v("string"),
                  ) {
                  @web.get(options, "body")
                } else if truthy(@web.get(options, "body")) {
                  @web.call(@web.create("TextDecoder", []), "decode", [
                    @web.get(options, "body"),
                  ])
                } else {
                  v("")
                },
              ),
              ("resolve", resolve),
              ("reject", reject),
            ]),
          ])
        }),
      ])
    }),
  )
  |> ignore
  let fake_event_source = event_source_factory(
    @web.opt(state, "sources"),
    false,
  )
  @host.put(
    @web.global("globalThis"),
    "window",
    obj([
      ("EventSource", fake_event_source),
      (
        "location",
        obj([
          (
            "reload",
            v(fn() -> V {
              ({
                let prior = @web.get(state, "reloads")
                @host.put(
                  state,
                  "reloads",
                  @host.combine(@web.get(state, "reloads"), v(1)),
                )
                |> ignore
                prior
              })
              |> ignore
              @web.undef()
            }),
          ),
        ]),
      ),
    ]),
  )
  |> ignore
  @web.undef()
}

///|
pub fn live_effect_fixture_restore() -> V {
  let state : V = @web.get(@web.global("globalThis"), "__bookLiveEffects")
  @host.put(@web.global("globalThis"), "fetch", @web.get(state, "oldFetch"))
  |> ignore
  if truthy(@web.get(state, "hadWindow")) {
    @host.put(@web.global("globalThis"), "window", @web.get(state, "oldWindow"))
    |> ignore
  } else {
    @web.invoke(@web.global("Reflect"), "deleteProperty", [
      @web.global("globalThis"),
      v("window"),
    ])
  }
  @web.invoke(@web.global("Reflect"), "deleteProperty", [
    @web.global("globalThis"),
    v("__bookLiveEffects"),
  ])
  @web.undef()
}

///|
pub fn live_effect_fixture_event(token : V) -> V {
  @web.invoke(
    @web.get(
      @host.lookup(
        @web.get(
          @web.get(@web.global("globalThis"), "__bookLiveEffects"),
          "sources",
        ),
        v(0),
      ),
      "listeners",
    ),
    "reload",
    [obj([("data", token)])],
  )
  @web.invoke(@web.global("globalThis"), "__commandFixtureFlush", [])
  @web.undef()
}

///|
pub fn live_effect_fixture_requests() -> V {
  @web.call(@web.global("JSON"), "stringify", [
    obj([
      (
        "reloads",
        @web.get(
          @web.get(@web.global("globalThis"), "__bookLiveEffects"),
          "reloads",
        ),
      ),
      (
        "requests",
        @web.call(
          @web.get(
            @web.get(@web.global("globalThis"), "__bookLiveEffects"),
            "requests",
          ),
          "map",
          [
            v(fn(arg_0 : V) -> V {
              let group_83637 : V = arg_0
              let url : V = @web.opt(group_83637, "url")
              let method_value : V = @web.opt(group_83637, "method")
              let body : V = @web.opt(group_83637, "body")
              obj([
                ("url", url),
                ("method", method_value),
                ("body", @host.fallback(body, () => v(""))),
              ])
            }),
          ],
        ),
      ),
    ]),
  ])
}

///|
pub fn live_effect_fixture_settle(
  start : V,
  end : V,
  version : V,
  failed : V,
) -> V {
  let state : V = @web.get(@web.global("globalThis"), "__bookLiveEffects")
  for
    request in @host.entries(
      @web.call(@web.get(state, "requests"), "slice", [start, end]),
    ) {
    if truthy(failed) {
      @web.invoke(request, "reject", [
        @web.create("Error", [v("controlled offline")]),
      ])
      continue
    }
    let mut body : V = @web.undef()
    if @host.same(@web.get(request, "url"), v("./moonbook-ui-state.json")) {
      body = obj([
        ("title", @host.combine(v("Snapshot "), version)),
        ("summary", v("Current snapshot")),
        ("status_chips", @host.sequence([])),
        ("metrics", @host.sequence([])),
        ("workflow", @host.sequence([])),
        ("review_queue", @host.sequence([])),
        ("keeper_items", @host.sequence([])),
        ("page_families", @host.sequence([])),
        ("chapters", @host.sequence([])),
        ("synthesis_preview", v("Current synthesis")),
        (
          "bookkeeper",
          obj([
            ("contract_version", v("v1")),
            ("projection_version", v("v1")),
            ("source_path", v("fixture")),
            ("loaded", v(true)),
            ("deliverable_acceptance", @host.sequence([])),
            ("outcome_binding", @host.sequence([])),
            ("three_gap_findings", @host.sequence([])),
            ("three_gap_review", @host.sequence([])),
            ("capability_proposal", @host.sequence([])),
            ("capability_review", @host.sequence([])),
            ("mooncode_work_order", @host.sequence([])),
            ("evaluation", @host.sequence([])),
            ("adoption", @host.sequence([])),
          ]),
        ),
      ])
    } else if @host.same(@web.get(request, "url"), v("/api/bookkeeper/state")) {
      body = obj([
        ("contract_version", v("v1")),
        ("last_sequence", version),
        ("records", @host.sequence([])),
        ("reviews", @host.sequence([])),
        ("envelopes", @host.sequence([])),
        ("replay_issues", @host.sequence([])),
      ])
    } else if @host.same(
        @web.get(request, "url"),
        v("/api/bookkeeper/authorities"),
      ) {
      body = obj([
        ("contract_version", @host.combine(v("registry-"), version)),
        ("grants", @host.sequence([])),
      ])
    } else if @host.same(@web.get(request, "url"), v("/api/wiki/reviews")) {
      body = obj([
        ("schema", v("moonbook.wiki-review-operator.v1")),
        ("ok", v(true)),
        ("original_task_acceptance", v("unevaluated")),
        (
          "items",
          @host.sequence([
            obj([
              ("review_id", v("review-0")),
              ("kind", v("result-review")),
              ("title", @host.combine(v("Queue "), version)),
              ("status", v("pending")),
            ]),
          ]),
        ),
      ])
    } else if @host.same(
        @web.get(request, "url"),
        v("/api/wiki/reviews/inspect"),
      ) {
      body = obj([
        ("schema", v("moonbook.wiki-review-operator.v1")),
        ("ok", v(true)),
        (
          "detail",
          obj([
            ("review_id", v("review-0")),
            ("kind", v("result-review")),
            ("title", @host.combine(v("Detail "), version)),
            ("status", v("pending")),
            ("review_digest", v("digest-review-0")),
            ("review_text", @host.combine(v("Evidence "), version)),
            ("result_text", v("Source")),
            ("evidence_text", v("Evidence")),
            ("review_scope", v("local-book-review")),
            ("original_task_acceptance", v("unevaluated")),
            ("can_resolve", v(true)),
            ("native_binding", @values.absent),
          ]),
        ),
      ])
    } else {
      @web.invoke(request, "reject", [
        @web.create("Error", [
          @host.combine(
            v("Forbidden route in controlled fixture: "),
            @web.get(request, "url"),
          ),
        ]),
      ])
      continue
    }
    @web.invoke(request, "resolve", [
      @web.create("Response", [
        @web.call(@web.global("JSON"), "stringify", [body]),
        obj([
          ("status", v(200)),
          ("headers", obj([("Content-Type", v("application/json"))])),
        ]),
      ]),
    ])
  }
  return @web.create("Promise", [
    v(fn(resolve : V) -> V {
      @host.invoke(@web.global("setTimeout"), [resolve, v(0)])
    }),
  ])
}
