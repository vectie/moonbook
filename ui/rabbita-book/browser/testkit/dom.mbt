///|
/// Browser fixture shared by the static search and notebook script tests.
pub fn element(tag : String) -> V {
  let events = @web.create("Map", [])
  let node = obj([
    ("tag", v(tag)),
    ("textContent", v("")),
    ("value", v("")),
    ("disabled", v(false)),
    ("hidden", v(false)),
    ("style", obj([])),
    ("events", events),
    ("children", v(([] : FixedArray[V]))),
  ])
  let append = (a : V, b : V, c : V, d : V, e : V, f : V) => {
    for child in [a, b, c, d, e, f] {
      if !child.is_undefined() {
        @web.invoke(get(node, "children"), "push", [child])
      }
    }
  }
  let fire = (name : V, event : V) => {
    let listener = @web.call(events, "get", [name])
    if @web.exists(listener) {
      (listener.apply([if event.is_undefined() { obj([]) } else { event }]) : V)
    } else {
      @web.undef()
    }
  }
  node.set_with_string("append", append)
  node.set_with_string("replaceChildren", (child : V) => {
    node.set_with_string("children", ([] : FixedArray[V]))
    if !child.is_undefined() {
      @web.invoke(get(node, "children"), "push", [child])
    }
  })
  node.set_with_string("addEventListener", (name : V, callback : V) => {
    @web.invoke(events, "set", [name, callback])
  })
  node.set_with_string("fire", fire)
  node.set_with_string("click", () => fire(v("click"), obj([])))
  node.set_with_string("remove", () => ())
  node.set_with_string("focus", () => node.set_with_string("focused", true))
  node.set_with_string("dispatch", (name : V) => {
    let mut prevented = false
    fire(name, obj([("preventDefault", v(() => prevented = true))])) |> ignore
    prevented
  })
  @web.invoke(@web.global("Object"), "defineProperty", [
    node,
    v("innerHTML"),
    obj([
      ("set", v((_ : V) => (abort("Source text must never be HTML") : Unit))),
    ]),
  ])
  node
}
