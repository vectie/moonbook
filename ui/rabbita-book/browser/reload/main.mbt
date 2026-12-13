///|
fn main {
  let window = @web.global("window")
  if @web.exists(@web.get(window, "EventSource")) {
    let script = @web.get(@web.global("document"), "currentScript")
    let endpoint = @web.call(script, "getAttribute", [@web.value("data-reload")])
    let stream = @web.create("EventSource", [endpoint])
    @web.invoke(stream, "addEventListener", [
      @web.value("reload"),
      @web.value(() => @web.invoke(@web.global("location"), "reload", [])),
    ])
    @web.invoke(window, "addEventListener", [
      @web.value("beforeunload"),
      @web.value(() => {
        @web.attempt(() => @web.call(stream, "close", [])) |> ignore
      }),
    ])
  }
}
