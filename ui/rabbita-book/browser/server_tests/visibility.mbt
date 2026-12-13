///|
/// Run the shipped reader in an isolated, file-free browser fixture. Store
/// appended nodes so both search and the article can be checked after a click.
fn fake_node() -> V {
  let handlers = obj([])
  let appended = @host.sequence([])
  obj([
    ("handlers", handlers),
    ("appended", appended),
    ("dataset", obj([])),
    ("append", v((child : V) => @web.invoke(appended, "push", [child]))),
    ("focus", v(() => ())),
    ("setAttribute", v((_ : V, _ : V) => ())),
    (
      "addEventListener",
      v((name : String, handler : V) => handlers.set_with_string(name, handler)),
    ),
    ("querySelectorAll", v(() => @host.sequence([]))),
  ])
}

///|
async fn verify_visibility(book : V, app : V) -> Unit {
  let nodes : Map[String, V] = Map([])
  fn select(key : String) -> V {
    if !nodes.contains(key) {
      nodes[key] = fake_node()
    }
    nodes[key]
  }
  let fixture = @testkit.parse(@testkit.stringify(book))
  let secret = "advancednotesmarker"
  let page = "advancedpagemarker"
  @testkit.get(fixture, "pages.2").set_with_string("title", page)
  @web.invoke(@testkit.get(fixture, "pages.0.blocks"), "push", [
    obj([
      ("kind", v("paragraph")),
      ("text", v(secret)),
      ("visibility", v("advanced")),
    ]),
  ])
  let fetch = (file : String) => {
    let ok = file == "./coursebook.json"
    @web.call(@web.global("Promise"), "resolve", [
      obj([
        ("ok", v(ok)),
        ("status", v(if ok { 200 } else { 404 })),
        ("json", v(() => fixture)),
      ]),
    ])
  }
  let body = obj([("classList", obj([("remove", v((_ : V) => ()))]))])
  let doc = obj([
    ("createElement", v(fake_node)),
    ("documentElement", obj([])),
    ("querySelector", v(select)),
    ("querySelectorAll", v(() => @host.sequence([]))),
    ("body", body),
  ])
  let location = @web.create("URL", [v("https://reader.example/")])
  let window = obj([
    ("location", location),
    ("addEventListener", v((_ : V, _ : V) => ())),
    ("scrollTo", v(() => ())),
  ])
  let sandbox = @testkit.context(
    obj([
      ("document", doc),
      ("window", window),
      ("URL", @web.global("URL")),
      ("fetch", v(fetch)),
      ("history", obj([("replaceState", v(() => ()))])),
      ("queueMicrotask", @web.global("queueMicrotask")),
      ("setTimeout", @web.global("setTimeout")),
      ("TextEncoder", @web.global("TextEncoder")),
      ("TextDecoder", @web.global("TextDecoder")),
    ]),
  )
  @testkit.execute(string(app), sandbox) |> ignore
  await_value(
    @web.call(@testkit.require_module("node:timers/promises"), "setImmediate", []),
  )
  |> ignore
  let problem = @web.field(select("[data-error-message]"), "textContent")
  @testkit.expect(problem, "")
  let input = @testkit.get(select("[data-search-input]"), "handlers.input")
  let toggle = @testkit.get(select("[data-toggle-advanced]"), "handlers.click")
  for advanced in [false, true, false] {
    let article = @web.get(select("[data-page-body]"), "appended")
    @testkit.expect(@testkit.stringify(article).contains(secret), advanced)
    @testkit.expect(
      @web.get(select("[data-advanced-meta]"), "hidden"),
      !advanced,
    )
    for word in [secret, page] {
      @host.invoke(input, [obj([("target", obj([("value", v(word))]))])])
      |> ignore
      let last = @web.call(
        @web.get(select("[data-search-results]"), "appended"),
        "at",
        [v(-1)],
      )
      @testkit.expect(
        @web.field(last, "className"),
        if advanced {
          "search-result"
        } else {
          "search-empty"
        },
      )
    }
    article.set_with_string("length", 0)
    @host.invoke(toggle, []) |> ignore
  }
}
