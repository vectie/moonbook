///|
let archive_export : V = @web.element("notebook-archive-export")

///|
let archive_file : V = @web.element("notebook-archive-file")

///|
let preview : V = @web.element("notebook-archive-preview")

///|
let summary : V = @web.element("notebook-archive-summary")

///|
let conflicts : V = @web.element("notebook-archive-conflicts")

///|
let import_items : V = @web.element("notebook-archive-items")

///|
let import_selection : V = @web.element("notebook-archive-selection")

///|
let select_all_imports : V = @web.element("notebook-archive-all")

///|
let select_no_imports : V = @web.element("notebook-archive-none")

///|
let apply : V = @web.element("notebook-archive-apply")

///|
let cancel : V = @web.element("notebook-archive-cancel")

///|
let max_bytes : V = v(5 * 1024 * 1024)

///|
fn snapshot_notes(arg_0 : V) -> V {
  let include_draft : V = @host.default_value(arg_0, () => v(true))
  let mut result : V = @web.create("Map", [notes.val])
  if truthy(persistent.val) {
    ignore(
      @web.checked(() => {
        result = read()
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
      @host.then_value(@host.then_value(include_draft, () => dirty.val), () => {
        selected.val
      }),
    ) {
    if truthy(@web.opt(@web.opt(editor, "value"), "length")) {
      @web.invoke(result, "set", [selected.val, @web.opt(editor, "value")])
    } else {
      @web.invoke(result, "delete", [selected.val])
    }
  }
  return result
}

///|
fn decode_archive(text : V) -> V {
  if number(@web.opt(@web.create("Blob", [@host.sequence([text])]), "size")) >
    number(max_bytes) {
    abort("Archive exceeds 5 MiB.")
  }
  let value : V = @web.call(@web.global("JSON"), "parse", [text])
  if truthy(
      @host.fallback(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(v(!truthy(value)), () => {
                  v(
                    !same(
                      @web.opt(value, "format"),
                      v("moonbook.reader-notebook-archive"),
                    ),
                  )
                }),
                () => v(!same(@web.opt(value, "version"), v(1))),
              ),
              () => {
                v(
                  !same(
                    v(@host.type_name(@web.opt(value, "title"))),
                    v("string"),
                  ),
                )
              },
            ),
            () => {
              v(number(@web.opt(@web.opt(value, "title"), "length")) > 4096.0)
            },
          ),
          () => {
            v(
              !truthy(
                @web.call(@web.global("Array"), "isArray", [
                  @web.opt(value, "notes"),
                ]),
              ),
            )
          },
        ),
        () => v(number(@web.opt(@web.opt(value, "notes"), "length")) > 10000.0),
      ),
    ) {
    abort(
      "Expected a MoonBook notebook archive version 1 (up to 10,000 notes).",
    )
  }
  let result : V = @web.create("Map", [])
  for row in @host.entries(@web.opt(value, "notes")) {
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    v(
                      !truthy(@web.call(@web.global("Array"), "isArray", [row])),
                    ),
                    () => v(!same(@web.opt(row, "length"), v(2))),
                  ),
                  () => {
                    v(
                      !same(
                        v(@host.type_name(@host.lookup(row, v(0)))),
                        v("string"),
                      ),
                    )
                  },
                ),
                () => v(!truthy(@web.opt(@host.lookup(row, v(0)), "length"))),
              ),
              () => {
                v(number(@web.opt(@host.lookup(row, v(0)), "length")) > 4096.0)
              },
            ),
            () => {
              v(!same(v(@host.type_name(@host.lookup(row, v(1)))), v("string")))
            },
          ),
          () => @web.call(result, "has", [@host.lookup(row, v(0))]),
        ),
      ) {
      abort("Invalid or duplicate chapter note. No notes were imported.")
    }
    @web.invoke(result, "set", [
      @host.lookup(row, v(0)),
      @host.lookup(row, v(1)),
    ])
  }
  return obj([("title", @web.opt(value, "title")), ("notes", result)])
}

///|
fn clear_preview() -> V {
  pending.val = @values.absent
  preview.set_with_string("hidden", v(true))
  @web.invoke(conflicts, "replaceChildren", [])
  @web.invoke(import_items, "replaceChildren", [])
  apply.set_with_string("disabled", v(true))
  import_selection.set_with_string("textContent", v(""))
  select_all_imports.set_with_string(
    "disabled",
    @host.put(select_no_imports, "disabled", v(true)),
  )
  @web.undef()
}

