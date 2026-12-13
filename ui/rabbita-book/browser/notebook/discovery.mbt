///|
let query : V = @web.element("notebook-query")

///|
let filter : V = @web.element("notebook-filter")

///|
let matches : V = @web.element("notebook-matches")

///|
let match_status : V = @web.element("notebook-matches-status")

///|
fn refresh_discovery() -> V {
  let was_persistent : V = persistent.val
  let current : V = snapshot_notes(@web.undef())
  if truthy(@host.then_value(was_persistent, () => v(!truthy(persistent.val)))) {
    status.set_with_string(
      "textContent",
      v(
        "Browser storage is unavailable or unreadable. Notes stay in this tab; export before leaving. Existing stored data is untouched.",
      ),
    )
  }
  refresh_recovery_sources(current) |> ignore
  let terms : V = @web.call(
    @web.call(
      @web.call(
        @web.call(@web.opt(query, "value"), "trim", []),
        "toLocaleLowerCase",
        [],
      ),
      "split",
      [@web.create("RegExp", [v("\\s+"), v("")])],
    ),
    "filter",
    [@web.global("Boolean")],
  )
  let pages : V = @web.create("Map", [
    @web.call(@web.opt(data, "pages"), "map", [
      v((page : V) => @host.sequence([@web.opt(page, "path"), page])),
    ]),
  ])
  let ordered : V = @host.sequence(
    @host.spread([
      v(@web.call(@web.global("Array"), "from", [@web.call(pages, "keys", [])])),
    ]).cast(),
  )
  for path in @host.entries(@web.call(current, "keys", [])) {
    if !truthy(@web.call(pages, "has", [path])) {
      @web.invoke(ordered, "push", [path])
    }
  }
  @web.invoke(matches, "replaceChildren", [])
  let mut total : V = v(0)
  let mut count : V = v(0)
  for path in @host.entries(ordered) {
    let text : V = @web.call(current, "get", [path])
    if !truthy(text) {
      continue
    }
    total = @host.combine(total, v(1))
    let page : V = @web.call(pages, "get", [path])
    let draft : V = @host.then_value(dirty.val, () => {
      v(same(path, selected.val))
    })
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.then_value(v(same(@web.opt(filter, "value"), v("draft"))), () => {
              v(!truthy(draft))
            }),
            () => {
              @host.then_value(v(same(@web.opt(filter, "value"), v("saved"))), () => {
                @host.fallback(draft, () => v(!truthy(persistent.val)))
              })
            },
          ),
          () => {
            @host.then_value(v(same(@web.opt(filter, "value"), v("removed"))), () =>
              page)
          },
        ),
      ) {
      continue
    }
    let title : V = if truthy(page) {
      @web.opt(page, "title")
    } else {
      @host.combine(v("Removed chapter: "), path)
    }
    let haystack : V = @web.call(
      @host.combine(
        @host.combine(
          @host.combine(@host.combine(title, v("\n")), path),
          v("\n"),
        ),
        text,
      ),
      "toLocaleLowerCase",
      [],
    )
    if !truthy(
        @web.call(terms, "every", [
          v((term : V) => @web.call(haystack, "includes", [term])),
        ]),
      ) {
      continue
    }
    count = @host.combine(count, v(1))
    let row : V = @web.call(@web.global("document"), "createElement", [v("li")])
    let button : V = @web.call(@web.global("document"), "createElement", [
      v("button"),
    ])
    button.set_with_string("type", v("button"))
    button.set_with_string(
      "textContent",
      @host.combine(v("Open note: "), title),
    )
    let detail : V = @web.call(@web.global("document"), "createElement", [
      v("p"),
    ])
    detail.set_with_string(
      "textContent",
      @host.combine(
        @host.combine(path, v(" · ")),
        if truthy(draft) {
          v("Unsaved draft")
        } else if truthy(persistent.val) {
          v("Saved note")
        } else {
          v("Tab-only note")
        },
      ),
    )
    let excerpt : V = @web.call(@web.global("document"), "createElement", [
      v("p"),
    ])
    let lower : V = @web.call(text, "toLocaleLowerCase", [])
    let positions : V = @web.call(
      @web.call(terms, "map", [
        v((term : V) => @web.call(lower, "indexOf", [term])),
      ]),
      "filter",
      [v((index : V) => v(number(index) >= 0.0))],
    )
    let start : V = if truthy(@web.opt(positions, "length")) {
      @web.call(@web.global("Math"), "max", [
        v(0),
        v(
          number(
            @web.call(
              @web.global("Math"),
              "min",
              @host.spread([
                v(@web.call(@web.global("Array"), "from", [positions])),
              ]).cast(),
            ),
          ) -
          50.0,
        ),
      ])
    } else {
      v(0)
    }
    excerpt.set_with_string(
      "textContent",
      @host.combine(
        @host.combine(
          if truthy(start) {
            v("…")
          } else {
            v("")
          },
          @web.call(text, "slice", [start, @host.combine(start, v(220))]),
        ),
        if number(@web.opt(text, "length")) >
          number(@host.combine(start, v(220))) {
          v("…")
        } else {
          v("")
        },
      ),
    )
    @web.call(button, "addEventListener", [
      v("click"),
      v(() => {
        if truthy(
            @host.then_value(v(same(path, selected.val)), () => dirty.val),
          ) {
          @web.invoke(editor, "focus", [])
          return @web.undef()
        }
        if truthy(dirty.val) {
          keep() |> ignore
        } else if truthy(persistent.val) {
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
        if truthy(
            @host.then_value(v(!truthy(@web.call(pages, "has", [path]))), () => {
              v(!truthy(@web.call(notes.val, "has", [path])))
            }),
          ) {
          refresh_discovery() |> ignore
          status.set_with_string(
            "textContent",
            v(
              "That note is no longer available. Search results were refreshed.",
            ),
          )
          return @web.undef()
        }
        selected.val = path
        refresh_chapters() |> ignore
        show() |> ignore
        @web.invoke(editor, "focus", [])
        @web.undef()
      }),
    ])
    |> ignore
    @web.invoke(row, "append", [button, detail, excerpt])
    @web.invoke(matches, "append", [row])
  }
  match_status.set_with_string(
    "textContent",
    @host.combine(
      @host.combine(
        @host.combine(@host.combine(count, v(" of ")), total),
        v(" notes. "),
      ),
      if truthy(count) {
        v("Open a result to edit it.")
      } else if truthy(total) {
        v("No matches. Try different words or clear the filters.")
      } else {
        v("No notes yet. Write a chapter note below.")
      },
    ),
  )
  @web.undef()
}
