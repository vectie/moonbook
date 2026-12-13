///|
using @values {type V, v, truthy, number, string, obj}

///|
using @host {same}

///|
let file_meta : V = @testkit.file_meta()

///|
async fn await_value(promise : V) -> V {
  @web.wait(() => promise)
}

///|
let read_file_sync : V = @web.get(
  @testkit.require_module("node:fs"),
  "readFileSync",
)

///|
let write_file_sync : V = @web.get(
  @testkit.require_module("node:fs"),
  "writeFileSync",
)

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let vm : V = @testkit.require_module("node:vm")

///|
let test_value : V = @testkit.require_module("node:test")

///|
let from_source : V = v(
  same(
    @host.lookup(@web.opt(@web.global("process"), "argv"), v(2)),
    v("--source"),
  ),
)

///|
let html : V = if truthy(from_source) {
  v("")
} else {
  @host.invoke(read_file_sync, [
    @host.lookup(@web.opt(@web.global("process"), "argv"), v(2)),
    v("utf8"),
  ])
}

///|
let data : V = if truthy(from_source) {
  obj([
    ("title", v("Aurora")),
    (
      "pages",
      @host.sequence([
        obj([
          ("title", v("Introduction")),
          ("path", v("intro.md")),
          ("href", v("../intro.html")),
        ]),
        obj([
          ("title", v("Nested chapter")),
          ("path", v("nested/README.md")),
          ("href", v("../nested/index.html")),
        ]),
      ]),
    ),
  ])
} else {
  @web.call(@web.global("JSON"), "parse", [
    @host.lookup(
      @web.call(html, "match", [
        @web.create("RegExp", [
          v(
            "<script id=\"notebook-data\" type=\"application\\/json\">([\\s\\S]*?)<\\/script>",
          ),
          v(""),
        ]),
      ]),
      v(1),
    ),
  ])
}

///|
let script : V = if truthy(from_source) {
  embedded(v("notebook.generated.mbt"))
} else {
  @host.lookup(
    @web.call(html, "match", [
      @web.create("RegExp", [
        v("<script id=\"notebook-script\">([\\s\\S]*?)<\\/script>"),
        v(""),
      ]),
    ]),
    v(1),
  )
}

///|
let archive : V = v((notes : V, arg_1 : V) => {
  let title : V = @host.default_value(arg_1, () => v("A source book"))
  @web.call(@web.global("JSON"), "stringify", [
    obj([
      ("format", v("moonbook.reader-notebook-archive")),
      ("version", v(1)),
      ("title", title),
      ("notes", notes),
    ]),
  ])
})

///|
let state : V = v((app : V) => {
  @host.sequence(
    @host.spread([
      v(
        @web.call(@web.global("Array"), "from", [
          @web.call(@web.opt(app, "store"), "entries", []),
        ]),
      ),
    ]).cast(),
  )
})

///|
let status : V = v((app : V) => {
  @web.opt(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-status")]),
    "textContent",
  )
})

///|
let rows : V = v((app : V) => {
  @web.opt(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-matches")]),
    "children",
  )
})

///|
let progress_key : V = v(
  "moonbook.reader-progress.v1:https://example.test/library/aurora/",
)

///|
let progress_text : V = v((app : V) => {
  @web.opt(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-progress-status")]),
    "textContent",
  )
})

///|
let progress : V = v((app : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @web.call(@web.opt(app, "store"), "get", [progress_key]),
  ])
})

///|
let mark : V = v((app : V) => {
  @web.call(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-read-toggle")]),
    "click",
    [],
  )
})

///|
let next : V = v((app : V) => {
  @web.call(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-next-unread")]),
    "click",
    [],
  )
})

///|
let progress_store_key : V = v(
  "moonbook.reader-progress.v1:https://example.test/library/aurora/",
)

///|
let progress_packet : V = v((arg_0 : V, arg_1 : V, arg_2 : V) => {
  let read : V = @host.default_value(arg_0, () => {
    @host.sequence([v("intro.md")])
  })
  let last : V = @host.default_value(arg_1, () => v("intro.md"))
  let title : V = @host.default_value(arg_2, () => v("Aurora"))
  @web.call(@web.global("JSON"), "stringify", [
    obj([
      ("format", v("moonbook.reader-progress-archive")),
      ("version", v(1)),
      ("title", title),
      ("read", read),
      ("last", last),
    ]),
  ])
})

///|
let notebook_key : V = v(
  "moonbook.reader-notebook.v1:https://example.test/library/aurora/",
)

///|
let recovery_id : V = v((app : V, name : V) => {
  @web.call(@web.opt(app, "ids"), "get", [
    @host.combine(v("notebook-recovery-"), name),
  ])
})

///|
let import_rows : V = v((app : V) => {
  @web.opt(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-archive-items")]),
    "children",
  )
})

///|
let clear_imports : V = v((app : V) => {
  @web.call(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-archive-none")]),
    "click",
    [],
  )
})

///|
let saved_notes : V = v((app : V) => {
  @web.create("Map", [
    @web.opt(
      @web.call(@web.global("JSON"), "parse", [
        @web.call(@web.opt(app, "store"), "get", [
          v("moonbook.reader-notebook.v1:https://example.test/library/aurora/"),
        ]),
      ]),
      "notes",
    ),
  ])
})

///|
let export_message : V = v((app : V) => {
  @web.opt(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-selected-message")]),
    "textContent",
  )
})

///|
fn embedded(file : V) -> V {
  return @web.call(
    @web.call(
      @web.call(
        @web.call(
          @host.invoke(read_file_sync, [
            @web.create("URL", [
              @host.combine(v("../html/"), file),
              @web.opt(file_meta, "url"),
            ]),
            v("utf8"),
          ]),
          "split",
          [v("\n")],
        ),
        "filter",
        [
          v((line : V) => {
            @web.call(@web.create("RegExp", [v("^\\s*#\\|"), v("")]), "test", [
              line,
            ])
          }),
        ],
      ),
      "map",
      [
        v((line : V) => {
          @web.call(line, "replace", [
            @web.create("RegExp", [v("^\\s*#\\|"), v("")]),
            v(""),
          ])
        }),
      ],
    ),
    "join",
    [v("\n")],
  )
}

///|
/// emitted metadata follows SUMMARY and note text survives reload and chapter navigation
fn check_emitted_metadata_follows_summary_and_note_text_survives() -> V {
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(data, "pages"), "length"),
    v(2),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
    v("nested/README.md"),
  ])
  |> ignore
  let a : V = boot(@web.undef())
  @web.call(a, "edit", [v("First note 東京 😀\nSecond line")]) |> ignore
  @web.call(a, "save", []) |> ignore
  @web.call(a, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v(""),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]), "href"),
    v("../nested/index.html"),
  ])
  |> ignore
  @web.call(a, "edit", [v("Nested note")]) |> ignore
  @web.call(a, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("First note 東京 😀\nSecond line"),
  ])
  |> ignore
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(b, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Nested note"),
  ])
  |> ignore
  @web.call(b, "edit", [v("")]) |> ignore
  @web.call(b, "save", []) |> ignore
  let c : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(c, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(c, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v(""),
  ])
  |> ignore
  @web.undef()
}

///|
/// same title at another book URL has its own notebook
fn check_same_title_at_another_book_url_has_its() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "edit", [v("Aurora private note")]) |> ignore
  @web.call(a, "save", []) |> ignore
  let b : V = boot(
    obj([
      ("store", @web.opt(a, "store")),
      ("href", v("https://example.test/library/other/__moonbook/notebook.html")),
    ]),
  )
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v(""),
  ])
  |> ignore
  @web.call(b, "edit", [v("Other book note")]) |> ignore
  @web.call(b, "save", []) |> ignore
  @web.call(assertion, "equal", [@web.opt(@web.opt(a, "store"), "size"), v(2)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(
        @web.opt(boot(obj([("store", @web.opt(a, "store"))])), "ids"),
        "get",
        [v("notebook-note")],
      ),
      "value",
    ),
    v("Aurora private note"),
  ])
  |> ignore
  @web.undef()
}

///|
/// export includes unsaved text in SUMMARY order and emits inert multiline notes
fn check_export_includes_unsaved_text_in_summary_order_and() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Nested note")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("<script>bad()</script>\n東京 & complete")])
      |> ignore
      let text : V = await_value(@web.call(a, "export", []))
      @web.call(assertion, "ok", [
        @web.call(text, "includes", [v("Source: intro.md")]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        v(
          number(@web.call(text, "indexOf", [v("Source: intro.md")])) <
          number(@web.call(text, "indexOf", [v("Source: nested/README.md")])),
        ),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(text, "includes", [
          v("> &lt;script&gt;bad()&lt;/script&gt;\n> 東京 &amp; complete"),
        ]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(text, "includes", [
          v("Personal reader notes; not reviewed book claims."),
        ]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(@web.opt(a, "body"), "children"), "at", [
            v(-number(v(1))),
          ]),
          "download",
        ),
        v("reading-notes.md"),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(a, "revoked"),
        @host.sequence([v("blob:reading-notes")]),
      ])
      |> ignore
      if truthy(@host.lookup(@web.opt(@web.global("process"), "argv"), v(3))) {
        @host.invoke(write_file_sync, [
          @host.lookup(@web.opt(@web.global("process"), "argv"), v(3)),
          text,
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// blocked storage and quota failures retain notes for export and warn on departure
fn check_blocked_storage_and_quota_failures_retain_notes_for() -> V {
  v(
    @web.promise(() => {
      for
        options in @host.entries(
          @host.sequence([
            obj([("failRead", v(true))]),
            obj([("failWrite", v(true))]),
          ]),
        ) {
        let a : V = boot(options)
        @web.call(a, "edit", [v("Keep this during failure")]) |> ignore
        @web.call(a, "save", []) |> ignore
        @web.call(assertion, "match", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-status")]),
            "textContent",
          ),
          @web.create("RegExp", [v("tab only"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "ok", [
          @web.call(await_value(@web.call(a, "export", [])), "includes", [
            v("Keep this during failure"),
          ]),
        ])
        |> ignore
        let mut prevented : V = v(false)
        let event : V = obj([
          (
            "preventDefault",
            v(() => {
              ({
                prevented = v(true)
                prevented
              })
              |> ignore
              @web.undef()
            }),
          ),
        ])
        @host.invoke(
          @web.call(@web.opt(a, "windowEvents"), "get", [v("beforeunload")]),
          [event],
        )
        |> ignore
        @web.call(assertion, "equal", [prevented, v(true)]) |> ignore
        @web.call(assertion, "equal", [
          @web.opt(@web.opt(a, "store"), "size"),
          v(0),
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// malformed or newer stored notebook is preserved while a tab-only notebook remains usable
fn check_malformed_or_newer_stored_notebook_is_preserved_while() -> V {
  v(
    @web.promise(() => {
      for
        raw in @host.entries(
          @host.sequence([
            v("{broken"),
            v("{\"version\":2,\"notes\":[]}"),
            v("{\"version\":1,\"notes\":[[1,\"wrong\"]]}"),
          ]),
        ) {
        let key : V = v(
          "moonbook.reader-notebook.v1:https://example.test/library/aurora/",
        )
        let store : V = @web.create("Map", [
          @host.sequence([@host.sequence([key, raw])]),
        ])
        let a : V = boot(obj([("store", store)]))
        @web.call(a, "edit", [v("Temporary note")]) |> ignore
        @web.call(a, "save", []) |> ignore
        @web.call(assertion, "equal", [@web.call(store, "get", [key]), raw])
        |> ignore
        @web.call(assertion, "ok", [
          @web.call(await_value(@web.call(a, "export", [])), "includes", [
            v("Temporary note"),
          ]),
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// rebuild retains notes for renamed or removed chapters and exports them explicitly
fn check_rebuild_retains_notes_for_renamed_or_removed_chapters() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Earlier context")]) |> ignore
      @web.call(a, "save", []) |> ignore
      let b : V = boot(
        obj([
          ("store", @web.opt(a, "store")),
          (
            "payload",
            @host.merge([
              obj([]),
              data,
              obj([
                (
                  "pages",
                  @host.sequence([@host.lookup(@web.opt(data, "pages"), v(0))]),
                ),
              ]),
            ]),
          ),
        ]),
      )
      let text : V = await_value(@web.call(b, "export", []))
      @web.call(assertion, "ok", [
        @web.call(text, "includes", [v("Removed chapter: nested/README.md")]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(text, "includes", [v("Earlier context")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// saving one chapter merges changes and deletions from another tab
fn check_saving_one_chapter_merges_changes_and_deletions_from() -> V {
  let a : V = boot(@web.undef())
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(a, "edit", [v("First")]) |> ignore
  @web.call(a, "save", []) |> ignore
  @web.call(b, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(b, "edit", [v("Second")]) |> ignore
  @web.call(b, "save", []) |> ignore
  @web.call(a, "edit", [v("Updated first")]) |> ignore
  @web.call(a, "save", []) |> ignore
  let c : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(c, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(c, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Second"),
  ])
  |> ignore
  @web.call(c, "edit", [v("")]) |> ignore
  @web.call(c, "save", []) |> ignore
  @web.call(a, "edit", [v("Final first")]) |> ignore
  @web.call(a, "save", []) |> ignore
  let d : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(d, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(d, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v(""),
  ])
  |> ignore
  @web.undef()
}

///|
/// empty books disable editor and export a valid empty brief
fn check_empty_books_disable_editor_and_export_a_valid() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(
        obj([
          (
            "payload",
            @host.merge([obj([]), data, obj([("pages", @host.sequence([]))])]),
          ),
        ]),
      )
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-save")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(await_value(@web.call(a, "export", [])), "startsWith", [
          v("# Reading notes:"),
        ]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// archive round trip moves exact Unicode multiline drafts to another book URL and can be edited again
fn check_archive_round_trip_moves_exact_unicode_multiline_drafts() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [
        v("Nested 😀\r\nContext & <script>literal</script>"),
      ])
      |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Unsaved 東京\nline two")]) |> ignore
      let before : V = @host.invoke(state, [a])
      let text : V = await_value(@web.call(a, "archive", []))
      @web.call(assertion, "deepEqual", [
        @host.invoke(state, [a]),
        before,
        v("archive export does not implicitly save a draft"),
      ])
      |> ignore
      let payload : V = @web.call(@web.global("JSON"), "parse", [text])
      @web.call(assertion, "equal", [
        @web.opt(payload, "format"),
        v("moonbook.reader-notebook-archive"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(payload, "notes"), "length"),
        v(2),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(@web.opt(a, "body"), "children"), "at", [
            v(-number(v(1))),
          ]),
          "download",
        ),
        v("reading-notebook.json"),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        v(!truthy(@web.call(text, "includes", [v("https://example.test/")]))),
        v("no browser URL is exported"),
      ])
      |> ignore
      let b : V = boot(
        obj([("href", v("https://other.test/moved/__moonbook/notebook.html"))]),
      )
      await_value(@web.call(b, "import", [text])) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(b, "store"), "size"),
        v(0),
        v("preview is non-mutating"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-archive-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("2 new"), v("")]),
      ])
      |> ignore
      @web.call(b, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Unsaved 東京\nline two"),
      ])
      |> ignore
      @web.call(b, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Nested 😀\r\nContext & <script>literal</script>"),
      ])
      |> ignore
      @web.call(b, "edit", [v("Revised after transfer")]) |> ignore
      @web.call(b, "save", []) |> ignore
      let reloaded : V = boot(
        obj([
          ("store", @web.opt(b, "store")),
          ("href", v("https://other.test/moved/__moonbook/notebook.html")),
        ]),
      )
      @web.call(reloaded, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reloaded, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Revised after transfer"),
      ])
      |> ignore
      await_value(
        @web.call(reloaded, "import", [await_value(@web.call(b, "archive", []))]),
      )
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(reloaded, "ids"), "get", [
            v("notebook-archive-summary"),
          ]),
          "textContent",
        ),
        @web.create("RegExp", [v("0 new, 2 identical, 0 conflicting"), v("")]),
      ])
      |> ignore
      @web.call(reloaded, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.opt(
            @web.call(@web.global("JSON"), "parse", [
              await_value(@web.call(reloaded, "archive", [])),
            ]),
            "notes",
          ),
          "length",
        ),
        v(2),
        v("repeat imports do not duplicate notes"),
      ])
      |> ignore
      if truthy(@host.lookup(@web.opt(@web.global("process"), "argv"), v(4))) {
        @host.invoke(write_file_sync, [
          @host.lookup(@web.opt(@web.global("process"), "argv"), v(4)),
          text,
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// conflicts display inert text and default to preserving current drafts; choices replace only selected notes
fn check_conflicts_display_inert_text_and_default_to_preserving() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Current first")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Current nested draft")]) |> ignore
      let before : V = @host.invoke(state, [a])
      let text : V = @host.invoke(archive, [
        @host.sequence([
          @host.sequence([
            @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
            v("Imported <img onerror=\"bad()\">"),
          ]),
          @host.sequence([
            @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
            v("Imported nested"),
          ]),
          @host.sequence([v("older.md"), v("Retained old note")]),
        ]),
        v("<script>not executed</script>"),
      ])
      await_value(@web.call(a, "import", [text])) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Current nested draft"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("1 new, 0 identical, 2 conflicting"), v("")]),
      ])
      |> ignore
      let fields : V = @web.opt(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-conflicts")]),
        "children",
      )
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(@web.opt(@host.lookup(fields, v(0)), "children"), v(4)),
          "textContent",
        ),
        v("Imported <img onerror=\"bad()\">"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.lookup(@web.call(a, "choices", []), v(0)), "value"),
        v("keep"),
      ])
      |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(0)),
        "value",
        v("import"),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Current nested draft"),
      ])
      |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Imported <img onerror=\"bad()\">"),
      ])
      |> ignore
      @web.call(a, "select", [v("older.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Retained old note"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "disabled",
        ),
        v(false),
      ])
      |> ignore
      @web.call(a, "edit", [v("Old note edited")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(assertion, "ok", [
        @web.call(await_value(@web.call(a, "export", [])), "includes", [
          v("Removed chapter: older.md"),
        ]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(await_value(@web.call(a, "export", [])), "includes", [
          v("Old note edited"),
        ]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// cancel is non-mutating and importing does not remove unrelated local notes
fn check_cancel_is_non_mutating_and_importing_does_not() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Unrelated saved note")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Unsaved unchanged")]) |> ignore
      let before : V = @host.invoke(state, [a])
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("old.md"), v("Incoming")])]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "cancel", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Unsaved unchanged"),
      ])
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("old.md"), v("Incoming")])]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      let notes : V = @web.create("Map", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(@web.call(a, "archive", [])),
          ]),
          "notes",
        ),
      ])
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
        ]),
        v("Unrelated saved note"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
        ]),
        v("Unsaved unchanged"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [v("old.md")]),
        v("Incoming"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// edited draft or another tab change refreshes preview before any import write
fn check_edited_draft_or_another_tab_change_refreshes_preview() -> V {
  v(
    @web.promise(() => {
      for
        change in @host.entries(
          @host.sequence([v("draft"), v("other tab"), v("other tab deletion")]),
        ) {
        let a : V = boot(@web.undef())
        @web.call(a, "edit", [v("Before")]) |> ignore
        @web.call(a, "save", []) |> ignore
        await_value(
          @web.call(a, "import", [
            @host.invoke(archive, [
              @host.sequence([
                @host.sequence([
                  @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
                  v("Incoming"),
                ]),
              ]),
            ]),
          ]),
        )
        |> ignore
        @host.put(
          @host.lookup(@web.call(a, "choices", []), v(0)),
          "value",
          v("import"),
        )
        |> ignore
        if truthy(v(same(change, v("draft")))) {
          @web.call(a, "edit", [v("New draft")]) |> ignore
        } else {
          let b : V = boot(obj([("store", @web.opt(a, "store"))]))
          @web.call(b, "edit", [
            if truthy(v(same(change, v("other tab")))) {
              v("Other tab edit")
            } else {
              v("")
            },
          ])
          |> ignore
          @web.call(b, "save", []) |> ignore
        }
        let before : V = @host.invoke(state, [a])
        @web.call(a, "apply", []) |> ignore
        @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
        |> ignore
        @web.call(assertion, "match", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-summary")]),
            "textContent",
          ),
          @web.create("RegExp", [v("Notes changed since the preview"), v("")]),
        ])
        |> ignore
        if truthy(@web.opt(@web.call(a, "choices", []), "length")) {
          @web.call(assertion, "equal", [
            @web.opt(@host.lookup(@web.call(a, "choices", []), v(0)), "value"),
            v("keep"),
          ])
          |> ignore
        }
        @web.call(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-all")]),
          "click",
          [],
        )
        |> ignore
        @web.call(a, "apply", []) |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
            "value",
          ),
          if truthy(v(same(change, v("draft")))) {
            v("New draft")
          } else if truthy(v(same(change, v("other tab")))) {
            v("Other tab edit")
          } else {
            v("Incoming")
          },
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// malformed, duplicate, oversized and unsupported archives preserve notes and drafts
fn check_malformed_duplicate_oversized_and_unsupported_archives_preserve_notes() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Saved")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "edit", [v("Draft stays")]) |> ignore
      let before : V = @host.invoke(state, [a])
      let invalid : V = @host.sequence([
        v("{broken"),
        v("null"),
        v("{}"),
        @web.call(@web.global("JSON"), "stringify", [
          obj([
            ("format", v("moonbook.reader-notebook-archive")),
            ("version", v(2)),
            ("title", v("Book")),
            ("notes", @host.sequence([])),
          ]),
        ]),
        @host.invoke(archive, [
          @host.sequence([
            @host.sequence([v("x.md"), v("a")]),
            @host.sequence([v("x.md"), v("b")]),
          ]),
        ]),
        @host.invoke(archive, [
          @host.sequence([@host.sequence([v(3), v("number key")])]),
        ]),
        @host.invoke(archive, [
          @host.sequence([@host.sequence([v("x"), obj([])])]),
        ]),
        @host.invoke(archive, [
          @host.sequence([@host.sequence([v(""), v("empty path")])]),
        ]),
        @host.invoke(archive, [
          @host.sequence([
            @host.sequence([
              @web.call(v("x"), "repeat", [v(4097)]),
              v("bad path"),
            ]),
          ]),
        ]),
        @host.invoke(archive, [
          @web.call(@web.global("Array"), "from", [
            obj([("length", v(10001))]),
            v((__value : V, i : V) => {
              @host.sequence([@host.combine(v("x"), i), v("note")])
            }),
          ]),
        ]),
        @host.invoke(archive, [
          @host.sequence([
            @host.sequence([
              v("x"),
              @web.call(v("x"), "repeat", [
                v(number(v(number(v(5)) * number(v(1024)))) * number(v(1024))),
              ]),
            ]),
          ]),
        ]),
      ])
      for text in @host.entries(invalid) {
        await_value(@web.call(a, "import", [text])) |> ignore
        @web.call(assertion, "match", [
          @host.invoke(status, [a]),
          @web.create("RegExp", [v("Cannot import"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-preview")]),
            "hidden",
          ),
          v(true),
        ])
        |> ignore
        @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
        |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
            "value",
          ),
          v("Draft stays"),
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// interrupted file reads cannot restore cancelled or superseded previews
fn check_interrupted_file_reads_cannot_restore_cancelled_or_superseded() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      let mut finish : V = @web.undef()
      let slow : V = @web.call(a, "import", [
        v(""),
        obj([
          ("size", v(1)),
          (
            "text",
            v(() => {
              @web.create("Promise", [
                v((resolve : V) => {
                  ({
                    finish = resolve
                    finish
                  })
                  |> ignore
                  @web.undef()
                }),
              ])
            }),
          ),
        ]),
      ])
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-preview")]),
          "hidden",
        ),
        v(false),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-apply")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @web.call(a, "cancel", []) |> ignore
      @host.invoke(finish, [
        @host.invoke(archive, [
          @host.sequence([
            @host.sequence([v("cancelled.md"), v("Must not appear")]),
          ]),
        ]),
      ])
      |> ignore
      await_value(slow) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-preview")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      let slow2 : V = @web.call(a, "import", [
        v(""),
        obj([
          ("size", v(1)),
          (
            "text",
            v(() => {
              @web.create("Promise", [
                v((resolve : V) => {
                  ({
                    finish = resolve
                    finish
                  })
                  |> ignore
                  @web.undef()
                }),
              ])
            }),
          ),
        ]),
      ])
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("new.md"), v("Newest")])]),
          ]),
        ]),
      )
      |> ignore
      @host.invoke(finish, [
        @host.invoke(archive, [
          @host.sequence([@host.sequence([v("stale.md"), v("Stale")])]),
        ]),
      ])
      |> ignore
      await_value(slow2) |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(@web.call(a, "archive", [])),
          ]),
          "notes",
        ),
        @host.sequence([@host.sequence([v("new.md"), v("Newest")])]),
      ])
      |> ignore
      await_value(
        @web.call(a, "import", [
          v(""),
          obj([
            (
              "text",
              v(() => {
                @web.call(@web.global("Promise"), "reject", [
                  @web.create("Error", [v("Cannot read file")]),
                ])
              }),
            ),
          ]),
        ]),
      )
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [v("Cannot read file"), v("")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// storage failure imports stay exportable and corrupted stored records are not overwritten
fn check_storage_failure_imports_stay_exportable_and_corrupted_stored() -> V {
  v(
    @web.promise(() => {
      let key : V = v(
        "moonbook.reader-notebook.v1:https://example.test/library/aurora/",
      )
      for
        options in @host.entries(
          @host.sequence([
            obj([("failRead", v(true))]),
            obj([("failWrite", v(true))]),
            obj([
              (
                "store",
                @web.create("Map", [
                  @host.sequence([@host.sequence([key, v("{broken")])]),
                ]),
              ),
            ]),
          ]),
        ) {
        let a : V = boot(options)
        let before : V = @host.invoke(state, [a])
        await_value(
          @web.call(a, "import", [
            @host.invoke(archive, [
              @host.sequence([
                @host.sequence([
                  @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
                  v("Recoverable note"),
                ]),
              ]),
            ]),
          ]),
        )
        |> ignore
        @web.call(a, "apply", []) |> ignore
        @web.call(assertion, "match", [
          @host.invoke(status, [a]),
          @web.create("RegExp", [v("tab only"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
            "value",
          ),
          v("Recoverable note"),
        ])
        |> ignore
        @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
        |> ignore
        @web.call(assertion, "deepEqual", [
          @web.opt(
            @web.call(@web.global("JSON"), "parse", [
              await_value(@web.call(a, "archive", [])),
            ]),
            "notes",
          ),
          @host.sequence([
            @host.sequence([
              @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
              v("Recoverable note"),
            ]),
          ]),
        ])
        |> ignore
      }
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Local")]) |> ignore
      @web.call(a, "save", []) |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("new.md"), v("Incoming")])]),
          ]),
        ]),
      )
      |> ignore
      @web.call(@web.opt(a, "store"), "set", [
        key,
        v("{corrupt while previewing"),
      ])
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.call(@web.opt(a, "store"), "get", [key]),
        v("{corrupt while previewing"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [v("tab only"), v("")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// empty and removed-chapter-only books can restore and edit notes without invented source links
fn check_empty_and_removed_chapter_only_books_can_restore() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(
        obj([
          (
            "payload",
            @host.merge([obj([]), data, obj([("pages", @host.sequence([]))])]),
          ),
        ]),
      )
      await_value(
        @web.call(a, "import", [@host.invoke(archive, [@host.sequence([])])]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("gone.md"), v("Recover me")])]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "disabled",
        ),
        v(false),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Recover me"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      let b : V = boot(
        obj([
          ("store", @web.opt(a, "store")),
          (
            "payload",
            @host.merge([obj([]), data, obj([("pages", @host.sequence([]))])]),
          ),
        ]),
      )
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Recover me"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
fn search(app : V, value : V, arg_2 : V) -> V {
  let filter : V = @host.default_value(arg_2, () => v("all"))
  @host.put(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-query")]),
    "value",
    value,
  )
  |> ignore
  @host.put(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-filter")]),
    "value",
    filter,
  )
  |> ignore
  @web.call(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-query")]),
    "fire",
    [v("input")],
  )
  |> ignore
  return @host.invoke(rows, [app])
}

