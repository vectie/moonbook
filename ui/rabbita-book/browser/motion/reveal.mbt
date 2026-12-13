///|
using @values {type V, v, number, obj, string}

///|
fn show(node : V) -> Unit {
  @web.invoke(@web.get(node, "classList"), "add", [v("is-visible")])
}

///|
fn angle(value : Double) -> String {
  string(@web.call(v(value), "toFixed", [v(2)]))
}

///|
fn install_tilt(node : V) -> Unit {
  let style = @web.get(node, "style")
  let on_move = (event : V) => {
    let rect = @web.call(node, "getBoundingClientRect", [])
    let x = (
        number(@web.get(event, "clientX")) - number(@web.get(rect, "left"))
      ) /
      number(@web.get(rect, "width")) -
      0.5
    let y = (number(@web.get(event, "clientY")) - number(@web.get(rect, "top"))) /
      number(@web.get(rect, "height")) -
      0.5
    style.set_with_string(
      "transform",
      "perspective(1200px) rotateX(" +
      angle(-y * 5.0) +
      "deg) rotateY(" +
      angle(x * 7.0) +
      "deg) translateY(-2px)",
    )
  }
  @web.invoke(node, "addEventListener", [v("pointermove"), v(on_move)])
  @web.invoke(node, "addEventListener", [
    v("pointerleave"),
    v(() => style.set_with_string("transform", "")),
  ])
}

///|
/// Shared by the welcome page and the generated reader and marketing pages.
pub fn install() -> Bool {
  let window = @web.global("window")
  let doc = @web.global("document")
  let reduced = @web.flag(
    @web.call(window, "matchMedia", [v("(prefers-reduced-motion: reduce)")]),
    "matches",
  )
  let nodes = @web.call(doc, "querySelectorAll", [v(".reveal")])
  if !reduced && @web.exists(@web.get(window, "IntersectionObserver")) {
    let observe = (entries : V, observer : V) => {
      for entry in @host.entries(entries) {
        if @web.flag(entry, "isIntersecting") {
          let node = @web.get(entry, "target")
          show(node)
          @web.invoke(observer, "unobserve", [node])
        }
      }
    }
    let observer = @web.create("IntersectionObserver", [
      v(observe),
      obj([("threshold", v(0.16))]),
    ])
    for node in @host.entries(nodes) {
      @web.invoke(observer, "observe", [node])
    }
  } else {
    for node in @host.entries(nodes) {
      show(node)
    }
  }
  if !reduced {
    for node in @host.entries(@web.call(doc, "querySelectorAll", [v(".tilt")])) {
      install_tilt(node)
    }
  }
  reduced
}