///|
fn same_notes(left : V, right : V) -> V {
  return @host.then_value(
    v(same(@web.opt(left, "size"), @web.opt(right, "size"))),
    () => {
      @web.call(
        @host.sequence(
          @host.spread([v(@web.call(@web.global("Array"), "from", [left]))]).cast(),
        ),
        "every",
        [
          v((arg_0 : V) => {
            let group_6768 : V = arg_0
            let path : V = @web.opt(group_6768, "0")
            let text : V = @web.opt(group_6768, "1")
            @host.then_value(@web.call(right, "has", [path]), () => {
              v(same(@web.call(right, "get", [path]), text))
            })
          }),
        ],
      )
    },
  )
}

///|
fn refresh_import_selection() -> V {
  if !truthy(pending.val) {
    return @web.undef()
  }
  let count : V = @web.opt(
    @web.call(
      @host.sequence(
        @host.spread([
          v(
            @web.call(@web.global("Array"), "from", [
              @web.call(@web.opt(pending.val, "included"), "values", []),
            ]),
          ),
        ]).cast(),
      ),
      "filter",
      [v((control : V) => @web.opt(control, "checked"))],
    ),
    "length",
  )
  import_selection.set_with_string(
    "textContent",
    @host.combine(
      @host.combine(
        @host.combine(count, v(" of ")),
        @web.opt(@web.opt(pending.val, "included"), "size"),
      ),
      v(
        " incoming notes selected. Unselected notes and kept-current drafts stay unchanged.",
      ),
    ),
  )
  apply.set_with_string("disabled", v(same(count, v(0))))
  @web.undef()
}