///|
/// discovery searches full notes, titles and exact paths with all-term Unicode matching
fn check_discovery_searches_full_notes_titles_and_exact_paths() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "edit", [
    @host.combine(
      @web.call(v("Long context "), "repeat", [v(50)]),
      v("東京 needle"),
    ),
  ])
  |> ignore
  @web.call(a, "save", []) |> ignore
  @web.call(a, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(a, "edit", [v("Other note")]) |> ignore
  @web.call(a, "save", []) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(search(a, v("INTRO needle 東京"), @web.undef()), "length"),
    v(1),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @host.lookup(
        @web.opt(@host.lookup(@host.invoke(rows, [a]), v(0)), "children"),
        v(2),
      ),
      "textContent",
    ),
    @web.create("RegExp", [v("needle"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(search(a, v("NESTED readme.md"), @web.undef()), "length"),
    v(1),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(search(a, v("absent"), @web.undef()), "length"),
    v(0),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-matches-status")]),
      "textContent",
    ),
    @web.create("RegExp", [v("No matches"), v("")]),
  ])
  |> ignore
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-query-clear")]),
    "click",
    [],
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(rows, [a]), "length"),
    v(2),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-query")]),
      "focused",
    ),
    v(true),
  ])
  |> ignore
  @web.undef()
}

///|
/// query and filters neither save nor discard a draft; opening another match keeps it
fn check_query_and_filters_neither_save_nor_discard_a() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(a, "edit", [v("Saved destination")]) |> ignore
  @web.call(a, "save", []) |> ignore
  @web.call(a, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
  ])
  |> ignore
  @web.call(a, "edit", [v("Unsaved new text")]) |> ignore
  let before : V = @host.invoke(state, [a])
  @web.call(assertion, "equal", [
    @web.opt(search(a, v("new"), v("draft")), "length"),
    v(1),
  ])
  |> ignore
  @web.call(
    @host.lookup(
      @web.opt(@host.lookup(@host.invoke(rows, [a]), v(0)), "children"),
      v(0),
    ),
    "click",
    [],
  )
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Unsaved new text"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(search(a, v("new"), v("saved")), "length"),
    v(0),
  ])
  |> ignore
  @web.call(
    @host.lookup(
      @web.opt(
        @host.lookup(search(a, v("destination"), v("saved")), v(0)),
        "children",
      ),
      v(0),
    ),
    "click",
    [],
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Saved destination"),
  ])
  |> ignore
  @web.call(a, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Unsaved new text"),
  ])
  |> ignore
  @web.undef()
}

///|
/// deleting draft removes stale text from matches without deleting saved data
fn check_deleting_draft_removes_stale_text_from_matches_without() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "edit", [v("Saved text")]) |> ignore
  @web.call(a, "save", []) |> ignore
  let before : V = @host.invoke(state, [a])
  @web.call(a, "edit", [v("")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(search(a, v(""), @web.undef()), "length"),
    v(0),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
  |> ignore
  @web.call(a, "save", []) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(rows, [a]), "length"),
    v(0),
  ])
  |> ignore
  @web.undef()
}

///|
/// imported removed notes are discoverable, inert, editable and retain path identity
fn check_imported_removed_notes_are_discoverable_inert_editable_and() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([
                v("old/<script>.md"),
                v("<img onerror=attack()> unique"),
              ]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      let row : V = @host.lookup(search(a, v("unique"), v("removed")), v(0))
      @web.call(assertion, "equal", [
        @web.opt(@host.lookup(@web.opt(row, "children"), v(2)), "textContent"),
        v("<img onerror=attack()> unique"),
      ])
      |> ignore
      @web.call(@host.lookup(@web.opt(row, "children"), v(0)), "click", [])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v("old/<script>.md"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Edited legacy note")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(assertion, "ok", [
        @web.call(await_value(@web.call(a, "archive", [])), "includes", [
          v("old/<script>.md"),
        ]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(search(a, v("Edited"), v("removed")), "length"),
        v(1),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// other-tab saves update matches without replacing the editor draft, stale removed results are safe
fn check_other_tab_saves_update_matches_without_replacing_the() -> V {
  let a : V = boot(@web.undef())
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(a, "edit", [v("My draft")]) |> ignore
  @web.call(b, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(b, "edit", [v("Other tab")]) |> ignore
  @web.call(b, "save", []) |> ignore
  @host.invoke(@web.call(@web.opt(a, "windowEvents"), "get", [v("storage")]), [
    obj([
      (
        "key",
        @host.lookup(
          @host.sequence(
            @host.spread([
              v(
                @web.call(@web.global("Array"), "from", [
                  @web.call(@web.opt(b, "store"), "keys", []),
                ]),
              ),
            ]).cast(),
          ),
          v(0),
        ),
      ),
    ]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(search(a, v(""), @web.undef()), "length"),
    v(2),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("My draft"),
  ])
  |> ignore
  let key : V = @host.lookup(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(@web.opt(b, "store"), "keys", []),
          ]),
        ),
      ]).cast(),
    ),
    v(0),
  )
  @web.call(@web.opt(b, "store"), "set", [
    key,
    @web.call(@web.global("JSON"), "stringify", [
      obj([
        ("version", v(1)),
        ("notes", @host.sequence([@host.sequence([v("gone.md"), v("Gone")])])),
      ]),
    ]),
  ])
  |> ignore
  let stale : V = @host.lookup(search(a, v("Gone"), @web.undef()), v(0))
  @web.call(@web.opt(b, "store"), "set", [
    key,
    @web.call(@web.global("JSON"), "stringify", [
      obj([("version", v(1)), ("notes", @host.sequence([]))]),
    ]),
  ])
  |> ignore
  @web.call(@host.lookup(@web.opt(stale, "children"), v(0)), "click", [])
  |> ignore
  @web.call(assertion, "match", [
    @host.invoke(status, [a]),
    @web.create("RegExp", [v("no longer available"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("My draft"),
  ])
  |> ignore
  @web.undef()
}

///|
/// tab-only discovery preserves unreadable records and navigation drafts
fn check_tab_only_discovery_preserves_unreadable_records_and_navigation() -> V {
  let key : V = v(
    "moonbook.reader-notebook.v1:https://example.test/library/aurora/",
  )
  let store : V = @web.create("Map", [
    @host.sequence([@host.sequence([key, v("{bad")])]),
  ])
  let a : V = boot(obj([("store", store)]))
  @web.call(a, "edit", [v("Tab-only first")]) |> ignore
  @web.call(a, "select", [
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
  ])
  |> ignore
  @web.call(a, "edit", [v("Tab-only second")]) |> ignore
  let row : V = @host.lookup(search(a, v("first"), @web.undef()), v(0))
  @web.call(assertion, "match", [
    @web.opt(@host.lookup(@web.opt(row, "children"), v(1)), "textContent"),
    @web.create("RegExp", [v("Tab-only"), v("")]),
  ])
  |> ignore
  @web.call(@host.lookup(@web.opt(row, "children"), v(0)), "click", [])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Tab-only first"),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.call(store, "get", [key]), v("{bad")])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(search(a, v(""), v("saved")), "length"),
    v(0),
  ])
  |> ignore
  @web.undef()
}

///|
/// empty notebook discovery has an actionable empty state and filter changes keep editor selection
fn check_empty_notebook_discovery_has_an_actionable_empty_state() -> V {
  let a : V = boot(@web.undef())
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-matches-status")]),
      "textContent",
    ),
    @web.create("RegExp", [v("No notes yet"), v("")]),
  ])
  |> ignore
  @web.call(a, "edit", [v("Current")]) |> ignore
  @host.put(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-filter")]),
    "value",
    v("removed"),
  )
  |> ignore
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-filter")]),
    "fire",
    [v("change")],
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(rows, [a]), "length"),
    v(0),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Current"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
  ])
  |> ignore
  @web.undef()
}

///|
/// opening a refreshed current-note match loads another tab save when there is no draft
fn check_opening_a_refreshed_current_note_match_loads_another() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "edit", [v("Old text")]) |> ignore
  @web.call(a, "save", []) |> ignore
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(b, "edit", [v("Updated remotely")]) |> ignore
  @web.call(b, "save", []) |> ignore
  @web.call(
    @host.lookup(
      @web.opt(
        @host.lookup(search(a, v("remotely"), @web.undef()), v(0)),
        "children",
      ),
      v(0),
    ),
    "click",
    [],
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Updated remotely"),
  ])
  |> ignore
  @web.undef()
}

///|
/// quota failure while opening a match retains both notes in this tab
fn check_quota_failure_while_opening_a_match_retains_both() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(obj([("failWrite", v(true))]))
      @web.call(a, "edit", [v("First")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Second")]) |> ignore
      @web.call(
        @host.lookup(
          @web.opt(
            @host.lookup(search(a, v("First"), @web.undef()), v(0)),
            "children",
          ),
          v(0),
        ),
        "click",
        [],
      )
      |> ignore
      let exported : V = @web.call(@web.global("JSON"), "parse", [
        await_value(@web.call(a, "archive", [])),
      ])
      @web.call(assertion, "deepEqual", [
        @web.opt(exported, "notes"),
        @host.sequence([
          @host.sequence([v("intro.md"), v("First")]),
          @host.sequence([v("nested/README.md"), v("Second")]),
        ]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "store"), "size"),
        v(0),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// production renderer composes discovery and exposes labelled controls
fn check_production_renderer_composes_discovery_and_exposes_labelled_controls() -> V {
  let source : V = @host.invoke(read_file_sync, [
    @web.create("URL", [
      v("../html/renderer_notebook.mbt"),
      @web.opt(file_meta, "url"),
    ]),
    v("utf8"),
  ])
  @web.call(assertion, "match", [
    source,
    @web.create("RegExp", [v("notebook_bundle"), v("")]),
  ])
  |> ignore
  for
    id in @host.entries(
      @host.sequence([v("notebook-query"), v("notebook-filter")]),
    ) {
    @web.call(assertion, "ok", [
      @web.call(source, "includes", [
        @host.combine(@host.combine(v("for=\""), id), v("\"")),
      ]),
    ])
    |> ignore
    @web.call(assertion, "ok", [
      @web.call(source, "includes", [
        @host.combine(@host.combine(v("id=\""), id), v("\"")),
      ]),
    ])
    |> ignore
  }
  @web.call(assertion, "ok", [
    @web.call(source, "includes", [
      v("id=\"notebook-matches-status\" role=\"status\" aria-live=\"polite\""),
    ]),
  ])
  |> ignore
  @web.undef()
}

///|
/// reading progress explicitly marks and unmarks chapters, independently of notes
fn check_reading_progress_explicitly_marks_and_unmarks_chapters_independently() -> V {
  let a : V = boot(@web.undef())
  @web.call(assertion, "match", [
    @host.invoke(progress_text, [a]),
    @web.create("RegExp", [v("0 of 2 chapters"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(a, "store"), "size"),
    v(0),
    v("opening notebook does not write progress"),
  ])
  |> ignore
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
    "click",
    [],
  )
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.invoke(progress, [a]),
    obj([
      ("version", v(1)),
      ("read", @host.sequence([])),
      ("last", v("intro.md")),
    ]),
  ])
  |> ignore
  @host.invoke(mark, [a]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(progress, [a]), "read"),
    @host.sequence([v("intro.md")]),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-read-toggle")]),
      "textContent",
    ),
    @web.create("RegExp", [v("unread"), v("")]),
  ])
  |> ignore
  @host.invoke(mark, [a]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(progress, [a]), "read"),
    @host.sequence([]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.opt(a, "store"), "has", [
      v("moonbook.reader-notebook.v1:https://example.test/library/aurora/"),
    ]),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// next unread follows SUMMARY, wraps, preserves drafts and supports completion and rereading
