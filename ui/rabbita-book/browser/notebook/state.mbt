///|
using @values {type V, v, truthy, number, string, obj}

///|
using @host {same}

///|
let notes : Ref[V] = Ref(@web.undef())

///|
let persistent : Ref[V] = Ref(@web.undef())

///|
let dirty : Ref[V] = Ref(@web.undef())

///|
let selected : Ref[V] = Ref(@web.undef())

///|
let pending : Ref[V] = Ref(@web.undef())

///|
let load_sequence : Ref[V] = Ref(@web.undef())

///|
let reading : Ref[V] = Ref(@web.undef())

///|
let progress_persistent : Ref[V] = Ref(@web.undef())

///|
let progress_changed : Ref[V] = Ref(@web.undef())

///|
let pending_progress : Ref[V] = Ref(@web.undef())

///|
let progress_file_token : Ref[V] = Ref(@web.undef())

///|
let recovery_pending : Ref[V] = Ref(@web.undef())

///|
let selected_export : Ref[V] = Ref(@web.undef())

///|
let data : V = @web.call(@web.global("JSON"), "parse", [
  @web.opt(@web.element("notebook-data"), "textContent"),
])

///|
let chapters : V = @web.element("notebook-chapters")

///|
let editor : V = @web.element("notebook-note")

///|
let status : V = @web.element("notebook-status")

///|
let save : V = @web.element("notebook-save")

///|
let download : V = @web.element("notebook-export")

///|
let open : V = @web.element("notebook-open")

///|
let scope : V = @web.opt(
  @web.create("URL", [v("../"), @web.opt(@web.global("location"), "href")]),
  "href",
)

///|
let key : V = @host.combine(v("moonbook.reader-notebook.v1:"), scope)

///|
fn problem_info(err : Error) -> V {
  obj([("message", v(@web.error_message(err)))])
}

///|
fn read() -> V {
  let raw : V = @web.call(@web.global("localStorage"), "getItem", [key])
  if same(raw, @values.absent) {
    return @web.create("Map", [])
  }
  let value : V = @web.call(@web.global("JSON"), "parse", [raw])
  if truthy(
      @host.fallback(v(!same(@web.opt(value, "version"), v(1))), () => {
        v(
          !truthy(
            @web.call(@web.global("Array"), "isArray", [
              @web.opt(value, "notes"),
            ]),
          ),
        )
      }),
    ) {
    abort("Unsupported notebook")
  }
  let result : V = @web.create("Map", [])
  for row in @host.entries(@web.opt(value, "notes")) {
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              v(!truthy(@web.call(@web.global("Array"), "isArray", [row]))),
              () => v(!same(@web.opt(row, "length"), v(2))),
            ),
            () => {
              v(!same(v(@host.type_name(@host.lookup(row, v(0)))), v("string")))
            },
          ),
          () => {
            v(!same(v(@host.type_name(@host.lookup(row, v(1)))), v("string")))
          },
        ),
      ) {
      abort("Invalid note")
    }
    @web.invoke(result, "set", [
      @host.lookup(row, v(0)),
      @host.lookup(row, v(1)),
    ])
  }
  return result
}

///|
fn refresh_chapters() -> V {
  @web.invoke(chapters, "replaceChildren", [])
  let paths : V = @web.call(@web.opt(data, "pages"), "map", [
    v((page : V) => @web.opt(page, "path")),
  ])
  for path in @host.entries(@web.call(notes.val, "keys", [])) {
    if !truthy(@web.call(paths, "includes", [path])) {
      @web.invoke(paths, "push", [path])
    }
  }
  for path in @host.entries(paths) {
    let page : V = @web.call(@web.opt(data, "pages"), "find", [
      v((page : V) => v(same(@web.opt(page, "path"), path))),
    ])
    let option : V = @web.call(@web.global("document"), "createElement", [
      v("option"),
    ])
    option.set_with_string("value", path)
    option.set_with_string(
      "textContent",
      if truthy(page) {
        @web.opt(page, "title")
      } else {
        @host.combine(v("Removed chapter: "), path)
      },
    )
    @web.invoke(chapters, "append", [option])
  }
  @web.undef()
}

