///|
using @values {type V, v}

///|
fn fallback(text : V) -> Bool {
  let doc = @web.global("document")
  let area = @web.call(doc, "createElement", [v("textarea")])
  area.set_with_string("value", text)
  @web.invoke(area, "setAttribute", [v("readonly"), v("")])
  let style = @web.get(area, "style")
  style.set_with_string("position", "fixed")
  style.set_with_string("top", "-9999px")
  style.set_with_string("left", "-9999px")
  let body = @web.get(doc, "body")
  @web.invoke(body, "appendChild", [area])
  defer @web.invoke(body, "removeChild", [area])
  @web.invoke(area, "focus", [])
  @web.invoke(area, "select", [])
  @web.truth(@web.attempt(() => @web.call(doc, "execCommand", [v("copy")])))
}

///|
fn copy_code(text : V, done : (Bool) -> Unit) -> Unit {
  let clipboard = @web.opt(@web.global("navigator"), "clipboard")
  if @web.exists(clipboard) &&
    @web.flag(@web.global("window"), "isSecureContext") {
    let task = @web.attempt(() => @web.call(clipboard, "writeText", [text]))
    if @web.exists(task) {
      @web.invoke(task, "then", [
        v(() => done(true)),
        v(() => done(fallback(text))),
      ])
      return
    }
  }
  done(fallback(text))
}

///|
fn label(button : V, text : V) -> Unit {
  button.set_with_string("textContent", text)
  @web.invoke(button, "setAttribute", [v("data-label"), text])
}

///|
fn main {
  let doc = @web.global("document")
  let labels = @web.get(@web.get(doc, "currentScript"), "dataset")
  @web.invoke(doc, "addEventListener", [
    v("click"),
    v((event : V) => {
      let target = @web.get(event, "target")
      guard @web.exists(@web.opt(target, "closest")) else {
        return @web.undef()
      }
      let button = @web.call(target, "closest", [v(".code-copy")])
      let parent = @web.opt(button, "parentElement")
      guard @web.exists(parent) else { return @web.undef() }
      let code = @web.call(parent, "querySelector", [v("code")])
      guard @web.exists(code) else { return @web.undef() }
      copy_code(v(@web.field(code, "textContent")), ok => {
        label(button, @web.get(labels, if ok { "copied" } else { "failed" }))
        if ok {
          @web.invoke(button, "setAttribute", [v("data-copied"), v("true")])
        }
        @web.invoke(@web.global("window"), "setTimeout", [
          v(() => {
            label(button, @web.get(labels, "copy"))
            if ok {
              @web.invoke(button, "removeAttribute", [v("data-copied")])
            }
          }),
          v(1600),
        ])
      })
      @web.undef()
    }),
  ])
}