fn check_next_unread_follows_summary_wraps_preserves_drafts_and() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "edit", [v("Keep draft when advancing")]) |> ignore
  @host.invoke(mark, [a]) |> ignore
  @host.invoke(next, [a]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    v("nested/README.md"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v(""),
  ])
  |> ignore
  @host.invoke(mark, [a]) |> ignore
  @web.call(assertion, "match", [
    @host.invoke(progress_text, [a]),
    @web.create("RegExp", [v("2 of 2.*All chapters"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-next-unread")]),
      "disabled",
    ),
    v(true),
  ])
  |> ignore
  @web.call(a, "select", [v("intro.md")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Keep draft when advancing"),
  ])
  |> ignore
  @host.invoke(mark, [a]) |> ignore
  @web.call(a, "select", [v("nested/README.md")]) |> ignore
  @host.invoke(next, [a]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    v("intro.md"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-next-unread")]),
      "disabled",
    ),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// reload resumes exact path; manual resume preserves another chapter draft
fn check_reload_resumes_exact_path_manual_resume_preserves_another() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "select", [v("nested/README.md")]) |> ignore
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
    "click",
    [],
  )
  |> ignore
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(b, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    v("nested/README.md"),
  ])
  |> ignore
  @web.call(b, "select", [v("intro.md")]) |> ignore
  @web.call(b, "edit", [v("Temporary introduction")]) |> ignore
  @web.call(
    @web.call(@web.opt(b, "ids"), "get", [v("notebook-resume")]),
    "click",
    [],
  )
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(b, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    v("nested/README.md"),
  ])
  |> ignore
  @web.call(b, "select", [v("intro.md")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Temporary introduction"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(progress, [b]), "read"),
    @host.sequence([]),
    v("resume never implicitly marks a chapter read"),
  ])
  |> ignore
  @web.undef()
}

