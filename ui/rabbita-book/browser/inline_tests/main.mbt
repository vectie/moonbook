///|
using @values {type V, v, obj}

///|
using @testkit {get, expect}

///|
fn load_script(name : String) -> String {
  let folder = match name {
    "reload" | "copy" => "html"
    _ => "wiki"
  }
  let source = @testkit.read("../" + folder + "/" + name + ".generated.mbt")
  let lines : Array[String] = []
  for line in source.split("\n") {
    if line.strip_prefix("  #|") is Some(fragment) {
      lines.push(fragment.to_owned())
    }
  }
  guard lines.length() > 1 else { abort("Missing script " + name) }
  let script = lines.join("\n")
  expect(script.to_lower().contains("</script"), false)
  script
}

///|
fn realm(markup : String) -> V {
  let jsdom = @testkit.require_module("../ui/rabbita-book/node_modules/jsdom")
  let dom : V = get(jsdom, "JSDOM").new([
    v(markup),
    obj([("url", v("https://example.test/"))]),
  ])
  let win = get(dom, "window")
  win.set_with_string("matchMedia", (_query : String) => {
    obj([("matches", v(true))])
  })
  @testkit.context(
    obj([
      ("window", win),
      ("document", get(win, "document")),
      ("URL", get(win, "URL")),
      ("setTimeout", @web.global("setTimeout")),
      ("clearTimeout", @web.global("clearTimeout")),
    ]),
  )
}

///|
fn run(ctx : V, name : String) -> Unit {
  @testkit.execute(load_script(name), ctx) |> ignore
}

///|
fn query(ctx : V, selector : String) -> V {
  @web.call(get(ctx, "document"), "querySelector", [v(selector)])
}

///|
fn current_script(ctx : V) -> Unit {
  @web.invoke(@web.global("Object"), "defineProperty", [
    get(ctx, "document"),
    v("currentScript"),
    obj([("value", query(ctx, "script"))]),
  ])
}

///|
fn main {
  @testkit.scenario("welcome reveals content with reduced motion", () => {
    let ctx = realm("<p class='reveal'>Ready</p>")
    run(ctx, "welcome")
    expect(get(query(ctx, "p"), "className"), "reveal is-visible")
  })
  @testkit.scenario("reader controls update URL, content, and quiz answers", () => {
    let ctx = realm(
      "<body data-page='reader'><button data-reader-choice='apply'></button><p data-reader-panel='learn'></p><p data-reader-panel='apply'></p><button class='quiz-toggle'></button><p class='quiz-answer' hidden>Answer</p>",
    )
    run(ctx, "marketing")
    let apply_panel = query(ctx, "[data-reader-panel=apply]")
    expect(get(apply_panel, "hidden"), true)
    @web.invoke(query(ctx, "button"), "click", [])
    expect(get(apply_panel, "hidden"), false)
    expect(get(ctx, "window.location.search"), "?view=apply")
    @web.invoke(query(ctx, ".quiz-toggle"), "click", [])
    expect(get(query(ctx, ".quiz-answer"), "hidden"), false)
  })
  @testkit.scenario(
    "copy fallback restores localized labels and removes temporary textarea",
    () => {
      let ctx = realm(
        "<div><code>東京</code><button class='code-copy'>复制</button></div><script data-copy='复制' data-copied='已复制' data-failed='失败'></script>",
      )
      current_script(ctx)
      let mut reset = @web.undef()
      get(ctx, "window").set_with_string("setTimeout", (
        fn_value : V,
        delay : Int32,
      ) => {
        expect(delay, 1600)
        reset = fn_value
      })
      get(ctx, "document").set_with_string("execCommand", (command : String) => {
        expect(command, "copy")
        expect(get(query(ctx, "textarea"), "value"), "東京")
        true
      })
      run(ctx, "copy")
      let button = query(ctx, "button")
      @web.invoke(button, "click", [])
      expect(get(button, "textContent"), "已复制")
      expect(query(ctx, "textarea").is_null(), true)
      @web.invoke(reset, "call", [])
      expect(get(button, "dataset.label"), "复制")
    },
  )
  @testkit.scenario(
    "reload listens to the configured endpoint and closes on unload",
    () => {
      let ctx = realm("<script data-reload='/events'></script>")
      current_script(ctx)
      let stream = obj([])
      let mut fired = 0
      let mut closed = false
      stream.set_with_string("addEventListener", (kind : String, listener : V) => {
        stream.set_with_string(kind, listener)
      })
      stream.set_with_string("close", () => closed = true)
      let factory = @web.create("Proxy", [
        @web.global("Array"),
        obj([
          (
            "construct",
            v((_ : V, args : V) => {
              expect(get(args, "0"), "/events")
              stream
            }),
          ),
        ]),
      ])
      ctx.set_with_string("EventSource", factory)
      get(ctx, "window").set_with_string("EventSource", factory)
      ctx.set_with_string("location", obj([("reload", v(() => fired += 1))]))
      run(ctx, "reload")
      @web.invoke(stream, "reload", [])
      expect(fired, 1)
      let event : V = get(ctx, "window.Event").new([v("beforeunload")])
      @web.invoke(get(ctx, "window"), "dispatchEvent", [event])
      expect(closed, true)
    },
  )
  @testkit.scenario("entry redirects to the generated site", () => {
    let mut path = ""
    let ctx = @testkit.context(
      obj([
        ("location", obj([("replace", v((target : String) => path = target))])),
      ]),
    )
    run(ctx, "redirect")
    expect(path, "./generated/index.html")
  })
  @testkit.scenario_async(
    "skill hub loads and filters local fixture data without network access",
    () => {
      @web.promise(() => {
        let markup = StringBuilder()
        for
          id in [
            "skill-list", "search", "detail-name", "detail-path", "detail-category",
            "detail-origin", "detail-snapshots", "editor", "snapshots", "debug",
            "save-btn", "rollback-btn", "refresh-btn", "compare-btn",
          ] {
          markup.write_string("<div id='" + id + "'></div>")
        }
        let ctx = realm(markup.to_string())
        ctx.set_with_string(
          "EventSource",
          @web.create("Proxy", [
            @web.global("Array"),
            obj([("construct", v(() => get(ctx, "window")))]),
          ]),
        )
        ctx.set_with_string("fetch", (path : String) => {
          let body = match path {
            "/api/state" =>
              @testkit.parse(
                "{\"skills\":[{\"name\":\"Git <test>\",\"path\":\"skills/test\",\"content\":\"Body\"}]}",
              )
            "/api/debug" => obj([])
            "/api/snapshots?path=skills%2Ftest" => @testkit.parse("[]")
            _ => abort("Unexpected request " + path)
          }
          @web.call(@web.global("Promise"), "resolve", [
            obj([("json", v(() => body))]),
          ])
        })
        run(ctx, "skillhub")
        @web.wait(() => {
          @web.call(
            @testkit.require_module("node:timers/promises"),
            "setImmediate",
            [],
          )
        })
        |> ignore
        expect(get(query(ctx, "#editor"), "value"), "Body")
        expect(get(query(ctx, "strong"), "textContent"), "Git <test>")
        let search = query(ctx, "#search")
        search.set_with_string("value", "missing")
        let event : V = get(ctx, "window.Event").new([v("input")])
        @web.invoke(search, "dispatchEvent", [event])
        expect(query(ctx, "strong").is_null(), true)
        @web.undef()
      })
    },
  )
}
