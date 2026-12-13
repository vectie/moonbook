///|
using @values {type V, v, obj}

///|
let read_file_sync : V = @web.get(
  @testkit.require_module("node:fs"),
  "readFileSync",
)

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let vm : V = @testkit.require_module("node:vm")

///|
let test_value : V = @testkit.require_module("node:test")

///|
let html : V = @host.invoke(read_file_sync, [
  @host.lookup(@web.opt(@web.global("process"), "argv"), v(2)),
  v("utf8"),
])

///|
let script : V = @host.lookup(
  @web.call(html, "match", [
    @web.create("RegExp", [
      v("<script id=\"whole-book-print-script\">([\\s\\S]*?)<\\/script>"),
      v(""),
    ]),
  ]),
  v(1),
)

///|
/// print is explicit and repeated clicks work without network or persistent state
fn check_print_is_explicit_and_repeated_clicks_work_without() -> V {
  let mut prints : V = v(0)
  let events : V = @web.create("Map", [])
  let button : V = obj([
    ("hidden", v(true)),
    (
      "addEventListener",
      v((name : V, callback : V) => {
        @web.call(assertion, "equal", [name, v("click")]) |> ignore
        @web.call(assertion, "equal", [
          @web.call(events, "has", [name]),
          v(false),
        ])
        |> ignore
        @web.call(events, "set", [name, callback]) |> ignore
        @web.undef()
      }),
    ),
  ])
  @web.call(vm, "runInNewContext", [
    script,
    obj([
      (
        "document",
        obj([
          (
            "getElementById",
            v((id : V) => {
              @web.call(assertion, "equal", [id, v("print-book")]) |> ignore
              return button
            }),
          ),
        ]),
      ),
      (
        "window",
        obj([
          (
            "print",
            v(() => {
              ({
                let prior = prints
                ({
                  prints = @host.combine(prints, v(1))
                  prints
                })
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
    obj([("timeout", v(1000))]),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(button, "hidden"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [prints, v(0)]) |> ignore
  @host.invoke(@web.call(events, "get", [v("click")]), []) |> ignore
  @host.invoke(@web.call(events, "get", [v("click")]), []) |> ignore
  @web.call(assertion, "equal", [prints, v(2)]) |> ignore
  @web.undef()
}

///|
fn main {
  @web.call(assertion, "ok", [
    script,
    v("inspect the script actually emitted by the native renderer"),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "print is explicit and repeated clicks work without network or persistent state",
    ),
    v(check_print_is_explicit_and_repeated_clicks_work_without),
  ])
  |> ignore
}