///|
/// same-chapter next and resume retain unsaved editor text
fn check_same_chapter_next_and_resume_retain_unsaved_editor() -> V {
  let a : V = boot(@web.undef())
  @web.call(a, "select", [v("nested/README.md")]) |> ignore
  @host.invoke(mark, [a]) |> ignore
  @web.call(a, "select", [v("intro.md")]) |> ignore
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
    "click",
    [],
  )
  |> ignore
  @web.call(a, "edit", [v("Unsaved current chapter")]) |> ignore
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-resume")]),
    "click",
    [],
  )
  |> ignore
  @host.invoke(next, [a]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Unsaved current chapter"),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-status")]),
      "textContent",
    ),
    @web.create("RegExp", [v("Unsaved note"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// progress remains URL-scoped, title changes retain identity, removed chapters do not affect counts
fn check_progress_remains_url_scoped_title_changes_retain_identity() -> V {
  let a : V = boot(@web.undef())
  @host.invoke(mark, [a]) |> ignore
  @web.call(a, "select", [v("nested/README.md")]) |> ignore
  @host.invoke(mark, [a]) |> ignore
  let other : V = boot(
    obj([
      ("store", @web.opt(a, "store")),
      ("href", v("https://example.test/other/__moonbook/notebook.html")),
    ]),
  )
  @web.call(assertion, "match", [
    @host.invoke(progress_text, [other]),
    @web.create("RegExp", [v("0 of 2"), v("")]),
  ])
  |> ignore
  let changed : V = boot(
    obj([
      ("store", @web.opt(a, "store")),
      (
        "payload",
        @host.merge([
          obj([]),
          data,
          obj([
            (
              "pages",
              @host.sequence([
                @host.merge([
                  obj([]),
                  @host.lookup(@web.opt(data, "pages"), v(0)),
                  obj([("title", v("New title"))]),
                ]),
                obj([
                  ("title", v("New")),
                  ("path", v("new.md")),
                  ("href", v("../new.html")),
                ]),
              ]),
            ),
          ]),
        ]),
      ),
    ]),
  )
  @web.call(assertion, "match", [
    @host.invoke(progress_text, [changed]),
    @web.create("RegExp", [v("1 of 2"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(changed, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    v("intro.md"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(changed, "ids"), "get", [v("notebook-resume")]),
      "disabled",
    ),
    v(true),
  ])
  |> ignore
  @host.invoke(next, [changed]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(changed, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    v("new.md"),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.call(@web.opt(@host.invoke(progress, [changed]), "read"), "includes", [
      v("nested/README.md"),
    ]),
    v("removed read identity is retained"),
  ])
  |> ignore
  @web.undef()
}

///|
/// other-tab changes merge and refresh without switching selected chapter or overwriting drafts
fn check_other_tab_changes_merge_and_refresh_without_switching() -> V {
  let a : V = boot(@web.undef())
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @host.invoke(mark, [a]) |> ignore
  @web.call(b, "select", [v("nested/README.md")]) |> ignore
  @host.invoke(mark, [b]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(progress, [b]), "read"),
    @host.sequence([v("intro.md"), v("nested/README.md")]),
  ])
  |> ignore
  @web.call(a, "edit", [v("Draft during remote progress")]) |> ignore
  @host.invoke(@web.call(@web.opt(a, "windowEvents"), "get", [v("storage")]), [
    obj([("key", progress_key)]),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @host.invoke(progress_text, [a]),
    @web.create("RegExp", [v("2 of 2"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
      "value",
    ),
    v("intro.md"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Draft during remote progress"),
  ])
  |> ignore
  @host.invoke(mark, [a]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(progress, [a]), "read"),
    @host.sequence([v("nested/README.md")]),
  ])
  |> ignore
  @web.call(@web.opt(a, "store"), "delete", [progress_key]) |> ignore
  @host.invoke(@web.call(@web.opt(a, "windowEvents"), "get", [v("storage")]), [
    obj([("key", @values.absent)]),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @host.invoke(progress_text, [a]),
    @web.create("RegExp", [v("0 of 2"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// progress storage denial and quota errors keep tab state and warn before leaving
fn check_progress_storage_denial_and_quota_errors_keep_tab() -> V {
  for
    options in @host.entries(
      @host.sequence([
        obj([("failRead", v(true))]),
        obj([("failWrite", v(true))]),
      ]),
    ) {
    let a : V = boot(options)
    @host.invoke(mark, [a]) |> ignore
    @host.invoke(next, [a]) |> ignore
    @web.call(assertion, "match", [
      @host.invoke(progress_text, [a]),
      @web.create("RegExp", [v("1 of 2.*tab only"), v("")]),
    ])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(@web.opt(a, "store"), "size"), v(0)])
    |> ignore
    let mut warned : V = v(false)
    @host.invoke(
      @web.call(@web.opt(a, "windowEvents"), "get", [v("beforeunload")]),
      [
        obj([
          (
            "preventDefault",
            v(() => {
              ({
                warned = v(true)
                warned
              })
              |> ignore
              @web.undef()
            }),
          ),
        ]),
      ],
    )
    |> ignore
    @web.call(assertion, "equal", [warned, v(true)]) |> ignore
  }
  @web.undef()
}

///|
/// unknown or malformed progress is retained while notes and tab-only reading remain useful
fn check_unknown_or_malformed_progress_is_retained_while_notes() -> V {
  for
    raw in @host.entries(
      @host.sequence([
        v("broken"),
        v("{\"version\":2,\"read\":[],\"last\":\"\"}"),
        v("{\"version\":1,\"read\":[\"intro.md\",\"intro.md\"],\"last\":\"\"}"),
      ]),
    ) {
    let store : V = @web.create("Map", [
      @host.sequence([@host.sequence([progress_key, raw])]),
    ])
    let a : V = boot(obj([("store", store)]))
    @web.call(a, "edit", [v("Working note")]) |> ignore
    @web.call(a, "save", []) |> ignore
    @host.invoke(mark, [a]) |> ignore
    @host.invoke(next, [a]) |> ignore
    @web.call(assertion, "equal", [@web.call(store, "get", [progress_key]), raw])
    |> ignore
    @web.call(assertion, "match", [
      @host.invoke(progress_text, [a]),
      @web.create("RegExp", [v("1 of 2.*tab only"), v("")]),
    ])
    |> ignore
    @web.call(a, "select", [v("intro.md")]) |> ignore
    @web.call(assertion, "equal", [
      @web.opt(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
        "value",
      ),
      v("Working note"),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// empty books and removed-note selection cannot mark or invent reading destinations
fn check_empty_books_and_removed_note_selection_cannot_mark() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(
        obj([
          (
            "payload",
            @host.merge([obj([]), data, obj([("pages", @host.sequence([]))])]),
          ),
        ]),
      )
      for
        id in @host.entries(
          @host.sequence([
            v("notebook-read-toggle"),
            v("notebook-next-unread"),
            v("notebook-resume"),
          ]),
        ) {
        @web.call(assertion, "equal", [
          @web.opt(@web.call(@web.opt(a, "ids"), "get", [id]), "disabled"),
          v(true),
        ])
        |> ignore
      }
      @host.invoke(mark, [a]) |> ignore
      @host.invoke(next, [a]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "store"), "size"),
        v(0),
      ])
      |> ignore
      let b : V = boot(@web.undef())
      await_value(
        @web.call(b, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("removed.md"), v("Old note")])]),
          ]),
        ]),
      )
      |> ignore
      @web.call(b, "apply", []) |> ignore
      @web.call(b, "select", [v("removed.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-read-toggle")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @host.invoke(mark, [b]) |> ignore
      @web.call(assertion, "equal", [
        @web.call(@web.opt(b, "store"), "has", [progress_key]),
        v(false),
      ])
      |> ignore
      @host.invoke(next, [b]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v("intro.md"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// notebook archive remains notes-only and does not import another readers progress
fn check_notebook_archive_remains_notes_only_and_does_not() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("A note")]) |> ignore
      @host.invoke(mark, [a]) |> ignore
      let exported : V = @web.call(@web.global("JSON"), "parse", [
        await_value(@web.call(a, "archive", [])),
      ])
      @web.call(assertion, "equal", [
        @web.call(@web.global("Object"), "hasOwn", [exported, v("read")]),
        v(false),
      ])
      |> ignore
      let b : V = boot(@web.undef())
      await_value(
        @web.call(b, "import", [
          @web.call(@web.global("JSON"), "stringify", [exported]),
        ]),
      )
      |> ignore
      @web.call(b, "apply", []) |> ignore
      @web.call(assertion, "match", [
        @host.invoke(progress_text, [b]),
        @web.create("RegExp", [v("0 of 2"), v("")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// progress controls are composed into the real generated notebook with inert status text
fn check_progress_controls_are_composed_into_the_real_generated() -> V {
  let source : V = @host.invoke(read_file_sync, [
    @web.create("URL", [
      v("../html/renderer_notebook.mbt"),
      @web.opt(file_meta, "url"),
    ]),
    v("utf8"),
  ])
  @web.call(assertion, "match", [
    source,
    @web.create("RegExp", [v("notebook_bundle"), v("")]),
  ])
  |> ignore
  for
    id in @host.entries(
      @host.sequence([
        v("notebook-progress-status"),
        v("notebook-read-toggle"),
        v("notebook-next-unread"),
        v("notebook-resume"),
      ]),
    ) {
    @web.call(assertion, "ok", [
      @web.call(source, "includes", [
        @host.combine(@host.combine(v("id=\""), id), v("\"")),
      ]),
    ])
    |> ignore
  }
  let a : V = boot(
    obj([
      (
        "payload",
        @host.merge([
          obj([]),
          data,
          obj([
            (
              "pages",
              @host.sequence([
                @host.merge([
                  obj([]),
                  @host.lookup(@web.opt(data, "pages"), v(0)),
                  obj([("title", v("<img src=x onerror=bad()>"))]),
                ]),
              ]),
            ),
          ]),
        ]),
      ),
    ]),
  )
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
    "click",
    [],
  )
  |> ignore
  @web.call(assertion, "ok", [
    @web.call(@host.invoke(progress_text, [a]), "includes", [
      v("<img src=x onerror=bad()>"),
    ]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-status")]),
        "children",
      ),
      "length",
    ),
    v(0),
  ])
  |> ignore
  @web.undef()
}

///|
/// external Markdown edit previews exact paths, selects a conflict, reloads and reexports
fn check_external_markdown_edit_previews_exact_paths_selects_a() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("First original")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [v("nested/README.md")]) |> ignore
      @web.call(a, "edit", [v("Second original")]) |> ignore
      @web.call(a, "save", []) |> ignore
      let original : V = await_value(@web.call(a, "export", []))
      let edited : V = @web.call(
        @web.call(
          @web.call(
            @web.call(original, "replace", [
              v("> First original"),
              v("> Revised outside MoonBook\n> A second line"),
            ]),
            "replace",
            [v("> Second original"), v("> Second external edit")],
          ),
          "replace",
          [v("## Introduction"), v("## Renamed display heading")],
        ),
        "replace",
        [v("Source: intro.md"), v("Source: a/display-only-name.md")],
      )
      let before : V = @host.invoke(state, [a])
      await_value(@web.call(a, "import", [edited])) |> ignore
      @web.call(assertion, "deepEqual", [
        @host.invoke(state, [a]),
        before,
        v("reading and previewing Markdown changes nothing"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [
          v("Edited Markdown from.*0 new, 0 identical, 2 conflicting"),
          v(""),
        ]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.call(@web.call(a, "choices", []), "map", [
          v((choice : V) => @web.opt(choice, "value")),
        ]),
        @host.sequence([v("keep"), v("keep")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(
            @web.opt(
              @host.lookup(
                @web.opt(
                  @web.call(@web.opt(a, "ids"), "get", [
                    v("notebook-archive-conflicts"),
                  ]),
                  "children",
                ),
                v(0),
              ),
              "children",
            ),
            v(0),
          ),
          "textContent",
        ),
        v("intro.md"),
      ])
      |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(0)),
        "value",
        v("import"),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      let b : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Revised outside MoonBook\nA second line"),
      ])
      |> ignore
      @web.call(b, "select", [v("nested/README.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Second original"),
      ])
      |> ignore
      let again : V = await_value(@web.call(b, "export", []))
      @web.call(assertion, "ok", [
        @web.call(again, "includes", [
          v("> Revised outside MoonBook\n> A second line"),
        ]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        v(!truthy(@web.call(again, "includes", [v("a/display-only-name.md")]))),
      ])
      |> ignore
      await_value(@web.call(b, "import", [again])) |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-archive-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("0 new, 2 identical, 0 conflicting"), v("")]),
      ])
      |> ignore
      let source : V = @host.invoke(read_file_sync, [
        @web.create("URL", [
          v("../html/renderer_notebook.mbt"),
          @web.opt(file_meta, "url"),
        ]),
        v("utf8"),
      ])
      @web.call(assertion, "match", [
        source,
        @web.create("RegExp", [
          v("Import notebook archive or edited Markdown"),
          v(""),
        ]),
      ])
      |> ignore
      @web.call(assertion, "match", [
        source,
        @web.create("RegExp", [v("accept=\"\\.json,\\.md,"), v("")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// Markdown preserves LF note text and exact Unicode path identities with inert metadata
fn check_markdown_preserves_lf_note_text_and_exact_unicode() -> V {
  v(
    @web.promise(() => {
      let path : V = v("notes/東京 [draft] \"a\" & --> <script>.md")
      let payload : V = obj([
        ("title", v("Notebook --> <script> & 東京")),
        (
          "pages",
          @host.sequence([
            obj([
              ("title", v("Same title")),
              ("path", path),
              ("href", v("../notes/a.html")),
            ]),
          ]),
        ),
      ])
      let a : V = boot(obj([("payload", payload)]))
      let text : V = v(
        "  leading spaces\n\n# Heading\n> quoted text\n<!-- /moonbook.note -->\n<script>text only</script> & &lt; &#62;\n```md\ntrailing spaces  \n```\n",
      )
      @web.call(a, "edit", [text]) |> ignore
      let exported : V = await_value(@web.call(a, "export", []))
      let metadata : V = @web.call(
        @web.call(exported, "split", [v("\n")]),
        "filter",
        [v((line : V) => @web.call(line, "startsWith", [v("<!-- moonbook.")]))],
      )
      @web.call(assertion, "equal", [@web.opt(metadata, "length"), v(2)])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(metadata, "every", [
          v((line : V) => {
            @host.then_value(
              v(
                !truthy(
                  @web.call(
                    @web.call(line, "slice", [v(4), v(-number(v(3)))]),
                    "includes",
                    [v("<")],
                  ),
                ),
              ),
              () => {
                v(
                  !truthy(
                    @web.call(
                      @web.call(line, "slice", [v(4), v(-number(v(3)))]),
                      "includes",
                      [v(">")],
                    ),
                  ),
                )
              },
            )
          }),
        ]),
      ])
      |> ignore
      let b : V = boot(
        obj([
          ("payload", payload),
          ("href", v("https://other.test/book/__moonbook/notebook.html")),
        ]),
      )
      await_value(@web.call(b, "import", [exported])) |> ignore
      @web.call(b, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        text,
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(@web.call(b, "archive", [])),
          ]),
          "notes",
        ),
        @host.sequence([@host.sequence([path, text])]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        await_value(@web.call(b, "export", [])),
        exported,
        v("supported LF text and metadata round-trip exactly"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// external file section omission keeps local notes; removed paths stay explicitly unbound
fn check_external_file_section_omission_keeps_local_notes_removed() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Local note stays")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [v("nested/README.md")]) |> ignore
      @web.call(a, "edit", [v("Draft stays")]) |> ignore
      let old : V = boot(
        obj([
          (
            "payload",
            obj([
              ("title", v("Old book")),
              (
                "pages",
                @host.sequence([
                  obj([
                    ("title", v("Introduction")),
                    ("path", v("old-name.md")),
                    ("href", v("../old.html")),
                  ]),
                ]),
              ),
            ]),
          ),
        ]),
      )
      @web.call(old, "edit", [v("Note from before a chapter rename")]) |> ignore
      let text : V = await_value(@web.call(old, "export", []))
      let before : V = @host.invoke(state, [a])
      await_value(@web.call(a, "import", [text])) |> ignore
      @web.call(a, "cancel", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Draft stays"),
      ])
      |> ignore
      await_value(@web.call(a, "import", [text])) |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [
          v("1 new.*1 notes refer to paths outside"),
          v(""),
        ]),
      ])
      |> ignore
      @web.call(a, "apply", []) |> ignore
      let restored : V = @web.create("Map", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(@web.call(a, "archive", [])),
          ]),
          "notes",
        ),
      ])
      @web.call(assertion, "equal", [
        @web.call(restored, "get", [v("intro.md")]),
        v("Local note stays"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(restored, "get", [v("nested/README.md")]),
        v("Draft stays"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(restored, "get", [v("old-name.md")]),
        v("Note from before a chapter rename"),
      ])
      |> ignore
      @web.call(a, "select", [v("old-name.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(await_value(@web.call(a, "export", [])), "includes", [
          v("Removed chapter: old-name.md"),
        ]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// a concurrent edit refreshes Markdown conflict review without changing reading progress
fn check_a_concurrent_edit_refreshes_markdown_conflict_review_without() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Original")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @host.invoke(mark, [a]) |> ignore
      let progress_before : V = @web.call(@web.opt(a, "store"), "get", [
        progress_key,
      ])
      let edited : V = @web.call(
        await_value(@web.call(a, "export", [])),
        "replace",
        [v("> Original"), v("> Outside change")],
      )
      await_value(@web.call(a, "import", [edited])) |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(0)),
        "value",
        v("import"),
      )
      |> ignore
      let b : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(b, "edit", [v("Newer local text")]) |> ignore
      @web.call(b, "save", []) |> ignore
      let before : V = @host.invoke(state, [a])
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("Notes changed since the preview"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.lookup(@web.call(a, "choices", []), v(0)), "value"),
        v("keep"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(
            @web.opt(
              @host.lookup(
                @web.opt(
                  @web.call(@web.opt(a, "ids"), "get", [
                    v("notebook-archive-conflicts"),
                  ]),
                  "children",
                ),
                v(0),
              ),
              "children",
            ),
            v(2),
          ),
          "textContent",
        ),
        v("Newer local text"),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-all")]),
        "click",
        [],
      )
      |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(0)),
        "value",
        v("import"),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Outside change"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@web.opt(a, "store"), "get", [progress_key]),
        progress_before,
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// damaged edited Markdown reports a repair location with no partial note import
fn check_damaged_edited_markdown_reports_a_repair_location_with() -> V {
  v(
    @web.promise(() => {
      let source : V = boot(@web.undef())
      @web.call(source, "edit", [v("First")]) |> ignore
      @web.call(source, "save", []) |> ignore
      @web.call(source, "select", [v("nested/README.md")]) |> ignore
      @web.call(source, "edit", [v("Second")]) |> ignore
      let text : V = await_value(@web.call(source, "export", []))
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Private unsaved draft")]) |> ignore
      let before : V = @host.invoke(state, [a])
      let damaged : V = @web.call(text, "replace", [
        v("> Second"),
        v("Second was accidentally unquoted"),
      ])
      await_value(@web.call(a, "import", [damaged])) |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [
          v("Markdown line \\d+: Prefix every note line"),
          v(""),
        ]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-preview")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Private unsaved draft"),
      ])
      |> ignore
      await_value(
        @web.call(a, "import", [
          @web.call(text, "replace", [v("<!-- /moonbook.note -->"), v("")]),
        ]),
      )
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [v("Cannot import notes: Markdown line"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      await_value(
        @web.call(a, "import", [
          v(
            "# Reading notes: Older export\n\nPersonal reader notes; not reviewed book claims.\n\n## Introduction\n\nSource: intro.md\n\n> Older text\n",
          ),
        ]),
      )
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [
          v(
            "Keep the book identity comment from a current MoonBook Markdown export",
          ),
          v(""),
        ]),
      ])
      |> ignore
      await_value(
        @web.call(a, "import", [
          @web.call(text, "replace", [
            v("\"path\":\"nested/README.md\""),
            v("\"path\":\"intro.md\""),
          ]),
        ]),
      )
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [v("Invalid or duplicate chapter note"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// text-editor CRLF and blank-quote normalization import locally and remain exportable after storage failure
fn check_text_editor_crlf_and_blank_quote_normalization_import() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("First\r\n\r\nLast\r\n")]) |> ignore
      let edited : V = @host.combine(
        v("﻿"),
        @web.call(
          @web.call(await_value(@web.call(a, "export", [])), "replaceAll", [
            v("> \n"),
            v(">\n"),
          ]),
          "replaceAll",
          [v("\n"), v("\r\n")],
        ),
      )
      let b : V = boot(obj([("failWrite", v(true))]))
      await_value(@web.call(b, "import", [edited])) |> ignore
      @web.call(b, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("First\n\nLast\n"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [b]),
        @web.create("RegExp", [v("this tab only"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(b, "store"), "size"),
        v(0),
      ])
      |> ignore
      @web.call(b, "edit", [v("Revised in tab\n")]) |> ignore
      let saved_copy : V = await_value(@web.call(b, "export", []))
      let c : V = boot(@web.undef())
      await_value(@web.call(c, "import", [saved_copy])) |> ignore
      @web.call(c, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(c, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Revised in tab\n"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
fn import_progress(a : V, text : V, arg_2 : V) -> V {
  let options : V = @host.default_value(arg_2, () => obj([]))
  @host.put(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-file")]),
    "files",
    @host.sequence([
      @host.merge([
        obj([
          ("size", @web.call(@web.global("Buffer"), "byteLength", [text])),
          ("text", v(() => v(@web.promise(() => { return text })))),
        ]),
        options,
        obj([]),
      ]),
    ]),
  )
  |> ignore
  return @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-file")]),
    "fire",
    [v("change")],
  )
}

///|
fn apply_progress(a : V, arg_1 : V) -> V {
  let use_position : V = @host.default_value(arg_1, () => v(false))
  @host.put(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-position")]),
    "checked",
    use_position,
  )
  |> ignore
  @web.call(
    @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-apply")]),
    "click",
    [],
  )
  |> ignore
  @web.undef()
}

///|
fn export_progress(a : V) -> V {
  v(
    @web.promise(() => {
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-export")]),
        "click",
        [],
      )
      |> ignore
      return @web.call(
        @web.call(@web.opt(a, "downloads"), "at", [v(-number(v(1)))]),
        "text",
        [],
      )
    }),
  )
}

///|
/// progress export moves read marks and optional resume position between ordinary sessions and reloads
fn check_progress_export_moves_read_marks_and_optional_resume() -> V {
  v(
    @web.promise(() => {
      let source : V = boot(@web.undef())
      @web.call(
        @web.call(@web.opt(source, "ids"), "get", [v("notebook-read-toggle")]),
        "click",
        [],
      )
      |> ignore
      @web.call(source, "select", [v("nested/README.md")]) |> ignore
      @web.call(
        @web.call(@web.opt(source, "ids"), "get", [v("notebook-open")]),
        "click",
        [],
      )
      |> ignore
      @web.call(source, "edit", [v("Private unsaved note is never included")])
      |> ignore
      let text : V = await_value(export_progress(source))
      @web.call(assertion, "deepEqual", [
        @web.call(@web.global("JSON"), "parse", [text]),
        obj([
          ("format", v("moonbook.reader-progress-archive")),
          ("version", v(1)),
          ("title", @web.get(data, "title")),
          ("read", @host.sequence([v("intro.md")])),
          ("last", v("nested/README.md")),
        ]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(@web.opt(source, "body"), "children"), "at", [
            v(-number(v(1))),
          ]),
          "download",
        ),
        v("reading-progress.json"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(source, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Private unsaved note is never included"),
      ])
      |> ignore
      let href : V = v(
        "https://example.test/moved/book/__moonbook/notebook.html",
      )
      let target : V = boot(obj([("href", href)]))
      @web.call(target, "edit", [v("My destination draft")]) |> ignore
      await_value(import_progress(target, text, @web.undef())) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(target, "store"), "size"),
        v(0),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(target, "ids"), "get", [
            v("notebook-progress-summary"),
          ]),
          "textContent",
        ),
        @web.create("RegExp", [v("1 new read marks"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(target, "ids"), "get", [
            v("notebook-progress-position"),
          ]),
          "checked",
        ),
        v(false),
      ])
      |> ignore
      apply_progress(target, v(true)) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(target, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v("intro.md"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(target, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("My destination draft"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(target, "store"), "size"),
        v(1),
      ])
      |> ignore
      let reopened : V = boot(
        obj([("href", href), ("store", @web.opt(target, "store"))]),
      )
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reopened, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v("nested/README.md"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(reopened, "ids"), "get", [
            v("notebook-progress-status"),
          ]),
          "textContent",
        ),
        @web.create("RegExp", [v("1 of 2"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.call(@web.global("JSON"), "parse", [
          await_value(export_progress(reopened)),
        ]),
        @web.call(@web.global("JSON"), "parse", [text]),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(reopened, "ids"), "get", [v("notebook-next-unread")]),
        "click",
        [],
      )
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reopened, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v("nested/README.md"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// progress merge preserves existing marks, position and saved notes; repeat import is idempotent
fn check_progress_merge_preserves_existing_marks_position_and_saved() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Saved source note")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [v("nested/README.md")]) |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-read-toggle")]),
        "click",
        [],
      )
      |> ignore
      let note_key : V = @web.call(
        @host.sequence(
          @host.spread([
            v(
              @web.call(@web.global("Array"), "from", [
                @web.call(@web.opt(a, "store"), "keys", []),
              ]),
            ),
          ]).cast(),
        ),
        "find",
        [v((key : V) => @web.call(key, "includes", [v("reader-notebook")]))],
      )
      let note_bytes : V = @web.call(@web.opt(a, "store"), "get", [note_key])
      await_value(
        import_progress(a, @host.invoke(progress_packet, []), @web.undef()),
      )
      |> ignore
      apply_progress(a, @web.undef()) |> ignore
      let saved : V = @web.call(@web.global("JSON"), "parse", [
        @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
      ])
      @web.call(assertion, "deepEqual", [
        saved,
        obj([
          ("version", v(1)),
          ("read", @host.sequence([v("nested/README.md"), v("intro.md")])),
          ("last", v("nested/README.md")),
        ]),
      ])
      |> ignore
      await_value(
        import_progress(a, @host.invoke(progress_packet, []), @web.undef()),
      )
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("0 new read marks, 1 already marked"), v("")]),
      ])
      |> ignore
      apply_progress(a, @web.undef()) |> ignore
      @web.call(assertion, "deepEqual", [
        @web.call(@web.global("JSON"), "parse", [
          @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
        ]),
        saved,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@web.opt(a, "store"), "get", [note_key]),
        note_bytes,
      ])
      |> ignore
      await_value(
        import_progress(
          a,
          @host.invoke(progress_packet, [@host.sequence([]), v("")]),
          @web.undef(),
        ),
      )
      |> ignore
      apply_progress(a, @web.undef()) |> ignore
      @web.call(assertion, "deepEqual", [
        @web.call(@web.global("JSON"), "parse", [
          @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
        ]),
        saved,
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// progress preview and cancel preserve draft and exact stored bytes, including interrupted file reads
fn check_progress_preview_and_cancel_preserve_draft_and_exact() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-read-toggle")]),
        "click",
        [],
      )
      |> ignore
      @web.call(a, "edit", [v("Unwritten draft")]) |> ignore
      let before : V = @host.sequence(
        @host.spread([
          v(@web.call(@web.global("Array"), "from", [@web.opt(a, "store")])),
        ]).cast(),
      )
      await_value(
        import_progress(
          a,
          @host.invoke(progress_packet, [
            @host.sequence([v("nested/README.md")]),
          ]),
          @web.undef(),
        ),
      )
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-cancel")]),
        "click",
        [],
      )
      |> ignore
      apply_progress(a, @web.undef()) |> ignore
      @web.call(assertion, "deepEqual", [
        @host.sequence(
          @host.spread([
            v(@web.call(@web.global("Array"), "from", [@web.opt(a, "store")])),
          ]).cast(),
        ),
        before,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Unwritten draft"),
      ])
      |> ignore
      let mut release : V = @web.undef()
      let pending : V = import_progress(
        a,
        v("{}"),
        obj([
          (
            "text",
            v(() => {
              @web.create("Promise", [
                v((resolve : V) => {
                  ({
                    release = resolve
                    release
                  })
                  |> ignore
                  @web.undef()
                }),
              ])
            }),
          ),
        ]),
      )
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-preview")]),
          "hidden",
        ),
        v(false),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-apply")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-cancel")]),
        "click",
        [],
      )
      |> ignore
      @host.invoke(release, [@host.invoke(progress_packet, [])]) |> ignore
      await_value(pending) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-preview")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @host.sequence(
          @host.spread([
            v(@web.call(@web.global("Array"), "from", [@web.opt(a, "store")])),
          ]).cast(),
        ),
        before,
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// newer progress file selection wins over an earlier slow file
fn check_newer_progress_file_selection_wins_over_an_earlier() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      let mut release : V = @web.undef()
      let first : V = import_progress(
        a,
        v("{}"),
        obj([
          (
            "text",
            v(() => {
              @web.create("Promise", [
                v((resolve : V) => {
                  ({
                    release = resolve
                    release
                  })
                  |> ignore
                  @web.undef()
                }),
              ])
            }),
          ),
        ]),
      )
      await_value(
        import_progress(
          a,
          @host.invoke(progress_packet, [
            @host.sequence([v("nested/README.md")]),
            v("nested/README.md"),
            v("Newer"),
          ]),
          @web.undef(),
        ),
      )
      |> ignore
      @host.invoke(release, [
        @host.invoke(progress_packet, [
          @host.sequence([v("intro.md")]),
          v("intro.md"),
          v("Older"),
        ]),
      ])
      |> ignore
      await_value(first) |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("From book: Newer"), v("")]),
      ])
      |> ignore
      apply_progress(a, v(true)) |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
          ]),
          "read",
        ),
        @host.sequence([v("nested/README.md")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// removed and Unicode paths remain exact annotations with no guessed links or resume target
fn check_removed_and_unicode_paths_remain_exact_annotations_with() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      let unknown : V = v("../removed/東京 <script>.md")
      await_value(
        import_progress(
          a,
          @host.invoke(progress_packet, [
            @host.sequence([unknown, v("INTRO.md")]),
            unknown,
            v("<img onerror=bad()>"),
          ]),
          @web.undef(),
        ),
      )
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("2 removed or unknown paths"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [
              v("notebook-progress-summary"),
            ]),
            "textContent",
          ),
          "includes",
          [v("<img onerror=bad()>")],
        ),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-position")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      let item : V = @host.lookup(
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-items")]),
          "children",
        ),
        v(0),
      )
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(item, "children"), "length"),
        v(0),
      ])
      |> ignore
      @web.call(assertion, "equal", [@web.opt(item, "href"), @web.undef()])
      |> ignore
      apply_progress(a, v(true)) |> ignore
      @web.call(assertion, "deepEqual", [
        @web.call(@web.global("JSON"), "parse", [
          @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
        ]),
        obj([
          ("version", v(1)),
          ("read", @host.sequence([unknown, v("INTRO.md")])),
          ("last", v("")),
        ]),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-status")]),
          "textContent",
        ),
        @web.create("RegExp", [v("0 of 2"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-resume")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      let archive : V = @web.call(@web.global("JSON"), "parse", [
        await_value(export_progress(a)),
      ])
      @web.call(assertion, "deepEqual", [
        @web.opt(archive, "read"),
        @host.sequence([unknown, v("INTRO.md")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// changed reading progress refreshes import review and resets optional position choice before applying
fn check_changed_reading_progress_refreshes_import_review_and_resets() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      await_value(
        import_progress(a, @host.invoke(progress_packet, []), @web.undef()),
      )
      |> ignore
      @host.put(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-position")]),
        "checked",
        v(true),
      )
      |> ignore
      @web.call(@web.opt(a, "store"), "set", [
        progress_store_key,
        @web.call(@web.global("JSON"), "stringify", [
          obj([
            ("version", v(1)),
            ("read", @host.sequence([v("nested/README.md")])),
            ("last", v("nested/README.md")),
          ]),
        ]),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-apply")]),
        "click",
        [],
      )
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-message")]),
          "textContent",
        ),
        @web.create("RegExp", [v("changed during preview"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-position")]),
          "checked",
        ),
        v(false),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
          ]),
          "read",
        ),
        @host.sequence([v("nested/README.md")]),
      ])
      |> ignore
      apply_progress(a, @web.undef()) |> ignore
      @web.call(assertion, "deepEqual", [
        @web.call(@web.global("JSON"), "parse", [
          @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
        ]),
        obj([
          ("version", v(1)),
          ("read", @host.sequence([v("nested/README.md"), v("intro.md")])),
          ("last", v("nested/README.md")),
        ]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// malformed progress imports never partially modify notes or read marks
fn check_malformed_progress_imports_never_partially_modify_notes_or() -> V {
  v(
    @web.promise(() => {
      let valid : V = @web.call(@web.global("JSON"), "parse", [
        @host.invoke(progress_packet, []),
      ])
      for
        text in @host.entries(
          @host.sequence([
            v("broken"),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([obj([]), valid, obj([("version", v(2))])]),
            ]),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([
                obj([]),
                valid,
                obj([("read", @host.sequence([v("intro.md"), v("intro.md")]))]),
              ]),
            ]),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([
                obj([]),
                valid,
                obj([("read", @host.sequence([v("intro.md"), v(4)]))]),
              ]),
            ]),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([
                obj([]),
                valid,
                obj([("read", @host.sequence([v("")]))]),
              ]),
            ]),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([obj([]), valid, obj([("last", v(6))])]),
            ]),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([
                obj([]),
                valid,
                obj([("title", @web.call(v("a"), "repeat", [v(4097)]))]),
              ]),
            ]),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([
                obj([]),
                valid,
                obj([
                  (
                    "read",
                    @host.sequence([@web.call(v("a"), "repeat", [v(4097)])]),
                  ),
                ]),
              ]),
            ]),
            @web.call(@web.global("JSON"), "stringify", [
              @host.merge([
                obj([]),
                valid,
                obj([
                  (
                    "read",
                    @web.call(@web.global("Array"), "from", [
                      obj([("length", v(10001))]),
                      v((__value : V, i : V) => v(string(i) + ".md")),
                    ]),
                  ),
                ]),
              ]),
            ]),
          ]),
        ) {
        let a : V = boot(@web.undef())
        @web.call(a, "edit", [v("Keep draft")]) |> ignore
        let before : V = @host.sequence(
          @host.spread([
            v(@web.call(@web.global("Array"), "from", [@web.opt(a, "store")])),
          ]).cast(),
        )
        await_value(import_progress(a, text, @web.undef())) |> ignore
        apply_progress(a, @web.undef()) |> ignore
        @web.call(assertion, "match", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [
              v("notebook-progress-message"),
            ]),
            "textContent",
          ),
          @web.create("RegExp", [v("Could not import"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "deepEqual", [
          @host.sequence(
            @host.spread([
              v(@web.call(@web.global("Array"), "from", [@web.opt(a, "store")])),
            ]).cast(),
          ),
          before,
        ])
        |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
            "value",
          ),
          v("Keep draft"),
        ])
        |> ignore
      }
      let a : V = boot(@web.undef())
      await_value(
        import_progress(
          a,
          @host.invoke(progress_packet, []),
          obj([
            (
              "size",
              @host.combine(
                v(number(v(number(v(5)) * number(v(1024)))) * number(v(1024))),
                v(1),
              ),
            ),
          ]),
        ),
      )
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-message")]),
          "textContent",
        ),
        @web.create("RegExp", [v("exceeds 5 MiB"), v("")]),
      ])
      |> ignore
      await_value(
        import_progress(
          a,
          @web.call(v(" "), "repeat", [
            @host.combine(
              v(number(v(number(v(5)) * number(v(1024)))) * number(v(1024))),
              v(1),
            ),
          ]),
          obj([("size", v(1))]),
        ),
      )
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-message")]),
          "textContent",
        ),
        @web.create("RegExp", [v("exceeds 5 MiB"), v("")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// unreadable progress and denied storage keep imported marks usable and exportable without overwriting originals
fn check_unreadable_progress_and_denied_storage_keep_imported_marks() -> V {
  v(
    @web.promise(() => {
      for
        options in @host.entries(
          @host.sequence([
            obj([("failRead", v(true))]),
            obj([("failWrite", v(true))]),
            obj([
              (
                "store",
                @web.create("Map", [
                  @host.sequence([
                    @host.sequence([progress_store_key, v("{broken")]),
                  ]),
                ]),
              ),
            ]),
          ]),
        ) {
        let a : V = boot(options)
        let before : V = @host.sequence(
          @host.spread([
            v(@web.call(@web.global("Array"), "from", [@web.opt(a, "store")])),
          ]).cast(),
        )
        await_value(
          import_progress(a, @host.invoke(progress_packet, []), @web.undef()),
        )
        |> ignore
        apply_progress(a, v(true)) |> ignore
        @web.call(assertion, "match", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [
              v("notebook-progress-message"),
            ]),
            "textContent",
          ),
          @web.create("RegExp", [v("tab only"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "match", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-status")]),
            "textContent",
          ),
          @web.create("RegExp", [v("1 of 2"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "deepEqual", [
          @host.sequence(
            @host.spread([
              v(@web.call(@web.global("Array"), "from", [@web.opt(a, "store")])),
            ]).cast(),
          ),
          before,
        ])
        |> ignore
        @web.call(assertion, "deepEqual", [
          @web.opt(
            @web.call(@web.global("JSON"), "parse", [
              await_value(export_progress(a)),
            ]),
            "read",
          ),
          @host.sequence([v("intro.md")]),
        ])
        |> ignore
        let mut warned : V = v(false)
        @host.invoke(
          @web.call(@web.opt(a, "windowEvents"), "get", [v("beforeunload")]),
          [
            obj([
              (
                "preventDefault",
                v(() => {
                  ({
                    warned = v(true)
                    warned
                  })
                  |> ignore
                  @web.undef()
                }),
              ),
            ]),
          ],
        )
        |> ignore
        @web.call(assertion, "equal", [warned, v(true)]) |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// progress export merges latest other-tab state, and over-limit merge leaves stored bytes intact
fn check_progress_export_merges_latest_other_tab_state_and() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(@web.opt(a, "store"), "set", [
        progress_store_key,
        @web.call(@web.global("JSON"), "stringify", [
          obj([
            ("version", v(1)),
            ("read", @host.sequence([v("nested/README.md")])),
            ("last", v("nested/README.md")),
          ]),
        ]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(export_progress(a)),
          ]),
          "read",
        ),
        @host.sequence([v("nested/README.md")]),
      ])
      |> ignore
      let full : V = obj([
        ("version", v(1)),
        (
          "read",
          @web.call(@web.global("Array"), "from", [
            obj([("length", v(10000))]),
            v((__value : V, i : V) => v("old-" + string(i) + ".md")),
          ]),
        ),
        ("last", v("")),
      ])
      @web.call(@web.opt(a, "store"), "set", [
        progress_store_key,
        @web.call(@web.global("JSON"), "stringify", [full]),
      ])
      |> ignore
      await_value(
        import_progress(a, @host.invoke(progress_packet, []), @web.undef()),
      )
      |> ignore
      apply_progress(a, @web.undef()) |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-message")]),
          "textContent",
        ),
        @web.create("RegExp", [v("exceeds 10,000"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@web.opt(a, "store"), "get", [progress_store_key]),
        @web.call(@web.global("JSON"), "stringify", [full]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// empty current book can preserve removed read marks without inventing chapters or position
fn check_empty_current_book_can_preserve_removed_read_marks() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(
        obj([
          (
            "payload",
            obj([("title", v("Empty")), ("pages", @host.sequence([]))]),
          ),
        ]),
      )
      await_value(
        import_progress(a, @host.invoke(progress_packet, []), @web.undef()),
      )
      |> ignore
      apply_progress(a, v(true)) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v(""),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-resume")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-progress-status")]),
          "textContent",
        ),
        @web.create("RegExp", [v("0 of 0"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(export_progress(a)),
          ]),
          "read",
        ),
        @host.sequence([v("intro.md")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// portable progress controls are wired into production renderer composition
fn check_portable_progress_controls_are_wired_into_production_renderer() -> V {
  if truthy(v(!truthy(from_source))) {
    return @web.undef()
  }
  let renderer : V = @host.invoke(read_file_sync, [
    @web.create("URL", [
      v("../html/renderer_notebook.mbt"),
      @web.opt(file_meta, "url"),
    ]),
    v("utf8"),
  ])
  @web.call(assertion, "match", [
    renderer,
    @web.create("RegExp", [v("notebook_bundle"), v("")]),
  ])
  |> ignore
  for
    id in @host.entries(
      @host.sequence([
        v("export"),
        v("file"),
        v("preview"),
        v("summary"),
        v("items"),
        v("position"),
        v("apply"),
        v("cancel"),
        v("message"),
      ]),
    ) {
    @web.call(assertion, "ok", [
      @web.call(renderer, "includes", [
        v("id=\"notebook-progress-" + string(id) + "\""),
      ]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
fn review_recovery(app : V, arg_1 : V, arg_2 : V) -> V {
  let source : V = @host.default_value(arg_1, () => v("old-intro.md"))
  let target : V = @host.default_value(arg_2, () => v("intro.md"))
  @host.put(@host.invoke(recovery_id, [app, v("source")]), "value", source)
  |> ignore
  @web.call(@host.invoke(recovery_id, [app, v("source")]), "fire", [v("change")])
  |> ignore
  @host.put(@host.invoke(recovery_id, [app, v("target")]), "value", target)
  |> ignore
  @web.call(@host.invoke(recovery_id, [app, v("target")]), "fire", [v("change")])
  |> ignore
  @web.call(@host.invoke(recovery_id, [app, v("review")]), "click", [])
  |> ignore
  @web.undef()
}

///|
fn choose_recovery(app : V, mode : V) -> V {
  @host.put(@host.invoke(recovery_id, [app, v("mode")]), "value", mode)
  |> ignore
  @web.call(@host.invoke(recovery_id, [app, v("mode")]), "fire", [v("change")])
  |> ignore
  @web.undef()
}

///|
fn recovery_store(notes : V) -> V {
  return @web.create("Map", [
    @host.sequence([
      @host.sequence([
        notebook_key,
        @web.call(@web.global("JSON"), "stringify", [
          obj([("version", v(1)), ("notes", notes)]),
        ]),
      ]),
    ]),
  ])
}

///|
/// renamed-chapter recovery previews, cancels, copies, reopens and exports without deleting the old note
fn check_renamed_chapter_recovery_previews_cancels_copies_reopens_and() -> V {
  v(
    @web.promise(() => {
      let original : V = v(
        "Earlier context 東京 😀\r\nKeep exact spacing  ",
      )
      let a : V = boot(
        obj([
          (
            "store",
            recovery_store(
              @host.sequence([@host.sequence([v("old-intro.md"), original])]),
            ),
          ),
        ]),
      )
      let before : V = @host.invoke(state, [a])
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(recovery_id, [a, v("source")]), "value"),
        v(""),
        v("no source is guessed"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(recovery_id, [a, v("target")]), "value"),
        v(""),
        v("no destination is guessed"),
      ])
      |> ignore
      review_recovery(a, @web.undef(), @web.undef()) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(recovery_id, [a, v("original")]), "textContent"),
        original,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(recovery_id, [a, v("mode")]), "value"),
        v(""),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(recovery_id, [a, v("apply")]), "disabled"),
        v(true),
      ])
      |> ignore
      @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", [])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      choose_recovery(a, v("copy")) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(recovery_id, [a, v("result")]), "textContent"),
        original,
      ])
      |> ignore
      @web.call(@host.invoke(recovery_id, [a, v("cancel")]), "click", [])
      |> ignore
      @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", [])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      review_recovery(a, @web.undef(), @web.undef()) |> ignore
      choose_recovery(a, v("copy")) |> ignore
      @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", [])
      |> ignore
      let after : V = @host.invoke(state, [a])
      @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", [])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), after])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        original,
        v("selected destination refreshes to saved recovery"),
      ])
      |> ignore
      let reopened : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reopened, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        original,
      ])
      |> ignore
      @web.call(reopened, "select", [v("old-intro.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reopened, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        original,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reopened, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(reopened, "select", [v("intro.md")]) |> ignore
      @web.call(reopened, "edit", [
        @host.combine(original, v("\nNew chapter insight")),
      ])
      |> ignore
      @web.call(reopened, "save", []) |> ignore
      let text : V = await_value(@web.call(reopened, "archive", []))
      let notes : V = @web.create("Map", [
        @web.opt(@web.call(@web.global("JSON"), "parse", [text]), "notes"),
      ])
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [v("intro.md")]),
        @host.combine(original, v("\nNew chapter insight")),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [v("old-intro.md")]),
        original,
      ])
      |> ignore
      if truthy(
          @web.opt(
            @web.opt(@web.global("process"), "env"),
            "MOONBOOK_RECOVERY_EVIDENCE",
          ),
        ) {
        let dir : V = @web.opt(
          @web.opt(@web.global("process"), "env"),
          "MOONBOOK_RECOVERY_EVIDENCE",
        )
        @host.invoke(write_file_sync, [
          @host.combine(dir, v("/recovered-notebook.json")),
          text,
        ])
        |> ignore
        @host.invoke(write_file_sync, [
          @host.combine(dir, v("/recovered-notes.md")),
          await_value(@web.call(reopened, "export", [])),
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// existing destination offers exact append or replacement after explicit review
fn check_existing_destination_offers_exact_append_or_replacement_after() -> V {
  for
    element_53377 in @host.entries(
      @host.sequence([
        @host.sequence([v("append"), v("Current note\n\nRecovered note")]),
        @host.sequence([v("replace"), v("Recovered note")]),
      ]),
    ) {
    let group_53377 : V = element_53377
    let mode : V = @web.opt(group_53377, "0")
    let expected : V = @web.opt(group_53377, "1")
    let a : V = boot(
      obj([
        (
          "store",
          recovery_store(
            @host.sequence([
              @host.sequence([v("old-intro.md"), v("Recovered note")]),
              @host.sequence([v("intro.md"), v("Current note")]),
            ]),
          ),
        ),
      ]),
    )
    review_recovery(a, @web.undef(), @web.undef()) |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@host.invoke(recovery_id, [a, v("current")]), "textContent"),
      v("Current note"),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@host.invoke(recovery_id, [a, v("mode")]), "value"),
      v(""),
    ])
    |> ignore
    choose_recovery(a, mode) |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@host.invoke(recovery_id, [a, v("result")]), "textContent"),
      expected,
    ])
    |> ignore
    @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
    let notes : V = @web.create("Map", [
      @web.opt(
        @web.call(@web.global("JSON"), "parse", [
          @web.call(@web.opt(a, "store"), "get", [notebook_key]),
        ]),
        "notes",
      ),
    ])
    @web.call(assertion, "equal", [
      @web.call(notes, "get", [v("intro.md")]),
      expected,
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.call(notes, "get", [v("old-intro.md")]),
      v("Recovered note"),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// recovering to another chapter keeps the current draft unsaved and reading state byte-for-byte unchanged
fn check_recovering_to_another_chapter_keeps_the_current_draft() -> V {
  v(
    @web.promise(() => {
      let store : V = recovery_store(
        @host.sequence([
          @host.sequence([v("old-intro.md"), v("Earlier note")]),
          @host.sequence([v("intro.md"), v("Saved intro")]),
        ]),
      )
      let progress : V = @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("version", v(1)),
          ("read", @host.sequence([v("old-intro.md"), v("intro.md")])),
          ("last", v("intro.md")),
        ]),
      ])
      @web.call(store, "set", [progress_store_key, progress]) |> ignore
      let a : V = boot(obj([("store", store)]))
      @web.call(a, "edit", [v("Unrelated unsaved draft")]) |> ignore
      review_recovery(a, v("old-intro.md"), v("nested/README.md")) |> ignore
      choose_recovery(a, v("copy")) |> ignore
      @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", [])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Unrelated unsaved draft"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v("intro.md"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [v("Unsaved note"), v("")]),
      ])
      |> ignore
      let notes : V = @web.create("Map", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            @web.call(store, "get", [notebook_key]),
          ]),
          "notes",
        ),
      ])
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [v("intro.md")]),
        v("Saved intro"),
        v("unrelated draft was not persisted"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [v("nested/README.md")]),
        v("Earlier note"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(store, "get", [progress_store_key]),
        progress,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(
          @web.create("Map", [
            @web.opt(
              @web.call(@web.global("JSON"), "parse", [
                await_value(@web.call(a, "archive", [])),
              ]),
              "notes",
            ),
          ]),
          "get",
          [v("intro.md")],
        ),
        v("Unrelated unsaved draft"),
      ])
      |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(assertion, "equal", [
        @web.call(
          @web.create("Map", [
            @web.opt(
              @web.call(@web.global("JSON"), "parse", [
                @web.call(store, "get", [notebook_key]),
              ]),
              "notes",
            ),
          ]),
          "get",
          [v("intro.md")],
        ),
        v("Unrelated unsaved draft"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// a destination draft is reviewed and saved with append while a source draft remains unsaved
fn check_a_destination_draft_is_reviewed_and_saved_with() -> V {
  let a : V = boot(
    obj([
      (
        "store",
        recovery_store(
          @host.sequence([
            @host.sequence([v("old-intro.md"), v("Saved old note")]),
            @host.sequence([v("intro.md"), v("Saved destination")]),
          ]),
        ),
      ),
    ]),
  )
  @web.call(a, "edit", [v("Destination draft")]) |> ignore
  review_recovery(a, @web.undef(), @web.undef()) |> ignore
  choose_recovery(a, v("append")) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [a, v("result")]), "textContent"),
    v("Destination draft\n\nSaved old note"),
  ])
  |> ignore
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Destination draft\n\nSaved old note"),
  ])
  |> ignore
  @web.call(a, "select", [v("old-intro.md")]) |> ignore
  @web.call(a, "edit", [v("Edited source draft")]) |> ignore
  review_recovery(a, v("old-intro.md"), v("nested/README.md")) |> ignore
  choose_recovery(a, v("copy")) |> ignore
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  let notes : V = @web.create("Map", [
    @web.opt(
      @web.call(@web.global("JSON"), "parse", [
        @web.call(@web.opt(a, "store"), "get", [notebook_key]),
      ]),
      "notes",
    ),
  ])
  @web.call(assertion, "equal", [
    @web.call(notes, "get", [v("old-intro.md")]),
    v("Saved old note"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(notes, "get", [v("nested/README.md")]),
    v("Edited source draft"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("Edited source draft"),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @host.invoke(status, [a]),
    @web.create("RegExp", [v("Unsaved note"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// changed notes require a fresh recovery choice and preserve another tab edits
fn check_changed_notes_require_a_fresh_recovery_choice_and() -> V {
  let a : V = boot(
    obj([
      (
        "store",
        recovery_store(
          @host.sequence([
            @host.sequence([v("old-intro.md"), v("Source")]),
            @host.sequence([v("intro.md"), v("Destination")]),
          ]),
        ),
      ),
    ]),
  )
  review_recovery(a, @web.undef(), @web.undef()) |> ignore
  choose_recovery(a, v("replace")) |> ignore
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(b, "edit", [v("Newer destination")]) |> ignore
  @web.call(b, "save", []) |> ignore
  let before : V = @host.invoke(state, [a])
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(recovery_id, [a, v("message")]), "textContent"),
    @web.create("RegExp", [v("changed during preview"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [a, v("current")]), "textContent"),
    v("Newer destination"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [a, v("mode")]), "value"),
    v(""),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [a, v("apply")]), "disabled"),
    v(true),
  ])
  |> ignore
  choose_recovery(a, v("append")) |> ignore
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  @web.call(assertion, "equal", [
    @web.call(
      @web.create("Map", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            @web.call(@web.opt(a, "store"), "get", [notebook_key]),
          ]),
          "notes",
        ),
      ]),
      "get",
      [v("intro.md")],
    ),
    v("Newer destination\n\nSource"),
  ])
  |> ignore
  review_recovery(a, @web.undef(), @web.undef()) |> ignore
  choose_recovery(a, v("replace")) |> ignore
  @web.call(a, "edit", [v("New destination draft")]) |> ignore
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(recovery_id, [a, v("message")]), "textContent"),
    @web.create("RegExp", [v("changed during preview"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [a, v("current")]), "textContent"),
    v("New destination draft"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
      "value",
    ),
    v("New destination draft"),
  ])
  |> ignore
  @web.undef()
}