///|
fn show() -> V {
  chapters.set_with_string("value", selected.val)
  editor.set_with_string(
    "value",
    @host.fallback(@web.call(notes.val, "get", [selected.val]), () => v("")),
  )
  let page : V = @web.call(@web.opt(data, "pages"), "find", [
    v((p : V) => v(same(@web.opt(p, "path"), selected.val))),
  ])
  open.set_with_string("hidden", v(!truthy(page)))
  if truthy(page) {
    open.set_with_string(
      "href",
      @web.call(
        @web.call(@web.call(@web.opt(page, "href"), "split", [v("/")]), "map", [
          @web.global("encodeURIComponent"),
        ]),
        "join",
        [v("/")],
      ),
    )
  }
  dirty.val = v(false)
  editor.set_with_string(
    "disabled",
    @host.put(save, "disabled", v(!truthy(selected.val))),
  )
  refresh_discovery() |> ignore
  refresh_reading_progress() |> ignore
  @web.undef()
}

///|
fn keep() -> V {
  if !truthy(selected.val) {
    return @web.undef()
  }
  if truthy(persistent.val) {
    ignore(
      @web.checked(() => {
        notes.val = read()
        @web.undef()
      }) catch {
        _ => {
          persistent.val = v(false)
          @web.undef()
        }
      },
    )
  }
  if truthy(@web.opt(@web.opt(editor, "value"), "length")) {
    @web.invoke(notes.val, "set", [selected.val, @web.opt(editor, "value")])
  } else {
    @web.invoke(notes.val, "delete", [selected.val])
  }
  dirty.val = v(false)
  if truthy(persistent.val) {
    ignore(
      @web.checked(() => {
        @web.invoke(@web.global("localStorage"), "setItem", [
          key,
          @web.call(@web.global("JSON"), "stringify", [
            obj([
              ("version", v(1)),
              (
                "notes",
                @host.sequence(
                  @host.spread([
                    v(@web.call(@web.global("Array"), "from", [notes.val])),
                  ]).cast(),
                ),
              ),
            ]),
          ]),
        ])
        @web.undef()
      }) catch {
        _ => {
          persistent.val = v(false)
          @web.undef()
        }
      },
    )
  }
  status.set_with_string(
    "textContent",
    if truthy(persistent.val) {
      v("Saved in this browser for this book. Export to keep a portable copy.")
    } else {
      v(
        "Kept in this tab only. Browser storage is unavailable; export before leaving.",
      )
    },
  )
  refresh_discovery() |> ignore
  @web.undef()
}

///|
fn plain(text : V) -> V {
  return @web.call(
    @web.call(text, "replace", [
      @web.create("RegExp", [v("[\\r\\n]+"), v("g")]),
      v(" "),
    ]),
    "replace",
    [@web.create("RegExp", [v("[\\\\`*_{}\\[\\]<>#]"), v("g")]), v("\\$&")],
  )
}

///|
fn download_file(text : V, type_value : V, name : V) -> V {
  let url : V = @web.call(@web.global("URL"), "createObjectURL", [
    @web.create("Blob", [@host.sequence([text]), obj([("type", type_value)])]),
  ])
  let link : V = @web.call(@web.global("document"), "createElement", [v("a")])
  link.set_with_string("href", url)
  link.set_with_string("download", name)
  @web.invoke(@web.opt(@web.global("document"), "body"), "append", [link])
  @web.invoke(link, "click", [])
  @web.invoke(link, "remove", [])
  @host.invoke(@web.global("setTimeout"), [
    v(() => @web.call(@web.global("URL"), "revokeObjectURL", [url])),
    v(1000),
  ])
  |> ignore
  @web.undef()
}
