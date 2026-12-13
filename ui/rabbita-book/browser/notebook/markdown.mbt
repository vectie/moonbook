///|
fn markdown_metadata(value : V) -> V {
  return @web.call(
    @web.call(@web.global("JSON"), "stringify", [value]),
    "replace",
    [
      @web.create("RegExp", [v("[<>&]"), v("g")]),
      v((char : V) => {
        @host.lookup(
          obj([("<", v("\\u003c")), (">", v("\\u003e")), ("&", v("\\u0026"))]),
          char,
        )
      }),
    ],
  )
}

///|
fn markdown_notes_text(source_notes : V) -> V {
  let mut text : V = @host.combine(
    @host.combine(v("# Reading notes: "), plain(@web.opt(data, "title"))),
    v("\n\n"),
  )
  text = @host.combine(
    text,
    @host.combine(
      @host.combine(
        v("<!-- moonbook.reader-notes.v1 "),
        markdown_metadata(obj([("title", @web.opt(data, "title"))])),
      ),
      v(" -->\n\n"),
    ),
  )
  text = @host.combine(
    text,
    v("Personal reader notes; not reviewed book claims.\n\n"),
  )
  let ordered : V = @web.call(@web.opt(data, "pages"), "map", [
    v((p : V) => @web.opt(p, "path")),
  ])
  for path in @host.entries(@web.call(source_notes, "keys", [])) {
    if !truthy(@web.call(ordered, "includes", [path])) {
      @web.invoke(ordered, "push", [path])
    }
  }
  for path in @host.entries(ordered) {
    if !truthy(@web.call(source_notes, "has", [path])) {
      continue
    }
    let page : V = @web.call(@web.opt(data, "pages"), "find", [
      v((p : V) => v(same(@web.opt(p, "path"), path))),
    ])
    text = @host.combine(
      text,
      @host.combine(
        @host.combine(
          @host.combine(
            @host.combine(
              v("## "),
              plain(
                if truthy(page) {
                  @web.opt(page, "title")
                } else {
                  @host.combine(v("Removed chapter: "), path)
                },
              ),
            ),
            v("\n\nSource: "),
          ),
          plain(path),
        ),
        v("\n\n"),
      ),
    )
    text = @host.combine(
      text,
      @host.combine(
        @host.combine(
          v("<!-- moonbook.note.v1 "),
          markdown_metadata(obj([("path", path)])),
        ),
        v(" -->\n"),
      ),
    )
    ({
      text = @host.combine(
        text,
        @web.call(
          @web.call(
            @web.call(
              @web.call(@web.call(source_notes, "get", [path]), "replace", [
                @web.create("RegExp", [v("\\r\\n?"), v("g")]),
                v("\n"),
              ]),
              "split",
              [v("\n")],
            ),
            "map",
            [
              v((line : V) => {
                @host.combine(
                  v("> "),
                  @web.call(
                    @web.call(
                      @web.call(line, "replace", [
                        @web.create("RegExp", [v("&"), v("g")]),
                        v("&amp;"),
                      ]),
                      "replace",
                      [@web.create("RegExp", [v("<"), v("g")]), v("&lt;")],
                    ),
                    "replace",
                    [@web.create("RegExp", [v(">"), v("g")]), v("&gt;")],
                  ),
                )
              }),
            ],
          ),
          "join",
          [v("\n")],
        ),
      )
      text
    })
    |> ignore
    text = @host.combine(text, v("\n<!-- /moonbook.note -->\n\n"))
  }
  return text
}

///|
fn export_markdown_notes() -> V {
  if truthy(dirty.val) {
    keep() |> ignore
  }
  download_file(
    markdown_notes_text(notes.val),
    v("text/markdown;charset=utf-8"),
    v("reading-notes.md"),
  )
  |> ignore
  status.set_with_string(
    "textContent",
    v(
      "Markdown notes exported. Edit the quoted lines, keep the MoonBook comments, then import to review changes. JSON archives preserve original line endings.",
    ),
  )
  @web.undef()
}