///|
/// changing the destination cancels the old recovery and a deleted source cannot be recovered from a stale preview
fn check_changing_the_destination_cancels_the_old_recovery_and() -> V {
  let a : V = boot(
    obj([
      (
        "store",
        recovery_store(
          @host.sequence([@host.sequence([v("old-intro.md"), v("Old note")])]),
        ),
      ),
    ]),
  )
  review_recovery(a, @web.undef(), @web.undef()) |> ignore
  choose_recovery(a, v("copy")) |> ignore
  @host.put(
    @host.invoke(recovery_id, [a, v("target")]),
    "value",
    v("nested/README.md"),
  )
  |> ignore
  @web.call(@host.invoke(recovery_id, [a, v("target")]), "fire", [v("change")])
  |> ignore
  let before : V = @host.invoke(state, [a])
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [a, v("preview")]), "hidden"),
    v(true),
  ])
  |> ignore
  review_recovery(a, @web.undef(), @web.undef()) |> ignore
  choose_recovery(a, v("copy")) |> ignore
  let b : V = boot(obj([("store", @web.opt(a, "store"))]))
  @web.call(b, "select", [v("old-intro.md")]) |> ignore
  @web.call(b, "edit", [v("")]) |> ignore
  @web.call(b, "save", []) |> ignore
  let deleted : V = @host.invoke(state, [a])
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), deleted])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(recovery_id, [a, v("message")]), "textContent"),
    @web.create("RegExp", [v("available removed-chapter note"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// exact Unicode paths and literal note text survive a manually chosen same-title destination
fn check_exact_unicode_paths_and_literal_note_text_survive() -> V {
  let old : V = v("old/東京 <b>.md")
  let target : V = v("new/東京 <b>.md")
  let text : V = v("<script>literal()</script> &\n# Note")
  let payload : V = obj([
    ("title", v("Book")),
    (
      "pages",
      @host.sequence([
        obj([
          ("title", v("Same title")),
          ("path", v("other.md")),
          ("href", v("../other.html")),
        ]),
        obj([
          ("title", v("Same title")),
          ("path", target),
          ("href", v("../new.html")),
        ]),
      ]),
    ),
  ])
  let a : V = boot(
    obj([
      ("store", recovery_store(@host.sequence([@host.sequence([old, text])]))),
      ("payload", payload),
    ]),
  )
  review_recovery(a, old, target) |> ignore
  choose_recovery(a, v("copy")) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [a, v("original")]), "textContent"),
    text,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@host.invoke(recovery_id, [a, v("original")]), "children"),
      "length",
    ),
    v(0),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @web.call(
      @web.opt(@host.invoke(recovery_id, [a, v("summary")]), "textContent"),
      "includes",
      [target],
    ),
  ])
  |> ignore
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  let notes : V = @web.create("Map", [
    @web.opt(
      @web.call(@web.global("JSON"), "parse", [
        @web.call(@web.opt(a, "store"), "get", [notebook_key]),
      ]),
      "notes",
    ),
  ])
  @web.call(assertion, "equal", [@web.call(notes, "get", [target]), text])
  |> ignore
  @web.call(assertion, "equal", [@web.call(notes, "get", [old]), text])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(notes, "has", [v("other.md")]),
    v(false),
  ])
  |> ignore
  @web.undef()
}

