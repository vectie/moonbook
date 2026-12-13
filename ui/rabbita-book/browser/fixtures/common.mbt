///|
using @values {type V, v, number, string, truthy, obj}

///|
fn problem_info(err : Error) -> V {
  obj([("message", v(@web.error_message(err)))])
}

///|
/// Use a constructible proxy so the production code can instantiate EventSource.
fn event_source_factory(sources : V, multiple : Bool) -> V {
  @web.create("Proxy", [
    @web.global("Array"),
    obj([
      (
        "construct",
        v((_target : V, args : V) => {
          let listeners = obj([])
          let source = obj([
            ("endpoint", @web.get(args, "0")),
            ("listeners", listeners),
            ("closed", v(0)),
          ])
          source.set_with_string("addEventListener", (name : String, handle : V) => {
            if multiple {
              if !@web.exists(@web.get(listeners, name)) {
                listeners.set_with_string(name, @host.sequence([]))
              }
              @web.invoke(@web.get(listeners, name), "push", [handle])
            } else {
              listeners.set_with_string(name, handle)
            }
          })
          source.set_with_string("close", () => {
            source.set_with_string(
              "closed",
              number(@web.get(source, "closed")) + 1.0,
            )
          })
          source.set_with_string("emit", (name : String, data : V) => {
            let list = @web.get(listeners, name)
            if @web.exists(list) {
              for callback in @host.entries(list) {
                @host.invoke(callback, [obj([("data", data)])]) |> ignore
              }
            }
          })
          @web.invoke(sources, "push", [source])
          source
        }),
      ),
    ]),
  ])
}
