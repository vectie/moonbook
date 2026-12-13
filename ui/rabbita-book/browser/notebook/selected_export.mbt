///|
let selected_export_preview : V = @web.element("notebook-selected-preview")

///|
let selected_export_items : V = @web.element("notebook-selected-items")

///|
let selected_export_count : V = @web.element("notebook-selected-count")

///|
let selected_export_message : V = @web.element("notebook-selected-message")

///|
let selected_markdown : V = @web.element("notebook-selected-markdown")

///|
let selected_archive : V = @web.element("notebook-selected-archive")

///|
fn update_selected_export() -> V {
  if !truthy(selected_export.val) {
    return @web.undef()
  }
  let count : V = @web.opt(
    @web.call(
      @host.sequence(
        @host.spread([
          v(
            @web.call(@web.global("Array"), "from", [
              @web.call(@web.opt(selected_export.val, "controls"), "values", []),
            ]),
          ),
        ]).cast(),
      ),
      "filter",
      [v((control : V) => @web.opt(control, "checked"))],
    ),
    "length",
  )
  selected_export_count.set_with_string(
    "textContent",
    @host.combine(
      @host.combine(
        @host.combine(count, v(" of ")),
        @web.opt(@web.opt(selected_export.val, "controls"), "size"),
      ),
      v(" notes selected. Only checked notes will be downloaded."),
    ),
  )
  selected_markdown.set_with_string(
    "disabled",
    @host.put(selected_archive, "disabled", v(same(count, v(0)))),
  )
  @web.undef()
}

///|
fn review_selected_export(current : V, arg_1 : V) -> V {
  let message : V = @host.default_value(arg_1, () => v(""))
  @web.invoke(selected_export_items, "replaceChildren", [])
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
  let controls : V = @web.create("Map", [])
  for path in @host.entries(ordered) {
    let text : V = @web.call(current, "get", [path])
    if !truthy(text) {
      continue
    }
    let page : V = @web.call(pages, "get", [path])
    let field : V = @web.call(@web.global("document"), "createElement", [
      v("fieldset"),
    ])
    let legend : V = @web.call(@web.global("document"), "createElement", [
      v("legend"),
    ])
    legend.set_with_string("textContent", path)
    let context : V = @web.call(@web.global("document"), "createElement", [
      v("p"),
    ])
    context.set_with_string(
      "textContent",
      @host.combine(
        @host.combine(
          if truthy(page) {
            @web.opt(page, "title")
          } else {
            v("Removed chapter")
          },
          v(" · "),
        ),
        if truthy(
            @host.then_value(dirty.val, () => v(same(path, selected.val))),
          ) {
          v("Unsaved draft")
        } else if truthy(persistent.val) {
          v("Saved note")
        } else {
          v("Tab-only note")
        },
      ),
    )
    let content : V = @web.call(@web.global("document"), "createElement", [
      v("pre"),
    ])
    content.set_with_string("textContent", text)
    let label : V = @web.call(@web.global("document"), "createElement", [
      v("label"),
    ])
    label.set_with_string(
      "textContent",
      @host.combine(v("Include in export: "), path),
    )
    let control : V = @web.call(@web.global("document"), "createElement", [
      v("input"),
    ])
    control.set_with_string("type", v("checkbox"))
    @host.put(@web.opt(control, "style"), "width", v("auto")) |> ignore
    control.set_with_string("checked", v(false))
    @web.invoke(control, "addEventListener", [
      v("change"),
      v(update_selected_export),
    ])
    @web.invoke(label, "append", [control])
    @web.invoke(field, "append", [legend, context, content, label])
    @web.invoke(selected_export_items, "append", [field])
    @web.invoke(controls, "set", [path, control])
  }
  selected_export.val = obj([("current", current), ("controls", controls)])
  selected_export_preview.set_with_string("hidden", v(false))
  update_selected_export() |> ignore
  selected_export_message.set_with_string(
    "textContent",
    @host.combine(
      message,
      if truthy(@web.opt(controls, "size")) {
        v(
          "Review full text and check the notes to download. Nothing is selected automatically. Notes and drafts are unchanged.",
        )
      } else {
        v(
          "No nonempty notes to export. Write a note or import an archive first.",
        )
      },
    ),
  )
  @web.undef()
}

///|
fn download_selected_notes(kind : V) -> V {
  if !truthy(selected_export.val) {
    return @web.undef()
  }
  let current : V = snapshot_notes(@web.undef())
  if !truthy(same_notes(current, @web.opt(selected_export.val, "current"))) {
    review_selected_export(
      current,
      v(
        "Notes changed since review. Export selection cleared; review and choose again. ",
      ),
    )
    |> ignore
    return @web.undef()
  }
  let chosen : V = @web.create("Map", [])
  for element_43860 in @host.entries(@web.opt(selected_export.val, "controls")) {
    let group_43860 : V = element_43860
    let path : V = @web.opt(group_43860, "0")
    let control : V = @web.opt(group_43860, "1")
    if truthy(@web.opt(control, "checked")) {
      @web.invoke(chosen, "set", [path, @web.call(current, "get", [path])])
    }
  }
  if !truthy(@web.opt(chosen, "size")) {
    selected_export_message.set_with_string(
      "textContent",
      v("Choose at least one note to export."),
    )
    return @web.undef()
  }
  ignore(
    @web.checked(() => {
      let archive_text : V = @host.combine(
        @web.call(@web.global("JSON"), "stringify", [
          obj([
            ("format", v("moonbook.reader-notebook-archive")),
            ("version", v(1)),
            ("title", @web.opt(data, "title")),
            (
              "notes",
              @host.sequence(
                @host.spread([
                  v(@web.call(@web.global("Array"), "from", [chosen])),
                ]).cast(),
              ),
            ),
          ]),
          @values.absent,
          v(2),
        ]),
        v("\n"),
      )
      decode_archive(archive_text) |> ignore
      if same(kind, v("markdown")) {
        let text : V = markdown_notes_text(chosen)
        decode_markdown_notes(text) |> ignore
        download_file(
          text,
          v("text/markdown;charset=utf-8"),
          v("selected-reading-notes.md"),
        )
        |> ignore
      } else {
        download_file(
          archive_text,
          v("application/json;charset=utf-8"),
          v("selected-reading-notebook.json"),
        )
        |> ignore
      }
      selected_export_message.set_with_string(
        "textContent",
        @host.combine(
          @host.combine(v("Download requested for "), @web.opt(chosen, "size")),
          v(
            " selected notes. Unselected notes are excluded; drafts remain unsaved. Keep a separate full archive for backup.",
          ),
        ),
      )
      @web.undef()
    }) catch {
      problem => {
        let error = problem_info(problem)
        selected_export_message.set_with_string(
          "textContent",
          @host.combine(
            @host.combine(
              v("Cannot export selected notes: "),
              @web.opt(error, "message"),
            ),
            v(" Choose a smaller set or shorten the note, then review again."),
          ),
        )
        @web.undef()
      }
    },
  )
  @web.undef()
}