///|
/// storage-denied recovery remains exportable with its original note and departure warning
fn check_storage_denied_recovery_remains_exportable_with_its_original() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(
        obj([
          (
            "store",
            recovery_store(
              @host.sequence([
                @host.sequence([v("old-intro.md"), v("Keep both copies")]),
              ]),
            ),
          ),
          ("failWrite", v(true)),
        ]),
      )
      let before : V = @host.invoke(state, [a])
      review_recovery(a, @web.undef(), @web.undef()) |> ignore
      choose_recovery(a, v("copy")) |> ignore
      @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", [])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(@host.invoke(recovery_id, [a, v("message")]), "textContent"),
        @web.create("RegExp", [v("tab only"), v("")]),
      ])
      |> ignore
      let notes : V = @web.create("Map", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(@web.call(a, "archive", [])),
          ]),
          "notes",
        ),
      ])
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [v("intro.md")]),
        v("Keep both copies"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(notes, "get", [v("old-intro.md")]),
        v("Keep both copies"),
      ])
      |> ignore
      let mut warned : V = v(false)
      @host.invoke(
        @web.call(@web.opt(a, "windowEvents"), "get", [v("beforeunload")]),
        [
          obj([
            (
              "preventDefault",
              v(() => {
                ({
                  warned = v(true)
                  warned
                })
                |> ignore
                @web.undef()
              }),
            ),
          ]),
        ],
      )
      |> ignore
      @web.call(assertion, "equal", [warned, v(true)]) |> ignore
      @web.undef()
    }),
  )
}

///|
/// recovery needs both an available removed note and an explicitly chosen current chapter
fn check_recovery_needs_both_an_available_removed_note_and() -> V {
  let empty : V = boot(@web.undef())
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [empty, v("review")]), "disabled"),
    v(true),
  ])
  |> ignore
  let removed_only : V = boot(
    obj([
      (
        "payload",
        obj([("title", v("No chapters")), ("pages", @host.sequence([]))]),
      ),
      (
        "store",
        recovery_store(
          @host.sequence([@host.sequence([v("old-intro.md"), v("Note")])]),
        ),
      ),
    ]),
  )
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(recovery_id, [removed_only, v("review")]), "disabled"),
    v(true),
  ])
  |> ignore
  let a : V = boot(
    obj([
      (
        "store",
        recovery_store(
          @host.sequence([@host.sequence([v("old-intro.md"), v("Note")])]),
        ),
      ),
    ]),
  )
  let before : V = @host.invoke(state, [a])
  review_recovery(a, v("old-intro.md"), v("")) |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(recovery_id, [a, v("message")]), "textContent"),
    @web.create("RegExp", [v("Choose a current destination"), v("")]),
  ])
  |> ignore
  review_recovery(a, v("intro.md"), v("nested/README.md")) |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.invoke(recovery_id, [a, v("message")]), "textContent"),
    @web.create("RegExp", [v("available removed"), v("")]),
  ])
  |> ignore
  @web.call(@host.invoke(recovery_id, [a, v("apply")]), "click", []) |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
  |> ignore
  @web.undef()
}

///|
/// recovery controls and exact production script are composed into the ordinary notebook renderer
fn check_recovery_controls_and_exact_production_script_are_composed() -> V {
  if truthy(v(!truthy(from_source))) {
    return @web.undef()
  }
  let renderer : V = @host.invoke(read_file_sync, [
    @web.create("URL", [
      v("../html/renderer_notebook.mbt"),
      @web.opt(file_meta, "url"),
    ]),
    v("utf8"),
  ])
  @web.call(assertion, "match", [
    renderer,
    @web.create("RegExp", [v("notebook_bundle"), v("")]),
  ])
  |> ignore
  for
    id in @host.entries(
      @host.sequence([
        v("source"),
        v("target"),
        v("review"),
        v("message"),
        v("preview"),
        v("summary"),
        v("original"),
        v("current"),
        v("mode"),
        v("result"),
        v("apply"),
        v("cancel"),
      ]),
    ) {
    @web.call(assertion, "ok", [
      @web.call(renderer, "includes", [
        v("id=\"notebook-recovery-" + string(id) + "\""),
      ]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
fn include_note(app : V, path : V, checked : V) -> V {
  let row : V = @web.call(@host.invoke(import_rows, [app]), "find", [
    v((item : V) => {
      v(
        same(
          @web.opt(
            @host.lookup(@web.opt(item, "children"), v(0)),
            "textContent",
          ),
          path,
        ),
      )
    }),
  ])
  @web.call(assertion, "ok", [
    row,
    @host.combine(v("incoming path is displayed: "), path),
  ])
  |> ignore
  let checkbox : V = @host.lookup(
    @web.opt(@host.lookup(@web.opt(row, "children"), v(3)), "children"),
    v(0),
  )
  @host.put(checkbox, "checked", checked) |> ignore
  @web.call(checkbox, "fire", [v("change")]) |> ignore
  @web.undef()
}

///|
/// selective restore previews all incoming notes and reopens only the chosen chapter at a moved book copy
fn check_selective_restore_previews_all_incoming_notes_and_reopens() -> V {
  v(
    @web.promise(() => {
      let source : V = boot(
        obj([("href", v("https://other.test/source/__moonbook/notebook.html"))]),
      )
      @web.call(source, "edit", [v("Archive introduction")]) |> ignore
      @web.call(source, "save", []) |> ignore
      @web.call(source, "select", [v("nested/README.md")]) |> ignore
      @web.call(source, "edit", [v("Research 東京 😀\r\nExactly retained")])
      |> ignore
      @web.call(source, "save", []) |> ignore
      let transfer : V = @web.call(@web.global("JSON"), "parse", [
        await_value(@web.call(source, "archive", [])),
      ])
      @web.call(@web.opt(transfer, "notes"), "push", [
        @host.sequence([
          v("removed/<old>.md"),
          v("Private retired note <script>inert</script>"),
        ]),
      ])
      |> ignore
      let text : V = @web.call(@web.global("JSON"), "stringify", [transfer])
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Saved destination introduction")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @host.invoke(mark, [a]) |> ignore
      @web.call(a, "edit", [v("Unsaved destination introduction")]) |> ignore
      let before : V = @host.invoke(state, [a])
      let writes_before : V = @web.opt(@web.opt(a, "writes"), "length")
      let progress_before : V = @web.call(@web.opt(a, "store"), "get", [
        progress_key,
      ])
      await_value(@web.call(a, "import", [text])) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        writes_before,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(import_rows, [a]), "length"),
        v(3),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(
            @web.opt(
              @host.lookup(@host.invoke(import_rows, [a]), v(2)),
              "children",
            ),
            v(0),
          ),
          "textContent",
        ),
        v("removed/<old>.md"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(
            @web.opt(
              @host.lookup(@host.invoke(import_rows, [a]), v(2)),
              "children",
            ),
            v(2),
          ),
          "textContent",
        ),
        v("Private retired note <script>inert</script>"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @host.lookup(
            @web.opt(
              @host.lookup(@host.invoke(import_rows, [a]), v(2)),
              "children",
            ),
            v(1),
          ),
          "textContent",
        ),
        @web.create("RegExp", [v("Removed chapter"), v("")]),
      ])
      |> ignore
      @host.invoke(clear_imports, [a]) |> ignore
      include_note(a, v("nested/README.md"), v(true)) |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-selection")]),
          "textContent",
        ),
        @web.create("RegExp", [v("1 of 3"), v("")]),
      ])
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        @host.combine(writes_before, v(1)),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@host.invoke(saved_notes, [a]), "get", [v("intro.md")]),
        v("Saved destination introduction"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@host.invoke(saved_notes, [a]), "has", [v("removed/<old>.md")]),
        v(false),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Unsaved destination introduction"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(search(a, v("Unsaved"), v("draft")), "length"),
        v(1),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@web.opt(a, "store"), "get", [progress_key]),
        progress_before,
      ])
      |> ignore
      let reopened : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(reopened, "select", [v("nested/README.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reopened, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Research 東京 😀\r\nExactly retained"),
      ])
      |> ignore
      @web.call(reopened, "edit", [v("Research after selective restore")])
      |> ignore
      @web.call(reopened, "save", []) |> ignore
      let result : V = await_value(@web.call(reopened, "archive", []))
      @web.call(assertion, "equal", [
        @web.call(
          @web.create("Map", [
            @web.opt(@web.call(@web.global("JSON"), "parse", [result]), "notes"),
          ]),
          "get",
          [v("nested/README.md")],
        ),
        v("Research after selective restore"),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        v(
          !truthy(
            @web.call(
              await_value(@web.call(reopened, "export", [])),
              "includes",
              [v("Private retired note")],
            ),
          ),
        ),
      ])
      |> ignore
      let count : V = @web.opt(@web.opt(a, "writes"), "length")
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        count,
        v("completed apply cannot repeat"),
      ])
      |> ignore
      if truthy(
          @web.opt(
            @web.opt(@web.global("process"), "env"),
            "MOONBOOK_SELECTION_EVIDENCE",
          ),
        ) {
        @host.invoke(write_file_sync, [
          @host.combine(
            @web.opt(
              @web.opt(@web.global("process"), "env"),
              "MOONBOOK_SELECTION_EVIDENCE",
            ),
            v("/incoming-notebook.json"),
          ),
          text,
        ])
        |> ignore
        @host.invoke(write_file_sync, [
          @host.combine(
            @web.opt(
              @web.opt(@web.global("process"), "env"),
              "MOONBOOK_SELECTION_EVIDENCE",
            ),
            v("/selected-restored-notebook.json"),
          ),
          result,
        ])
        |> ignore
        @host.invoke(write_file_sync, [
          @host.combine(
            @web.opt(
              @web.opt(@web.global("process"), "env"),
              "MOONBOOK_SELECTION_EVIDENCE",
            ),
            v("/selected-restored-notes.md"),
          ),
          await_value(@web.call(reopened, "export", [])),
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// clear and select all control incoming inclusion without writing; no selection and empty imports cannot save drafts
fn check_clear_and_select_all_control_incoming_inclusion_without() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Keep this unsaved")]) |> ignore
      let before : V = @host.invoke(state, [a])
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([v("a.md"), v("First")]),
              @host.sequence([v("b.md"), v("Second")]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @host.invoke(clear_imports, [a]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-apply")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        v(0),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [v("No notes selected"), v("")]),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-all")]),
        "click",
        [],
      )
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@host.invoke(import_rows, [a]), "every", [
          v((row : V) => {
            @web.opt(
              @host.lookup(
                @web.opt(
                  @host.lookup(@web.opt(row, "children"), v(3)),
                  "children",
                ),
                v(0),
              ),
              "checked",
            )
          }),
        ]),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-selection")]),
          "textContent",
        ),
        @web.create("RegExp", [v("2 of 2"), v("")]),
      ])
      |> ignore
      @web.call(a, "cancel", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      await_value(
        @web.call(a, "import", [@host.invoke(archive, [@host.sequence([])])]),
      )
      |> ignore
      for
        id in @host.entries(
          @host.sequence([
            v("notebook-archive-all"),
            v("notebook-archive-none"),
            v("notebook-archive-apply"),
          ]),
        ) {
        @web.call(assertion, "equal", [
          @web.opt(@web.call(@web.opt(a, "ids"), "get", [id]), "disabled"),
          v(true),
        ])
        |> ignore
      }
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        v(0),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Keep this unsaved"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// unchecked conflicts ignore a replacement choice and selected conflicts require explicit replacement
fn check_unchecked_conflicts_ignore_a_replacement_choice_and_selected() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Local intro")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [v("nested/README.md")]) |> ignore
      @web.call(a, "edit", [v("Local nested")]) |> ignore
      @web.call(a, "save", []) |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([v("intro.md"), v("Incoming intro")]),
              @host.sequence([v("nested/README.md"), v("Incoming nested")]),
              @host.sequence([v("extra.md"), v("Do not restore")]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(0)),
        "value",
        v("import"),
      )
      |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(1)),
        "value",
        v("import"),
      )
      |> ignore
      include_note(a, v("intro.md"), v(false)) |> ignore
      include_note(a, v("extra.md"), v(false)) |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [
        @host.sequence(
          @host.spread([
            v(
              @web.call(@web.global("Array"), "from", [
                @host.invoke(saved_notes, [a]),
              ]),
            ),
          ]).cast(),
        ),
        @host.sequence([
          @host.sequence([v("intro.md"), v("Local intro")]),
          @host.sequence([v("nested/README.md"), v("Incoming nested")]),
        ]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Incoming nested"),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(status, [a]),
        @web.create("RegExp", [v("1 selected notes imported"), v("")]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// kept-current and identical incoming notes leave an active draft unsaved until the reader saves
fn check_kept_current_and_identical_incoming_notes_leave_an() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Original saved")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "edit", [v("Draft local")]) |> ignore
      let before : V = @host.invoke(state, [a])
      let count : V = @web.opt(@web.opt(a, "writes"), "length")
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([v("intro.md"), v("Different incoming")]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        count,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(search(a, v("Draft"), v("draft")), "length"),
        v(1),
      ])
      |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("intro.md"), v("Draft local")])]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        count,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(search(a, v("Draft"), v("draft")), "length"),
        v(1),
      ])
      |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([v("intro.md"), v("Chosen replacement")]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(0)),
        "value",
        v("import"),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.call(@host.invoke(saved_notes, [a]), "get", [v("intro.md")]),
        v("Chosen replacement"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(search(a, v(""), v("draft")), "length"),
        v(0),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// selectively importing another note does not persist a draft deletion or change chapter selection
fn check_selectively_importing_another_note_does_not_persist_a() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Saved text")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "edit", [v("")]) |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([v("intro.md"), v("Skipped incoming")]),
              @host.sequence([v("nested/README.md"), v("Selected incoming")]),
            ]),
          ]),
        ]),
      )
      |> ignore
      include_note(a, v("intro.md"), v(false)) |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "equal", [
        @web.call(@host.invoke(saved_notes, [a]), "get", [v("intro.md")]),
        v("Saved text"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v(""),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        v("intro.md"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(
          @web.create("Map", [
            @web.opt(
              @web.call(@web.global("JSON"), "parse", [
                await_value(@web.call(a, "archive", [])),
              ]),
              "notes",
            ),
          ]),
          "has",
          [v("intro.md")],
        ),
        v(false),
        v("archive still overlays unsaved deletion"),
      ])
      |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(assertion, "equal", [
        @web.call(@host.invoke(saved_notes, [a]), "has", [v("intro.md")]),
        v(false),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// edited Markdown selectively restores only the chosen sections and can be edited and exported again
fn check_edited_markdown_selectively_restores_only_the_chosen_sections() -> V {
  v(
    @web.promise(() => {
      let source : V = boot(@web.undef())
      @web.call(source, "edit", [v("First section")]) |> ignore
      @web.call(source, "save", []) |> ignore
      @web.call(source, "select", [v("nested/README.md")]) |> ignore
      @web.call(source, "edit", [v("Second section")]) |> ignore
      let text : V = @web.call(
        await_value(@web.call(source, "export", [])),
        "replace",
        [v("> Second section"), v("> Edited second section")],
      )
      let a : V = boot(@web.undef())
      await_value(@web.call(a, "import", [text])) |> ignore
      @web.call(assertion, "match", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-summary")]),
          "textContent",
        ),
        @web.create("RegExp", [v("Edited Markdown"), v("")]),
      ])
      |> ignore
      @host.invoke(clear_imports, [a]) |> ignore
      include_note(a, v("nested/README.md"), v(true)) |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [
        @host.sequence(
          @host.spread([
            v(
              @web.call(@web.global("Array"), "from", [
                @host.invoke(saved_notes, [a]),
              ]),
            ),
          ]).cast(),
        ),
        @host.sequence([
          @host.sequence([v("nested/README.md"), v("Edited second section")]),
        ]),
      ])
      |> ignore
      let reloaded : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(reloaded, "select", [v("nested/README.md")]) |> ignore
      @web.call(reloaded, "edit", [v("Continued after external editing")])
      |> ignore
      @web.call(reloaded, "save", []) |> ignore
      let result : V = await_value(@web.call(reloaded, "export", []))
      @web.call(assertion, "ok", [
        @web.call(result, "includes", [v("Continued after external editing")]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        v(!truthy(@web.call(result, "includes", [v("First section")]))),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// changed notes clear every incoming selection before a renewed selective restore
fn check_changed_notes_clear_every_incoming_selection_before_a() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Original")]) |> ignore
      @web.call(a, "save", []) |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([v("intro.md"), v("Incoming intro")]),
              @host.sequence([v("nested/README.md"), v("Incoming nested")]),
              @host.sequence([v("gone.md"), v("Skip removed")]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @host.put(
        @host.lookup(@web.call(a, "choices", []), v(0)),
        "value",
        v("import"),
      )
      |> ignore
      include_note(a, v("gone.md"), v(false)) |> ignore
      let b : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(b, "edit", [v("Newer original")]) |> ignore
      @web.call(b, "save", []) |> ignore
      let before : V = @host.invoke(state, [a])
      let count : V = @web.opt(@web.opt(a, "writes"), "length")
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        count,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.call(@host.invoke(import_rows, [a]), "every", [
          v((row : V) => {
            v(
              !truthy(
                @web.opt(
                  @host.lookup(
                    @web.opt(
                      @host.lookup(@web.opt(row, "children"), v(3)),
                      "children",
                    ),
                    v(0),
                  ),
                  "checked",
                ),
              ),
            )
          }),
        ]),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-archive-apply")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.lookup(@web.call(a, "choices", []), v(0)), "value"),
        v("keep"),
      ])
      |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      include_note(a, v("nested/README.md"), v(true)) |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [
        @host.sequence(
          @host.spread([
            v(
              @web.call(@web.global("Array"), "from", [
                @host.invoke(saved_notes, [a]),
              ]),
            ),
          ]).cast(),
        ),
        @host.sequence([
          @host.sequence([v("intro.md"), v("Newer original")]),
          @host.sequence([v("nested/README.md"), v("Incoming nested")]),
        ]),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// cancel and a newly chosen file discard old inclusion choices without importing either file
fn check_cancel_and_a_newly_chosen_file_discard_old() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Unsaved")]) |> ignore
      let before : V = @host.invoke(state, [a])
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("first.md"), v("First")])]),
          ]),
        ]),
      )
      |> ignore
      @host.invoke(clear_imports, [a]) |> ignore
      @web.call(a, "cancel", []) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.invoke(import_rows, [a]), "length"),
        v(0),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([@host.sequence([v("second.md"), v("Second")])]),
          ]),
        ]),
      )
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(
            @web.opt(
              @host.lookup(
                @web.opt(
                  @host.lookup(@host.invoke(import_rows, [a]), v(0)),
                  "children",
                ),
                v(3),
              ),
              "children",
            ),
            v(0),
          ),
          "checked",
        ),
        v(true),
      ])
      |> ignore
      @web.call(a, "cancel", []) |> ignore
      @web.call(a, "apply", []) |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Unsaved"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// selected removed-path notes remain editable and exportable with unavailable storage