///|
fn decode_markdown_notes(text : V) -> V {
  if number(@web.opt(@web.create("Blob", [@host.sequence([text])]), "size")) >
    number(max_bytes) {
    abort("Markdown exceeds 5 MiB.")
  }
  let lines : V = @web.call(
    @web.call(
      @web.call(text, "replace", [
        @web.create("RegExp", [v("^\\uFEFF"), v("")]),
        v(""),
      ]),
      "replace",
      [@web.create("RegExp", [v("\\r\\n?"), v("g")]), v("\n")],
    ),
    "split",
    [v("\n")],
  )
  let mut i : V = v(0)
  let fail : V = v(fn(reason : V) -> V {
    abort(
      string(
        @host.combine(
          @host.combine(
            @host.combine(v("Markdown line "), @host.combine(i, v(1))),
            v(": "),
          ),
          reason,
        ),
      ),
    )
  })
  let blanks : V = v(() => {
    while truthy(
            @host.then_value(v(number(i) < number(@web.opt(lines, "length"))), () => {
              @web.call(@web.create("RegExp", [v("^\\s*$"), v("")]), "test", [
                @host.lookup(lines, i),
              ])
            }),
          ) {
      i = @host.combine(i, v(1))
    }
    @web.undef()
  })
  let metadata : V = v((pattern : V, name : V) => {
    let match_value : V = @web.call(
      @host.fallback(@host.lookup(lines, i), () => v("")),
      "match",
      [pattern],
    )
    if !truthy(match_value) {
      @host.invoke(fail, [
        @host.combine(
          @host.combine(v("Keep the "), name),
          v(" comment from a current MoonBook Markdown export."),
        ),
      ])
      |> ignore
    }
    let mut value : V = @web.undef()
    ignore(
      @web.checked(() => {
        value = @web.call(@web.global("JSON"), "parse", [
          @host.lookup(match_value, v(1)),
        ])
        @web.undef()
      }) catch {
        _ => {
          @host.invoke(fail, [
            @host.combine(@host.combine(v("Invalid "), name), v(" JSON.")),
          ])
          |> ignore
          @web.undef()
        }
      },
    )
    if truthy(
        @host.fallback(
          @host.fallback(v(!truthy(value)), () => {
            v(!same(v(@host.type_name(value)), v("object")))
          }),
          () => @web.call(@web.global("Array"), "isArray", [value]),
        ),
      ) {
      @host.invoke(fail, [
        @host.combine(@host.combine(v("Invalid "), name), v(" metadata.")),
      ])
      |> ignore
    }
    i = @host.combine(i, v(1))
    return value
  })
  if !truthy(
      @web.call(
        @host.fallback(@host.lookup(lines, i), () => v("")),
        "startsWith",
        [v("# Reading notes: ")],
      ),
    ) {
    @host.invoke(fail, [v("Expected a current MoonBook Markdown notes export.")])
    |> ignore
  }
  i = @host.combine(i, v(1))
  @host.invoke(blanks, []) |> ignore
  let book : V = @host.invoke(metadata, [
    @web.create("RegExp", [
      v("^<!-- moonbook\\.reader-notes\\.v1 (.*) -->$"),
      v(""),
    ]),
    v("book identity"),
  ])
  @host.invoke(blanks, []) |> ignore
  if !same(
      @host.lookup(lines, i),
      v("Personal reader notes; not reviewed book claims."),
    ) {
    @host.invoke(fail, [v("Keep the reader-commentary notice.")]) |> ignore
  }
  i = @host.combine(i, v(1))
  @host.invoke(blanks, []) |> ignore
  let rows : V = @host.sequence([])
  while number(i) < number(@web.opt(lines, "length")) {
    if !truthy(@web.call(@host.lookup(lines, i), "startsWith", [v("## ")])) {
      @host.invoke(fail, [
        v("Expected a chapter heading; edits belong in quoted note lines."),
      ])
      |> ignore
    }
    i = @host.combine(i, v(1))
    @host.invoke(blanks, []) |> ignore
    if !truthy(
        @web.call(
          @host.fallback(@host.lookup(lines, i), () => v("")),
          "startsWith",
          [v("Source: ")],
        ),
      ) {
      @host.invoke(fail, [v("Keep the displayed source path line.")]) |> ignore
    }
    i = @host.combine(i, v(1))
    @host.invoke(blanks, []) |> ignore
    let entry : V = @host.invoke(metadata, [
      @web.create("RegExp", [v("^<!-- moonbook\\.note\\.v1 (.*) -->$"), v("")]),
      v("chapter identity"),
    ])
    let body : V = @host.sequence([])
    while truthy(
            @host.then_value(v(number(i) < number(@web.opt(lines, "length"))), () => {
              v(!same(@host.lookup(lines, i), v("<!-- /moonbook.note -->")))
            }),
          ) {
      let line : V = @host.lookup(lines, i)
      if truthy(
          @host.then_value(v(!same(line, v(">"))), () => {
            v(!truthy(@web.call(line, "startsWith", [v("> ")])))
          }),
        ) {
        @host.invoke(fail, [
          v(
            "Prefix every note line with > and keep the closing MoonBook comment.",
          ),
        ])
        |> ignore
      }
      @web.call(body, "push", [
        @web.call(
          if same(line, v(">")) {
            v("")
          } else {
            @web.call(line, "slice", [v(2)])
          },
          "replace",
          [
            @web.create("RegExp", [v("&(?:amp|lt|gt);"), v("g")]),
            v((entity : V) => {
              @host.lookup(
                obj([("&amp;", v("&")), ("&lt;", v("<")), ("&gt;", v(">"))]),
                entity,
              )
            }),
          ],
        ),
      ])
      |> ignore
      i = @host.combine(i, v(1))
    }
    if truthy(
        @host.fallback(v(!truthy(@web.opt(body, "length"))), () => {
          v(number(i) >= number(@web.opt(lines, "length")))
        }),
      ) {
      @host.invoke(fail, [
        v("A note needs quoted lines and a closing MoonBook comment."),
      ])
      |> ignore
    }
    @web.invoke(rows, "push", [
      @host.sequence([
        @web.opt(entry, "path"),
        @web.call(body, "join", [v("\n")]),
      ]),
    ])
    if number(@web.opt(rows, "length")) > 10000.0 {
      @host.invoke(fail, [v("At most 10,000 notes can be imported.")]) |> ignore
    }
    i = @host.combine(i, v(1))
    @host.invoke(blanks, []) |> ignore
  }
  let result : V = decode_archive(
    @web.call(@web.global("JSON"), "stringify", [
      obj([
        ("format", v("moonbook.reader-notebook-archive")),
        ("version", v(1)),
        ("title", @web.opt(book, "title")),
        ("notes", rows),
      ]),
    ]),
  )
  result.set_with_string("kind", v("Edited Markdown"))
  return result
}

///|
fn decode_notebook_import(text : V) -> V {
  let clean : V = @web.call(text, "replace", [
    @web.create("RegExp", [v("^\\uFEFF"), v("")]),
    v(""),
  ])
  return if truthy(
      @web.call(@web.call(clean, "trimStart", []), "startsWith", [v("{")]),
    ) {
    decode_archive(clean)
  } else {
    decode_markdown_notes(clean)
  }
}
