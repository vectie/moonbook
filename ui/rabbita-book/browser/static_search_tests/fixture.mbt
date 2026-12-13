///|
fn mount(input : V) -> V {
  let pages = @host.default_value(input, () => generated)
  let elements = obj([])
  for name in ["data", "form", "query", "status", "results", "previous", "next"] {
    elements.set_with_string(name, @testkit.element(name))
  }
  @web.get(elements, "data").set_with_string(
    "textContent",
    @testkit.stringify(pages),
  )
  let document = obj([
    (
      "getElementById",
      v((id : String) => {
        guard id.strip_prefix("book-search-") is Some(key) else { abort(id) }
        @web.get(elements, key.to_owned())
      }),
    ),
    (
      "createElement",
      v((tag : String) => {
        if !["li", "a", "p"].contains(tag) {
          abort(tag)
        }
        @testkit.element(tag)
      }),
    ),
  ])
  @web.invoke(vm, "runInNewContext", [
    script,
    obj([
      ("document", document),
      ("fetch", v(() => (abort("Unexpected network") : V))),
    ]),
    obj([("timeout", v(2000))]),
  ])
  elements.set_with_string("search", (value : V) => {
    let input = @web.get(elements, "query")
    input.set_with_string("value", value)
    @web.invoke(input, "dispatch", [v("input")])
  })
  for
    (key, path) in [
      ("titles", "children.0.textContent"),
      ("links", "children.0.href"),
      ("excerpts", "children.2.textContent"),
    ] {
    elements.set_with_string(key, () => {
      let rows = @host.entries(@testkit.get(elements, "results.children"))
      @values.array(rows.map(row => @testkit.get(row, path)))
    })
  }
  elements
}
