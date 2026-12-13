///|
using @values {type V, v, obj, get, text, string, truthy}

///|
#module("node:module")
extern "js" fn loader(path : V) -> V = "createRequire"

///|
#module("node:util")
extern "js" fn sites(count : Int32) -> V = "getCallSites"

///|
let void_elements : Set[String] = Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param",
  "source", "track", "wbr",
])

///|
let booleans : Set[String] = Set([
  "open", "checked", "disabled", "selected", "required", "multiple", "autofocus",
  "readonly", "hidden", "controls", "loop", "muted", "autoplay", "async", "defer",
  "novalidate", "formnovalidate", "reversed", "ismap", "nomodule", "allowfullscreen",
  "playsinline",
])

///|
fn escape(source : String) -> String {
  source
  .replace_all(old="&", new="&amp;")
  .replace_all(old="<", new="&lt;")
  .replace_all(old=">", new="&gt;")
}

///|
fn serialize(node : V, out : StringBuilder) -> Unit {
  match (node.get_with_string("nodeType") : Int32) {
    3 => {
      let raw = text(node, "parentElement.namespaceURI") ==
        "http://www.w3.org/1999/xhtml" &&
        ["script", "style"].contains(text(node, "parentElement.localName"))
      let value = text(node, "data")
      out.write_string(if raw { value } else { escape(value) })
    }
    8 => out.write_string("<!--" + text(node, "data") + "-->")
    1 => {
      let name = text(node, "localName")
      let ns = text(node, "namespaceURI")
      out.write_string("<" + name)
      if ns == "http://www.w3.org/2000/svg" &&
        name == "svg" &&
        !truthy(@web.call(node, "hasAttribute", [v("xmlns")])) {
        out.write_string(" xmlns=\"" + ns + "\"")
      }
      for attr in @host.entries(get(node, "attributes")) {
        let key = text(attr, "name")
        let value = text(attr, "value")
        out.write_string(" " + key)
        if value != "" || !booleans.contains(key) {
          let quoted = escape(value)
            .replace_all(old="\"", new="&quot;")
            .replace_all(old="'", new="&#39;")
          out.write_string("=\"" + quoted + "\"")
        }
      }
      out.write_string(">")
      if ns == "http://www.w3.org/1999/xhtml" && void_elements.contains(name) {
        return
      }
      let source = if name == "template" && truthy(get(node, "content")) {
        get(node, "content")
      } else {
        node
      }
      for child in @host.entries(get(source, "childNodes")) {
        serialize(child, out)
      }
      out.write_string("</" + name + ">")
    }
    _ =>
      for child in @host.entries(get(node, "childNodes")) {
        serialize(child, out)
      }
  }
}

///|
/// Copy live DOM form values into a detached clone, omitting only framework
/// bootstrap and comment nodes tracked while the original application mounted.
fn project(original : V, copy : V, markers : V, normalize : Bool) -> Unit {
  let name = text(original, "localName")
  if name == "input" {
    let value = text(original, "value")
    if value != "" || truthy(@web.call(original, "hasAttribute", [v("value")])) {
      @web.invoke(copy, "setAttribute", [v("value"), v(value)])
    }
  } else if name == "textarea" {
    copy.set_with_string("textContent", get(original, "value"))
    return
  } else if name == "template" && truthy(get(original, "content")) {
    project(get(original, "content"), get(copy, "content"), markers, normalize)
  }
  if name == "option" || name == "input" {
    let key = if name == "option" { "selected" } else { "checked" }
    if truthy(get(original, key)) {
      @web.invoke(copy, "setAttribute", [v(key), v("")])
    } else {
      @web.invoke(copy, "removeAttribute", [v(key)])
    }
  }
  let copies = @host.entries(get(copy, "childNodes"))
  for i, source in @host.entries(get(original, "childNodes")) {
    if normalize && truthy(@web.call(markers, "has", [source])) {
      @web.invoke(copies[i], "remove", [])
    } else {
      project(source, copies[i], markers, normalize)
    }
  }
}

///|
fn blocked() -> V {
  abort("DOM projection must not make network requests")
}

