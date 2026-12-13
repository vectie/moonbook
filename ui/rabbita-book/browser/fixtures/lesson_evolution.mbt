///|
pub fn evolution_dom_click(label : V) -> V {
  let node : V = @web.call(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(@web.global("document"), "querySelectorAll", [v("button")]),
          ]),
        ),
      ]).cast(),
    ),
    "find",
    [v(fn(n : V) -> V { v(@host.same(@web.get(n, "textContent"), label)) })],
  )
  if !truthy(node) {
    abort(string(@host.combine(v("Rendered button not found: "), label)))
  }
  if truthy(@web.get(node, "disabled")) {
    abort(string(@host.combine(v("Rendered button disabled: "), label)))
  }
  @web.invoke(node, "click", [])
  @web.undef()
}
