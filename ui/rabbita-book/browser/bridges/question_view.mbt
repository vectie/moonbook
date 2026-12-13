///|
pub fn download_decision_text(text : V) -> V {
  let url : V = @web.call(@web.global("URL"), "createObjectURL", [
    @web.create("Blob", [
      @host.sequence([text]),
      obj([("type", v("text/plain;charset=utf-8"))]),
    ]),
  ])
  let a : V = @web.call(@web.global("document"), "createElement", [v("a")])
  a.set_with_string("href", url)
  a.set_with_string("download", v("moonbook-decision.txt"))
  @web.invoke(@web.get(@web.global("document"), "body"), "appendChild", [a])
  defer {
    @web.invoke(a, "remove", [])
    @host.invoke(@web.global("setTimeout"), [
      v(fn() -> V { @web.call(@web.global("URL"), "revokeObjectURL", [url]) }),
      v(1000),
    ])
    |> ignore
  }
  @web.invoke(a, "click", [])
  @web.undef()
}