///|
#export_name("renderWithDOM")
pub fn render_with_dom(mount : V, rabbita_snapshot : V, realm : V) -> String {
  let scope = if @web.exists(realm) { realm } else { @js.globalThis }
  let url = @web.create("URL", [get(sites(1), "0.scriptName")])
  let load = loader(url)
  let module_ : V = load.apply(["jsdom"])
  let dom : V = get(module_, "JSDOM").new([
    v(
      "<!doctype html><html><body><div id=\"rabbita-test-root\"></div></body></html>",
    ),
    obj([("url", v("http://localhost.test/")), ("pretendToBeVisual", v(true))]),
  ])
  let window = get(dom, "window")
  let document = get(window, "document")
  let root = @web.call(document, "getElementById", [v("rabbita-test-root")])
  let markers = @web.create("WeakSet", [])
  let make = @web.call(get(document, "createComment"), "bind", [document])
  document.set_with_string(
    "createComment",
    v((label : String) => {
      let comment = @host.invoke(make, [v(label)])
      if label == "start" || label == "end" {
        @web.invoke(markers, "add", [comment])
      }
      comment
    }),
  )
  let observer : V = get(window, "MutationObserver").new([v(() => ())])
  let object = @web.global("Object")
  let names = Set([
    "window", "document", "navigator", "location", "history", "Node", "Element",
    "HTMLElement", "SVGElement", "HTMLInputElement", "HTMLTextAreaElement", "HTMLSelectElement",
    "HTMLButtonElement", "HTMLDialogElement", "Event", "MouseEvent", "KeyboardEvent",
    "CustomEvent", "Text", "DocumentFragment", "MutationObserver", "requestAnimationFrame",
    "cancelAnimationFrame", "fetch",
  ])
  for key in @host.entries(@web.call(object, "getOwnPropertyNames", [window])) {
    let name = string(key)
    if (name.has_prefix("HTML") || name.has_prefix("SVG")) &&
      name.has_suffix("Element") {
      names.insert(name)
    }
  }
  let previous : Map[String, V] = Map([])
  let out = StringBuilder()
  let result = try {
    @web.checked(() => {
      for name in names {
        previous[name] = @web.call(object, "getOwnPropertyDescriptor", [
          scope,
          v(name),
        ])
        let value = match name {
          "window" => window
          "fetch" => v(blocked)
          "requestAnimationFrame" | "cancelAnimationFrame" =>
            @web.call(get(window, name), "bind", [window])
          _ => get(window, name)
        }
        @web.invoke(object, "defineProperty", [
          scope,
          v(name),
          obj([
            ("configurable", v(true)),
            ("writable", v(true)),
            ("value", value),
          ]),
        ])
      }
      @web.invoke(observer, "observe", [root, obj([("childList", v(true))])])
      @host.invoke(mount, [v("rabbita-test-root")]) |> ignore
      let normalize = truthy(rabbita_snapshot)
      if normalize {
        let records = @web.call(observer, "takeRecords", [])
        let bootstrap = get(records, "0.addedNodes.0")
        if !@host.same(get(records, "0.target"), root) ||
          string(get(records, "0.addedNodes.length")) != "1" ||
          text(bootstrap, "localName") != "div" ||
          string(get(bootstrap, "childNodes.length")) != "0" {
          abort("Unsupported Rabbita mount bootstrap")
        }
        @web.invoke(markers, "add", [bootstrap])
      }
      let snapshot = @web.call(root, "cloneNode", [v(true)])
      project(root, snapshot, markers, normalize)
      for child in @host.entries(get(snapshot, "childNodes")) {
        serialize(child, out)
      }
      @web.undef()
    })
    |> ignore
    None
  } catch {
    err => Some(err.to_string())
  }
  @web.invoke(observer, "disconnect", [])
  @web.invoke(window, "close", [])
  for name, descriptor in previous {
    if truthy(descriptor) {
      @web.invoke(object, "defineProperty", [scope, v(name), descriptor])
    } else {
      @web.invoke(@web.global("Reflect"), "deleteProperty", [scope, v(name)])
    }
  }
  if result is Some(message) {
    abort(message)
  }
  out.to_string()
}