///|
fn prepare(archive : V, current : V, arg_2 : V, arg_3 : V) -> V {
  let message : V = @host.default_value(arg_2, () => v(""))
  let initially_selected : V = @host.default_value(arg_3, () => v(true))
  @web.invoke(conflicts, "replaceChildren", [])
  @web.invoke(import_items, "replaceChildren", [])
  let choices : V = @web.create("Map", [])
  let included : V = @web.create("Map", [])
  let mut added : V = v(0)
  let mut identical : V = v(0)
  let mut changed : V = v(0)
  let mut removed : V = v(0)
  for element_7750 in @host.entries(@web.opt(archive, "notes")) {
    let group_7750 : V = element_7750
    let path : V = @web.opt(group_7750, "0")
    let text : V = @web.opt(group_7750, "1")
    let page : V = @web.call(@web.opt(data, "pages"), "find", [
      v((page : V) => v(same(@web.opt(page, "path"), path))),
    ])
    if !truthy(page) {
      removed = @host.combine(removed, v(1))
    }
    let kind : V = if !truthy(@web.call(current, "has", [path])) {
      v("New note")
    } else if same(@web.call(current, "get", [path]), text) {
      v("Identical note")
    } else {
      v("Conflicting note; choose below")
    }
    let item : V = @web.call(@web.global("document"), "createElement", [
      v("fieldset"),
    ])
    let item_path : V = @web.call(@web.global("document"), "createElement", [
      v("legend"),
    ])
    item_path.set_with_string("textContent", path)
    let item_context : V = @web.call(@web.global("document"), "createElement", [
      v("p"),
    ])
    item_context.set_with_string(
      "textContent",
      @host.combine(
        @host.combine(kind, v(" · ")),
        if truthy(page) {
          @web.opt(page, "title")
        } else {
          v("Removed chapter")
        },
      ),
    )
    let item_text : V = @web.call(@web.global("document"), "createElement", [
      v("pre"),
    ])
    item_text.set_with_string("textContent", text)
    let include_label : V = @web.call(
      @web.global("document"),
      "createElement",
      [v("label")],
    )
    include_label.set_with_string(
      "textContent",
      @host.combine(v("Include incoming note for "), path),
    )
    let checkbox : V = @web.call(@web.global("document"), "createElement", [
      v("input"),
    ])
    checkbox.set_with_string("type", v("checkbox"))
    @host.put(@web.opt(checkbox, "style"), "width", v("auto")) |> ignore
    checkbox.set_with_string("checked", initially_selected)
    @web.invoke(checkbox, "addEventListener", [
      v("change"),
      v(refresh_import_selection),
    ])
    @web.invoke(include_label, "append", [checkbox])
    @web.invoke(item, "append", [
      item_path, item_context, item_text, include_label,
    ])
    @web.invoke(import_items, "append", [item])
    @web.invoke(included, "set", [path, checkbox])
    if !truthy(@web.call(current, "has", [path])) {
      added = @host.combine(added, v(1))
      continue
    }
    if same(@web.call(current, "get", [path]), text) {
      identical = @host.combine(identical, v(1))
      continue
    }
    changed = @host.combine(changed, v(1))
    let field : V = @web.call(@web.global("document"), "createElement", [
      v("fieldset"),
    ])
    let legend : V = @web.call(@web.global("document"), "createElement", [
      v("legend"),
    ])
    legend.set_with_string("textContent", path)
    let local_label : V = @web.call(@web.global("document"), "createElement", [
      v("p"),
    ])
    local_label.set_with_string("textContent", v("Current note"))
    let local_text : V = @web.call(@web.global("document"), "createElement", [
      v("pre"),
    ])
    local_text.set_with_string("textContent", @web.call(current, "get", [path]))
    let incoming_label : V = @web.call(
      @web.global("document"),
      "createElement",
      [v("p")],
    )
    incoming_label.set_with_string("textContent", v("Imported note"))
    let incoming_text : V = @web.call(
      @web.global("document"),
      "createElement",
      [v("pre")],
    )
    incoming_text.set_with_string("textContent", text)
    let label : V = @web.call(@web.global("document"), "createElement", [
      v("label"),
    ])
    label.set_with_string(
      "textContent",
      @host.combine(v("Choose note for "), path),
    )
    let choice : V = @web.call(@web.global("document"), "createElement", [
      v("select"),
    ])
    let keep_local : V = @web.call(@web.global("document"), "createElement", [
      v("option"),
    ])
    keep_local.set_with_string("value", v("keep"))
    keep_local.set_with_string("textContent", v("Keep current note"))
    let use_import : V = @web.call(@web.global("document"), "createElement", [
      v("option"),
    ])
    use_import.set_with_string("value", v("import"))
    use_import.set_with_string("textContent", v("Use imported note"))
    @web.invoke(choice, "append", [keep_local, use_import])
    choice.set_with_string("value", v("keep"))
    @web.invoke(label, "append", [choice])
    @web.invoke(field, "append", [
      legend, local_label, local_text, incoming_label, incoming_text, label,
    ])
    @web.invoke(conflicts, "append", [field])
    @web.invoke(choices, "set", [path, choice])
  }
  summary.set_with_string(
    "textContent",
    @host.combine(
      @host.combine(
        @host.combine(
          @host.combine(
            @host.combine(
              @host.combine(
                @host.combine(
                  @host.combine(
                    @host.combine(
                      @host.combine(
                        @host.combine(
                          @host.combine(
                            message,
                            @host.fallback(@web.opt(archive, "kind"), () => {
                              v("Archive")
                            }),
                          ),
                          v(" from “"),
                        ),
                        @web.opt(archive, "title"),
                      ),
                      v("”: "),
                    ),
                    added,
                  ),
                  v(" new, "),
                ),
                identical,
              ),
              v(" identical, "),
            ),
            changed,
          ),
          v(" conflicting notes. "),
        ),
        removed,
      ),
      v(
        " notes refer to paths outside this book's current chapters. Selected imports remain available as removed-chapter notes. Inspect each incoming note and choose which to checkbox.",
      ),
    ),
  )
  pending.val = obj([
    ("archive", archive),
    ("current", current),
    ("choices", choices),
    ("included", included),
  ])
  preview.set_with_string("hidden", v(false))
  select_all_imports.set_with_string(
    "disabled",
    @host.put(
      select_no_imports,
      "disabled",
      v(!truthy(@web.opt(included, "size"))),
    ),
  )
  refresh_import_selection() |> ignore
  status.set_with_string(
    "textContent",
    v("Preview ready. Existing notes and unsaved text have not been changed."),
  )
  @web.undef()
}