fn check_selected_removed_path_notes_remain_editable_and_exportable() -> V {
  v(
    @web.promise(() => {
      let key : V = v(
        "moonbook.reader-notebook.v1:https://example.test/library/aurora/",
      )
      for
        options in @host.entries(
          @host.sequence([
            obj([("failWrite", v(true))]),
            obj([
              (
                "store",
                @web.create("Map", [
                  @host.sequence([@host.sequence([key, v("{unreadable")])]),
                ]),
              ),
            ]),
          ]),
        ) {
        let a : V = boot(options)
        let before : V = @host.invoke(state, [a])
        await_value(
          @web.call(a, "import", [
            @host.invoke(archive, [
              @host.sequence([
                @host.sequence([v("removed/東京.md"), v("Selected old note")]),
                @host.sequence([v("skip.md"), v("Excluded note")]),
              ]),
            ]),
          ]),
        )
        |> ignore
        @host.invoke(clear_imports, [a]) |> ignore
        include_note(a, v("removed/東京.md"), v(true)) |> ignore
        @web.call(a, "apply", []) |> ignore
        @web.call(assertion, "match", [
          @host.invoke(status, [a]),
          @web.create("RegExp", [v("tab only"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
        |> ignore
        @web.call(a, "select", [v("removed/東京.md")]) |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [v("notebook-open")]),
            "hidden",
          ),
          v(true),
        ])
        |> ignore
        @web.call(a, "edit", [v("Edited recovered note")]) |> ignore
        @web.call(a, "save", []) |> ignore
        @web.call(assertion, "deepEqual", [
          @web.opt(
            @web.call(@web.global("JSON"), "parse", [
              await_value(@web.call(a, "archive", [])),
            ]),
            "notes",
          ),
          @host.sequence([
            @host.sequence([v("removed/東京.md"), v("Edited recovered note")]),
          ]),
        ])
        |> ignore
        @web.call(assertion, "ok", [
          v(
            !truthy(
              @web.call(await_value(@web.call(a, "export", [])), "includes", [
                v("Excluded note"),
              ]),
            ),
          ),
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// selective import controls are composed into the real notebook and checkbox labels name exact paths
fn check_selective_import_controls_are_composed_into_the_real() -> V {
  v(
    @web.promise(() => {
      let source : V = @host.invoke(read_file_sync, [
        @web.create("URL", [
          v("../html/renderer_notebook.mbt"),
          @web.opt(file_meta, "url"),
        ]),
        v("utf8"),
      ])
      for
        id in @host.entries(
          @host.sequence([
            v("notebook-archive-items"),
            v("notebook-archive-selection"),
            v("notebook-archive-all"),
            v("notebook-archive-none"),
          ]),
        ) {
        @web.call(assertion, "ok", [
          @web.call(source, "includes", [
            @host.combine(@host.combine(v("id=\""), id), v("\"")),
          ]),
        ])
        |> ignore
      }
      @web.call(assertion, "ok", [
        @web.call(source, "includes", [
          v(
            "id=\"notebook-archive-selection\" role=\"status\" aria-live=\"polite\"",
          ),
        ]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(source, "includes", [v(">Import selected notes</button>")]),
      ])
      |> ignore
      let a : V = boot(@web.undef())
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([
                v("chapter <img>.md"),
                v("<script>plain text</script>"),
              ]),
            ]),
          ]),
        ]),
      )
      |> ignore
      let row : V = @host.lookup(@host.invoke(import_rows, [a]), v(0))
      @web.call(assertion, "equal", [
        @web.opt(@host.lookup(@web.opt(row, "children"), v(3)), "textContent"),
        v("Include incoming note for chapter <img>.md"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(
            @web.opt(@host.lookup(@web.opt(row, "children"), v(3)), "children"),
            v(0),
          ),
          "type",
        ),
        v("checkbox"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@host.lookup(@web.opt(row, "children"), v(2)), "textContent"),
        v("<script>plain text</script>"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
fn review_export(app : V) -> V {
  @web.call(
    @web.call(@web.opt(app, "ids"), "get", [v("notebook-selected-review")]),
    "click",
    [],
  )
  |> ignore
  return export_controls(app)
}

///|
fn export_controls(app : V) -> V {
  return @web.create("Map", [
    @web.call(
      @web.opt(
        @web.call(@web.opt(app, "ids"), "get", [v("notebook-selected-items")]),
        "children",
      ),
      "map",
      [
        v((field : V) => {
          @host.sequence([
            @web.opt(
              @host.lookup(@web.opt(field, "children"), v(0)),
              "textContent",
            ),
            @host.lookup(
              @web.opt(
                @host.lookup(@web.opt(field, "children"), v(3)),
                "children",
              ),
              v(0),
            ),
          ])
        }),
      ],
    ),
  ])
}

///|
fn choose_export(app : V, paths : V) -> V {
  let controls : V = export_controls(app)
  for path in @host.entries(paths) {
    let control : V = @web.call(controls, "get", [path])
    @web.call(assertion, "ok", [control, path]) |> ignore
    @host.put(control, "checked", v(true)) |> ignore
    @web.call(control, "fire", [v("change")]) |> ignore
  }
  @web.undef()
}

///|
fn export_chosen(app : V, arg_1 : V) -> V {
  v(
    @web.promise(() => {
      let kind : V = @host.default_value(arg_1, () => v("archive"))
      let previous : V = @web.opt(@web.opt(app, "downloads"), "length")
      @web.call(
        @web.call(@web.opt(app, "ids"), "get", [
          @host.combine(v("notebook-selected-"), kind),
        ]),
        "click",
        [],
      )
      |> ignore
      return if truthy(
          v(
            number(@web.opt(@web.opt(app, "downloads"), "length")) >
            number(previous),
          ),
        ) {
        @web.call(
          @web.call(@web.opt(app, "downloads"), "at", [v(-number(v(1)))]),
          "text",
          [],
        )
      } else {
        @web.undef()
      }
    }),
  )
}

///|
/// selected export reviews full notes and downloads only checked exact paths without saving a draft
fn check_selected_export_reviews_full_notes_and_downloads_only() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Private introduction not for this brief")])
      |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-read-toggle")]),
        "click",
        [],
      )
      |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [
        v("Full selected draft 東京 😀\r\nKeep indentation:  x  "),
      ])
      |> ignore
      let before : V = @host.invoke(state, [a])
      let writes : V = @web.opt(@web.opt(a, "writes"), "length")
      let controls : V = review_export(a)
      @web.call(assertion, "equal", [@web.opt(controls, "size"), v(2)])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(
          @host.sequence(
            @host.spread([
              v(
                @web.call(@web.global("Array"), "from", [
                  @web.call(controls, "values", []),
                ]),
              ),
            ]).cast(),
          ),
          "every",
          [v((control : V) => v(same(@web.opt(control, "checked"), v(false))))],
        ),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-archive")]),
          "disabled",
        ),
        v(true),
      ])
      |> ignore
      let preview : V = @host.lookup(
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-items")]),
          "children",
        ),
        v(1),
      )
      @web.call(assertion, "match", [
        @web.opt(
          @host.lookup(@web.opt(preview, "children"), v(1)),
          "textContent",
        ),
        @web.create("RegExp", [v("Unsaved draft"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @host.lookup(@web.opt(preview, "children"), v(2)),
          "textContent",
        ),
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        await_value(export_chosen(a, @web.undef())),
        @web.undef(),
      ])
      |> ignore
      choose_export(
        a,
        @host.sequence([
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
        ]),
      )
      |> ignore
      let text : V = await_value(export_chosen(a, @web.undef()))
      let exported : V = @web.call(@web.global("JSON"), "parse", [text])
      @web.call(assertion, "deepEqual", [
        @web.opt(exported, "notes"),
        @host.sequence([
          @host.sequence([
            @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
            v("Full selected draft 東京 😀\r\nKeep indentation:  x  "),
          ]),
        ]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(exported, "title"),
        @web.opt(data, "title"),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @host.then_value(
          @host.then_value(
            v(!truthy(@web.call(text, "includes", [v("intro.md")]))),
            () => {
              v(
                !truthy(
                  @web.call(text, "includes", [v("Private introduction")]),
                ),
              )
            },
          ),
          () => {
            v(
              !truthy(@web.call(text, "includes", [v("https://example.test/")])),
            )
          },
        ),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(@web.opt(a, "body"), "children"), "at", [
            v(-number(v(1))),
          ]),
          "download",
        ),
        v("selected-reading-notebook.json"),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(a, "writes"), "length"),
        writes,
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-chapters")]),
          "value",
        ),
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      let mut prevented : V = v(false)
      @host.invoke(
        @web.call(@web.opt(a, "windowEvents"), "get", [v("beforeunload")]),
        [
          obj([
            (
              "preventDefault",
              v(() => {
                ({
                  prevented = v(true)
                  prevented
                })
                |> ignore
                @web.undef()
              }),
            ),
          ]),
        ],
      )
      |> ignore
      @web.call(assertion, "equal", [
        prevented,
        v(true),
        v("export did not mark a draft saved"),
      ])
      |> ignore
      let reload : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(reload, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(reload, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v(""),
      ])
      |> ignore
      if truthy(
          @web.opt(
            @web.opt(@web.global("process"), "env"),
            "MOONBOOK_SELECTED_EXPORT_EVIDENCE",
          ),
        ) {
        @host.invoke(write_file_sync, [
          @host.combine(
            @web.opt(
              @web.opt(@web.global("process"), "env"),
              "MOONBOOK_SELECTED_EXPORT_EVIDENCE",
            ),
            v("/selected-reading-notebook.json"),
          ),
          text,
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// selected archive transfers chosen current and removed notes to another notebook and supports continued editing
fn check_selected_archive_transfers_chosen_current_and_removed_notes() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([v("retired.md"), v("Historical context")]),
              @host.sequence([
                @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
                v("Nested context"),
              ]),
              @host.sequence([
                @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
                v("Keep private"),
              ]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      let before : V = @host.invoke(state, [a])
      review_export(a) |> ignore
      choose_export(
        a,
        @host.sequence([
          v("retired.md"),
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
        ]),
      )
      |> ignore
      let text : V = await_value(export_chosen(a, @web.undef()))
      @web.call(assertion, "deepEqual", [
        @web.call(
          @web.opt(@web.call(@web.global("JSON"), "parse", [text]), "notes"),
          "map",
          [v((row : V) => @host.lookup(row, v(0)))],
        ),
        @host.sequence([
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
          v("retired.md"),
        ]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      let href : V = v("https://destination.test/copy/__moonbook/notebook.html")
      let b : V = boot(obj([("href", href)]))
      await_value(@web.call(b, "import", [text])) |> ignore
      @web.call(b, "apply", []) |> ignore
      @web.call(b, "select", [v("retired.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Historical context"),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-open")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(b, "edit", [v("Historical context, revised")]) |> ignore
      @web.call(b, "save", []) |> ignore
      let c : V = boot(obj([("href", href), ("store", @web.opt(b, "store"))]))
      @web.call(c, "select", [v("retired.md")]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(c, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Historical context, revised"),
      ])
      |> ignore
      let transferred : V = @web.call(@web.global("JSON"), "parse", [
        await_value(@web.call(c, "archive", [])),
      ])
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(transferred, "notes"), "length"),
        v(2),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        v(
          !truthy(
            @web.call(@web.opt(transferred, "notes"), "some", [
              v((row : V) => {
                v(
                  same(
                    @host.lookup(row, v(0)),
                    @web.opt(
                      @host.lookup(@web.opt(data, "pages"), v(0)),
                      "path",
                    ),
                  ),
                )
              }),
            ]),
          ),
        ),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// selected Markdown is an editable focused brief and imports through the existing reviewed workflow
fn check_selected_markdown_is_an_editable_focused_brief_and() -> V {
  v(
    @web.promise(() => {
      let path : V = v("資料/old --><script>.md")
      let body : V = v(
        "<script>literal</script>\r\n& context\n  preserve spaces  ",
      )
      let a : V = boot(@web.undef())
      await_value(
        @web.call(a, "import", [
          @host.invoke(archive, [
            @host.sequence([
              @host.sequence([path, body]),
              @host.sequence([
                @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
                v("Unselected private content"),
              ]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @web.call(a, "apply", []) |> ignore
      let before : V = @host.invoke(state, [a])
      review_export(a) |> ignore
      choose_export(a, @host.sequence([path])) |> ignore
      let text : V = await_value(export_chosen(a, v("markdown")))
      @web.call(assertion, "ok", [
        @web.call(text, "includes", [
          v("Personal reader notes; not reviewed book claims."),
        ]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @web.call(text, "includes", [v("&lt;script&gt;literal&lt;/script&gt;")]),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        @host.then_value(
          v(
            !truthy(
              @web.call(text, "includes", [v("Unselected private content")]),
            ),
          ),
          () => v(!truthy(@web.call(text, "includes", [v("Source: intro.md")]))),
        ),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(@web.opt(a, "body"), "children"), "at", [
            v(-number(v(1))),
          ]),
          "download",
        ),
        v("selected-reading-notes.md"),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      let b : V = boot(@web.undef())
      await_value(
        @web.call(b, "import", [
          @web.call(text, "replace", [v("literal"), v("edited externally")]),
        ]),
      )
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(b, "store"), "size"),
        v(0),
      ])
      |> ignore
      @web.call(b, "apply", []) |> ignore
      @web.call(b, "select", [path]) |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        @web.call(
          @web.call(body, "replace", [
            @web.create("RegExp", [v("\\r\\n"), v("g")]),
            v("\n"),
          ]),
          "replace",
          [v("literal"), v("edited externally")],
        ),
      ])
      |> ignore
      @web.call(b, "edit", [v("Edited again in notebook")]) |> ignore
      @web.call(b, "save", []) |> ignore
      @web.call(assertion, "ok", [
        @web.call(await_value(@web.call(b, "export", [])), "includes", [
          v("Edited again in notebook"),
        ]),
      ])
      |> ignore
      if truthy(
          @web.opt(
            @web.opt(@web.global("process"), "env"),
            "MOONBOOK_SELECTED_EXPORT_EVIDENCE",
          ),
        ) {
        @host.invoke(write_file_sync, [
          @host.combine(
            @web.opt(
              @web.opt(@web.global("process"), "env"),
              "MOONBOOK_SELECTED_EXPORT_EVIDENCE",
            ),
            v("/selected-reading-notes.md"),
          ),
          text,
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// draft edits and other-tab edits or deletions require renewed selection before downloading
fn check_draft_edits_and_other_tab_edits_or_deletions() -> V {
  v(
    @web.promise(() => {
      for
        change in @host.entries(
          @host.sequence([
            v("draft"),
            v("other-tab edit"),
            v("other-tab deletion"),
          ]),
        ) {
        let a : V = boot(@web.undef())
        @web.call(a, "edit", [v("Reviewed old text")]) |> ignore
        @web.call(a, "save", []) |> ignore
        review_export(a) |> ignore
        choose_export(
          a,
          @host.sequence([
            @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
          ]),
        )
        |> ignore
        if truthy(v(same(change, v("draft")))) {
          @web.call(a, "edit", [v("New draft for review")]) |> ignore
        } else {
          let b : V = boot(obj([("store", @web.opt(a, "store"))]))
          @web.call(b, "edit", [
            if truthy(v(same(change, v("other-tab edit")))) {
              v("New saved text")
            } else {
              v("")
            },
          ])
          |> ignore
          @web.call(b, "save", []) |> ignore
        }
        let before : V = @host.invoke(state, [a])
        @web.call(assertion, "equal", [
          await_value(export_chosen(a, @web.undef())),
          @web.undef(),
        ])
        |> ignore
        @web.call(assertion, "match", [
          @host.invoke(export_message, [a]),
          @web.create("RegExp", [v("Notes changed since review"), v("")]),
        ])
        |> ignore
        @web.call(assertion, "ok", [
          @web.call(
            @host.sequence(
              @host.spread([
                v(
                  @web.call(@web.global("Array"), "from", [
                    @web.call(export_controls(a), "values", []),
                  ]),
                ),
              ]).cast(),
            ),
            "every",
            [v((control : V) => v(!truthy(@web.opt(control, "checked"))))],
          ),
        ])
        |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(a, "ids"), "get", [
              v("notebook-selected-archive"),
            ]),
            "disabled",
          ),
          v(true),
        ])
        |> ignore
        @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
        |> ignore
        if truthy(v(!same(change, v("other-tab deletion")))) {
          choose_export(
            a,
            @host.sequence([
              @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
            ]),
          )
          |> ignore
          @web.call(assertion, "equal", [
            @host.lookup(
              @host.lookup(
                @web.opt(
                  @web.call(@web.global("JSON"), "parse", [
                    await_value(export_chosen(a, @web.undef())),
                  ]),
                  "notes",
                ),
                v(0),
              ),
              v(1),
            ),
            if truthy(v(same(change, v("draft")))) {
              v("New draft for review")
            } else {
              v("New saved text")
            },
          ])
          |> ignore
        } else {
          @web.call(assertion, "equal", [
            @web.opt(export_controls(a), "size"),
            v(0),
          ])
          |> ignore
        }
      }
      @web.undef()
    }),
  )
}

///|
/// unrelated changes do not silently join a selection, while both formats can be downloaded after stable review
fn check_unrelated_changes_do_not_silently_join_a_selection() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Public brief")]) |> ignore
      @web.call(a, "save", []) |> ignore
      review_export(a) |> ignore
      choose_export(
        a,
        @host.sequence([
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
        ]),
      )
      |> ignore
      let b : V = boot(obj([("store", @web.opt(a, "store"))]))
      @web.call(b, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(b, "edit", [v("New private note")]) |> ignore
      @web.call(b, "save", []) |> ignore
      @web.call(assertion, "equal", [
        await_value(export_chosen(a, v("markdown"))),
        @web.undef(),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(export_message, [a]),
        @web.create("RegExp", [v("selection cleared"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [@web.opt(export_controls(a), "size"), v(2)])
      |> ignore
      choose_export(
        a,
        @host.sequence([
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
        ]),
      )
      |> ignore
      let before : V = @host.invoke(state, [a])
      let text : V = await_value(export_chosen(a, @web.undef()))
      let markdown : V = await_value(export_chosen(a, v("markdown")))
      @web.call(assertion, "equal", [
        @web.opt(
          @web.opt(@web.call(@web.global("JSON"), "parse", [text]), "notes"),
          "length",
        ),
        v(1),
      ])
      |> ignore
      @web.call(assertion, "ok", [
        v(!truthy(@web.call(markdown, "includes", [v("New private note")]))),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// all, none, cancel and reopen alter only export choices; cancelling cannot download an old selection
fn check_all_none_cancel_and_reopen_alter_only_export() -> V {
  v(
    @web.promise(() => {
      let a : V = boot(@web.undef())
      @web.call(a, "edit", [v("Draft only")]) |> ignore
      let before : V = @host.invoke(state, [a])
      review_export(a) |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-all")]),
        "click",
        [],
      )
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-archive")]),
          "disabled",
        ),
        v(false),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-none")]),
        "click",
        [],
      )
      |> ignore
      @web.call(assertion, "equal", [
        await_value(export_chosen(a, @web.undef())),
        @web.undef(),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-all")]),
        "click",
        [],
      )
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-cancel")]),
        "click",
        [],
      )
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-preview")]),
          "hidden",
        ),
        v(true),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        await_value(export_chosen(a, @web.undef())),
        @web.undef(),
      ])
      |> ignore
      review_export(a) |> ignore
      @web.call(assertion, "ok", [
        @web.call(
          @host.sequence(
            @host.spread([
              v(
                @web.call(@web.global("Array"), "from", [
                  @web.call(export_controls(a), "values", []),
                ]),
              ),
            ]).cast(),
          ),
          "every",
          [v((control : V) => v(!truthy(@web.opt(control, "checked"))))],
        ),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v("Draft only"),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// empty books and a cleared draft never export the previous saved note
fn check_empty_books_and_a_cleared_draft_never_export() -> V {
  v(
    @web.promise(() => {
      let empty : V = boot(
        obj([
          (
            "payload",
            @host.merge([obj([]), data, obj([("pages", @host.sequence([]))])]),
          ),
        ]),
      )
      review_export(empty) |> ignore
      @web.call(assertion, "match", [
        @host.invoke(export_message, [empty]),
        @web.create("RegExp", [v("No nonempty notes"), v("")]),
      ])
      |> ignore
      @web.call(assertion, "equal", [
        await_value(export_chosen(empty, @web.undef())),
        @web.undef(),
      ])
      |> ignore
      let a : V = boot(@web.undef())
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Useful retained note")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "select", [
        @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
      ])
      |> ignore
      @web.call(a, "edit", [v("Previously saved sensitive text")]) |> ignore
      @web.call(a, "save", []) |> ignore
      @web.call(a, "edit", [v("")]) |> ignore
      let before : V = @host.invoke(state, [a])
      review_export(a) |> ignore
      @web.call(assertion, "deepEqual", [
        @host.sequence(
          @host.spread([
            v(
              @web.call(@web.global("Array"), "from", [
                @web.call(export_controls(a), "keys", []),
              ]),
            ),
          ]).cast(),
        ),
        @host.sequence([
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(1)), "path"),
        ]),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-all")]),
        "click",
        [],
      )
      |> ignore
      @web.call(assertion, "ok", [
        v(
          !truthy(
            @web.call(await_value(export_chosen(a, @web.undef())), "includes", [
              v("Previously saved sensitive text"),
            ]),
          ),
        ),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.call(@web.opt(a, "ids"), "get", [v("notebook-note")]),
          "value",
        ),
        v(""),
      ])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// tab-only selected export remains recoverable and never overwrites unreadable stored bytes
fn check_tab_only_selected_export_remains_recoverable_and_never() -> V {
  v(
    @web.promise(() => {
      let key : V = v(
        "moonbook.reader-notebook.v1:https://example.test/library/aurora/",
      )
      for
        options in @host.entries(
          @host.sequence([
            obj([("failRead", v(true))]),
            obj([
              (
                "store",
                @web.create("Map", [
                  @host.sequence([@host.sequence([key, v("{unreadable")])]),
                ]),
              ),
            ]),
            obj([("failWrite", v(true))]),
          ]),
        ) {
        let a : V = boot(options)
        @web.call(a, "edit", [v("Tab-only draft to recover")]) |> ignore
        @web.call(a, "save", []) |> ignore
        let before : V = @host.invoke(state, [a])
        let writes : V = @web.opt(@web.opt(a, "writes"), "length")
        review_export(a) |> ignore
        choose_export(
          a,
          @host.sequence([
            @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
          ]),
        )
        |> ignore
        let text : V = await_value(export_chosen(a, @web.undef()))
        @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
        |> ignore
        @web.call(assertion, "equal", [
          @web.opt(@web.opt(a, "writes"), "length"),
          writes,
        ])
        |> ignore
        let b : V = boot(
          obj([
            ("href", v("https://recovery.test/book/__moonbook/notebook.html")),
          ]),
        )
        await_value(@web.call(b, "import", [text])) |> ignore
        @web.call(b, "apply", []) |> ignore
        @web.call(assertion, "equal", [
          @web.opt(
            @web.call(@web.opt(b, "ids"), "get", [v("notebook-note")]),
            "value",
          ),
          v("Tab-only draft to recover"),
        ])
        |> ignore
      }
      @web.undef()
    }),
  )
}

///|
/// selected export refuses an oversized file but a smaller chosen scope still downloads
fn check_selected_export_refuses_an_oversized_file_but_a() -> V {
  v(
    @web.promise(() => {
      let key : V = v(
        "moonbook.reader-notebook.v1:https://example.test/library/aurora/",
      )
      let store : V = @web.create("Map", [
        @host.sequence([
          @host.sequence([
            key,
            @web.call(@web.global("JSON"), "stringify", [
              obj([
                ("version", v(1)),
                (
                  "notes",
                  @host.sequence([
                    @host.sequence([
                      @web.opt(
                        @host.lookup(@web.opt(data, "pages"), v(0)),
                        "path",
                      ),
                      v("Small useful brief"),
                    ]),
                    @host.sequence([
                      @web.opt(
                        @host.lookup(@web.opt(data, "pages"), v(1)),
                        "path",
                      ),
                      @web.call(v("x"), "repeat", [
                        v(
                          number(v(number(v(5)) * number(v(1024)))) *
                          number(v(1024)),
                        ),
                      ]),
                    ]),
                  ]),
                ),
              ]),
            ]),
          ]),
        ]),
      ])
      let a : V = boot(obj([("store", store)]))
      review_export(a) |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-all")]),
        "click",
        [],
      )
      |> ignore
      let before : V = @host.invoke(state, [a])
      @web.call(assertion, "equal", [
        await_value(export_chosen(a, @web.undef())),
        @web.undef(),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @host.invoke(export_message, [a]),
        @web.create("RegExp", [v("exceeds 5 MiB"), v("")]),
      ])
      |> ignore
      @web.call(
        @web.call(@web.opt(a, "ids"), "get", [v("notebook-selected-none")]),
        "click",
        [],
      )
      |> ignore
      choose_export(
        a,
        @host.sequence([
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
        ]),
      )
      |> ignore
      @web.call(assertion, "deepEqual", [
        @web.opt(
          @web.call(@web.global("JSON"), "parse", [
            await_value(export_chosen(a, @web.undef())),
          ]),
          "notes",
        ),
        @host.sequence([
          @host.sequence([
            @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path"),
            v("Small useful brief"),
          ]),
        ]),
      ])
      |> ignore
      @web.call(assertion, "deepEqual", [@host.invoke(state, [a]), before])
      |> ignore
      @web.undef()
    }),
  )
}

///|
/// selected export controls and shared Markdown serializer are connected to the production renderer
fn check_selected_export_controls_and_shared_markdown_serializer_are() -> V {
  if truthy(v(!truthy(from_source))) {
    return @web.undef()
  }
  let source : V = @host.invoke(read_file_sync, [
    @web.create("URL", [
      v("../html/renderer_notebook.mbt"),
      @web.opt(file_meta, "url"),
    ]),
    v("utf8"),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.call(source, "split", [v("notebook_bundle")]), "length"),
    v(2),
  ])
  |> ignore
  for
    id in @host.entries(
      @host.sequence([
        v("review"),
        v("preview"),
        v("items"),
        v("count"),
        v("message"),
        v("all"),
        v("none"),
        v("markdown"),
        v("archive"),
        v("cancel"),
      ]),
    ) {
    @web.call(assertion, "ok", [
      @web.call(source, "includes", [
        @host.combine(@host.combine(v("id=\"notebook-selected-"), id), v("\"")),
      ]),
      id,
    ])
    |> ignore
  }
  let exported : V = @host.invoke(read_file_sync, [
    @web.create("URL", [
      v("../ui/rabbita-book/browser/notebook/selected_export.mbt"),
      @web.opt(file_meta, "url"),
    ]),
    v("utf8"),
  ])
  @web.call(assertion, "ok", [
    @web.call(exported, "includes", [v("markdown_notes_text(chosen)")]),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    @host.then_value(
      v(!truthy(@web.call(exported, "includes", [v("localStorage")]))),
      () => v(!truthy(@web.call(exported, "includes", [v("innerHTML")]))),
    ),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "emitted metadata follows SUMMARY and note text survives reload and chapter navigation",
    ),
    v(check_emitted_metadata_follows_summary_and_note_text_survives),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("same title at another book URL has its own notebook"),
    v(check_same_title_at_another_book_url_has_its),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "export includes unsaved text in SUMMARY order and emits inert multiline notes",
    ),
    v(check_export_includes_unsaved_text_in_summary_order_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "blocked storage and quota failures retain notes for export and warn on departure",
    ),
    v(check_blocked_storage_and_quota_failures_retain_notes_for),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "malformed or newer stored notebook is preserved while a tab-only notebook remains usable",
    ),
    v(check_malformed_or_newer_stored_notebook_is_preserved_while),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "rebuild retains notes for renamed or removed chapters and exports them explicitly",
    ),
    v(check_rebuild_retains_notes_for_renamed_or_removed_chapters),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("saving one chapter merges changes and deletions from another tab"),
    v(check_saving_one_chapter_merges_changes_and_deletions_from),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("empty books disable editor and export a valid empty brief"),
    v(check_empty_books_disable_editor_and_export_a_valid),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "archive round trip moves exact Unicode multiline drafts to another book URL and can be edited again",
    ),
    v(check_archive_round_trip_moves_exact_unicode_multiline_drafts),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "conflicts display inert text and default to preserving current drafts; choices replace only selected notes",
    ),
    v(check_conflicts_display_inert_text_and_default_to_preserving),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "cancel is non-mutating and importing does not remove unrelated local notes",
    ),
    v(check_cancel_is_non_mutating_and_importing_does_not),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "edited draft or another tab change refreshes preview before any import write",
    ),
    v(check_edited_draft_or_another_tab_change_refreshes_preview),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "malformed, duplicate, oversized and unsupported archives preserve notes and drafts",
    ),
    v(
      check_malformed_duplicate_oversized_and_unsupported_archives_preserve_notes,
    ),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("interrupted file reads cannot restore cancelled or superseded previews"),
    v(check_interrupted_file_reads_cannot_restore_cancelled_or_superseded),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "storage failure imports stay exportable and corrupted stored records are not overwritten",
    ),
    v(check_storage_failure_imports_stay_exportable_and_corrupted_stored),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "empty and removed-chapter-only books can restore and edit notes without invented source links",
    ),
    v(check_empty_and_removed_chapter_only_books_can_restore),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "discovery searches full notes, titles and exact paths with all-term Unicode matching",
    ),
    v(check_discovery_searches_full_notes_titles_and_exact_paths),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "query and filters neither save nor discard a draft; opening another match keeps it",
    ),
    v(check_query_and_filters_neither_save_nor_discard_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "deleting draft removes stale text from matches without deleting saved data",
    ),
    v(check_deleting_draft_removes_stale_text_from_matches_without),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "imported removed notes are discoverable, inert, editable and retain path identity",
    ),
    v(check_imported_removed_notes_are_discoverable_inert_editable_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "other-tab saves update matches without replacing the editor draft, stale removed results are safe",
    ),
    v(check_other_tab_saves_update_matches_without_replacing_the),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("tab-only discovery preserves unreadable records and navigation drafts"),
    v(check_tab_only_discovery_preserves_unreadable_records_and_navigation),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "empty notebook discovery has an actionable empty state and filter changes keep editor selection",
    ),
    v(check_empty_notebook_discovery_has_an_actionable_empty_state),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "opening a refreshed current-note match loads another tab save when there is no draft",
    ),
    v(check_opening_a_refreshed_current_note_match_loads_another),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("quota failure while opening a match retains both notes in this tab"),
    v(check_quota_failure_while_opening_a_match_retains_both),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("production renderer composes discovery and exposes labelled controls"),
    v(
      check_production_renderer_composes_discovery_and_exposes_labelled_controls,
    ),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "reading progress explicitly marks and unmarks chapters, independently of notes",
    ),
    v(
      check_reading_progress_explicitly_marks_and_unmarks_chapters_independently,
    ),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "next unread follows SUMMARY, wraps, preserves drafts and supports completion and rereading",
    ),
    v(check_next_unread_follows_summary_wraps_preserves_drafts_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "reload resumes exact path; manual resume preserves another chapter draft",
    ),
    v(check_reload_resumes_exact_path_manual_resume_preserves_another),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("same-chapter next and resume retain unsaved editor text"),
    v(check_same_chapter_next_and_resume_retain_unsaved_editor),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "progress remains URL-scoped, title changes retain identity, removed chapters do not affect counts",
    ),
    v(check_progress_remains_url_scoped_title_changes_retain_identity),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "other-tab changes merge and refresh without switching selected chapter or overwriting drafts",
    ),
    v(check_other_tab_changes_merge_and_refresh_without_switching),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "progress storage denial and quota errors keep tab state and warn before leaving",
    ),
    v(check_progress_storage_denial_and_quota_errors_keep_tab),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "unknown or malformed progress is retained while notes and tab-only reading remain useful",
    ),
    v(check_unknown_or_malformed_progress_is_retained_while_notes),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "empty books and removed-note selection cannot mark or invent reading destinations",
    ),
    v(check_empty_books_and_removed_note_selection_cannot_mark),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "notebook archive remains notes-only and does not import another readers progress",
    ),
    v(check_notebook_archive_remains_notes_only_and_does_not),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "progress controls are composed into the real generated notebook with inert status text",
    ),
    v(check_progress_controls_are_composed_into_the_real_generated),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "external Markdown edit previews exact paths, selects a conflict, reloads and reexports",
    ),
    v(check_external_markdown_edit_previews_exact_paths_selects_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "Markdown preserves LF note text and exact Unicode path identities with inert metadata",
    ),
    v(check_markdown_preserves_lf_note_text_and_exact_unicode),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "external file section omission keeps local notes; removed paths stay explicitly unbound",
    ),
    v(check_external_file_section_omission_keeps_local_notes_removed),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "a concurrent edit refreshes Markdown conflict review without changing reading progress",
    ),
    v(check_a_concurrent_edit_refreshes_markdown_conflict_review_without),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "damaged edited Markdown reports a repair location with no partial note import",
    ),
    v(check_damaged_edited_markdown_reports_a_repair_location_with),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "text-editor CRLF and blank-quote normalization import locally and remain exportable after storage failure",
    ),
    v(check_text_editor_crlf_and_blank_quote_normalization_import),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "progress export moves read marks and optional resume position between ordinary sessions and reloads",
    ),
    v(check_progress_export_moves_read_marks_and_optional_resume),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "progress merge preserves existing marks, position and saved notes; repeat import is idempotent",
    ),
    v(check_progress_merge_preserves_existing_marks_position_and_saved),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "progress preview and cancel preserve draft and exact stored bytes, including interrupted file reads",
    ),
    v(check_progress_preview_and_cancel_preserve_draft_and_exact),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("newer progress file selection wins over an earlier slow file"),
    v(check_newer_progress_file_selection_wins_over_an_earlier),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "removed and Unicode paths remain exact annotations with no guessed links or resume target",
    ),
    v(check_removed_and_unicode_paths_remain_exact_annotations_with),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "changed reading progress refreshes import review and resets optional position choice before applying",
    ),
    v(check_changed_reading_progress_refreshes_import_review_and_resets),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("malformed progress imports never partially modify notes or read marks"),
    v(check_malformed_progress_imports_never_partially_modify_notes_or),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "unreadable progress and denied storage keep imported marks usable and exportable without overwriting originals",
    ),
    v(check_unreadable_progress_and_denied_storage_keep_imported_marks),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "progress export merges latest other-tab state, and over-limit merge leaves stored bytes intact",
    ),
    v(check_progress_export_merges_latest_other_tab_state_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "empty current book can preserve removed read marks without inventing chapters or position",
    ),
    v(check_empty_current_book_can_preserve_removed_read_marks),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "portable progress controls are wired into production renderer composition",
    ),
    v(check_portable_progress_controls_are_wired_into_production_renderer),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "renamed-chapter recovery previews, cancels, copies, reopens and exports without deleting the old note",
    ),
    v(check_renamed_chapter_recovery_previews_cancels_copies_reopens_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "existing destination offers exact append or replacement after explicit review",
    ),
    v(check_existing_destination_offers_exact_append_or_replacement_after),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "recovering to another chapter keeps the current draft unsaved and reading state byte-for-byte unchanged",
    ),
    v(check_recovering_to_another_chapter_keeps_the_current_draft),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "a destination draft is reviewed and saved with append while a source draft remains unsaved",
    ),
    v(check_a_destination_draft_is_reviewed_and_saved_with),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "changed notes require a fresh recovery choice and preserve another tab edits",
    ),
    v(check_changed_notes_require_a_fresh_recovery_choice_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "changing the destination cancels the old recovery and a deleted source cannot be recovered from a stale preview",
    ),
    v(check_changing_the_destination_cancels_the_old_recovery_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "exact Unicode paths and literal note text survive a manually chosen same-title destination",
    ),
    v(check_exact_unicode_paths_and_literal_note_text_survive),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "storage-denied recovery remains exportable with its original note and departure warning",
    ),
    v(check_storage_denied_recovery_remains_exportable_with_its_original),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "recovery needs both an available removed note and an explicitly chosen current chapter",
    ),
    v(check_recovery_needs_both_an_available_removed_note_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "recovery controls and exact production script are composed into the ordinary notebook renderer",
    ),
    v(check_recovery_controls_and_exact_production_script_are_composed),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selective restore previews all incoming notes and reopens only the chosen chapter at a moved book copy",
    ),
    v(check_selective_restore_previews_all_incoming_notes_and_reopens),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "clear and select all control incoming inclusion without writing; no selection and empty imports cannot save drafts",
    ),
    v(check_clear_and_select_all_control_incoming_inclusion_without),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "unchecked conflicts ignore a replacement choice and selected conflicts require explicit replacement",
    ),
    v(check_unchecked_conflicts_ignore_a_replacement_choice_and_selected),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "kept-current and identical incoming notes leave an active draft unsaved until the reader saves",
    ),
    v(check_kept_current_and_identical_incoming_notes_leave_an),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selectively importing another note does not persist a draft deletion or change chapter selection",
    ),
    v(check_selectively_importing_another_note_does_not_persist_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "edited Markdown selectively restores only the chosen sections and can be edited and exported again",
    ),
    v(check_edited_markdown_selectively_restores_only_the_chosen_sections),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "changed notes clear every incoming selection before a renewed selective restore",
    ),
    v(check_changed_notes_clear_every_incoming_selection_before_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "cancel and a newly chosen file discard old inclusion choices without importing either file",
    ),
    v(check_cancel_and_a_newly_chosen_file_discard_old),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selected removed-path notes remain editable and exportable with unavailable storage",
    ),
    v(check_selected_removed_path_notes_remain_editable_and_exportable),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selective import controls are composed into the real notebook and checkbox labels name exact paths",
    ),
    v(check_selective_import_controls_are_composed_into_the_real),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selected export reviews full notes and downloads only checked exact paths without saving a draft",
    ),
    v(check_selected_export_reviews_full_notes_and_downloads_only),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selected archive transfers chosen current and removed notes to another notebook and supports continued editing",
    ),
    v(check_selected_archive_transfers_chosen_current_and_removed_notes),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selected Markdown is an editable focused brief and imports through the existing reviewed workflow",
    ),
    v(check_selected_markdown_is_an_editable_focused_brief_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "draft edits and other-tab edits or deletions require renewed selection before downloading",
    ),
    v(check_draft_edits_and_other_tab_edits_or_deletions),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "unrelated changes do not silently join a selection, while both formats can be downloaded after stable review",
    ),
    v(check_unrelated_changes_do_not_silently_join_a_selection),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "all, none, cancel and reopen alter only export choices; cancelling cannot download an old selection",
    ),
    v(check_all_none_cancel_and_reopen_alter_only_export),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("empty books and a cleared draft never export the previous saved note"),
    v(check_empty_books_and_a_cleared_draft_never_export),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "tab-only selected export remains recoverable and never overwrites unreadable stored bytes",
    ),
    v(check_tab_only_selected_export_remains_recoverable_and_never),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selected export refuses an oversized file but a smaller chosen scope still downloads",
    ),
    v(check_selected_export_refuses_an_oversized_file_but_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "selected export controls and shared Markdown serializer are connected to the production renderer",
    ),
    v(check_selected_export_controls_and_shared_markdown_serializer_are),
  ])
  |> ignore
}
