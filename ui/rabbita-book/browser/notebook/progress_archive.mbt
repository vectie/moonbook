///|
let progress_export : V = @web.element("notebook-progress-export")

///|
let progress_file : V = @web.element("notebook-progress-file")

///|
let progress_preview : V = @web.element("notebook-progress-preview")

///|
let progress_summary : V = @web.element("notebook-progress-summary")

///|
let progress_items : V = @web.element("notebook-progress-items")

///|
let progress_position : V = @web.element("notebook-progress-position")

///|
let progress_apply : V = @web.element("notebook-progress-apply")

///|
let progress_cancel : V = @web.element("notebook-progress-cancel")

///|
let progress_message : V = @web.element("notebook-progress-message")

///|
let progress_limit : V = v(5 * 1024 * 1024)

///|
fn progress_archive(value : V) -> V {
  if truthy(
      @host.fallback(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(
                  @host.fallback(
                    @host.fallback(v(!truthy(value)), () => {
                      v(
                        !same(
                          @web.opt(value, "format"),
                          v("moonbook.reader-progress-archive"),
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
                  v(
                    number(@web.opt(@web.opt(value, "title"), "length")) >
                    4096.0,
                  )
                },
              ),
              () => {
                v(
                  !truthy(
                    @web.call(@web.global("Array"), "isArray", [
                      @web.opt(value, "read"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              v(number(@web.opt(@web.opt(value, "read"), "length")) > 10000.0)
            },
          ),
          () => {
            v(!same(v(@host.type_name(@web.opt(value, "last"))), v("string")))
          },
        ),
        () => v(number(@web.opt(@web.opt(value, "last"), "length")) > 4096.0),
      ),
    ) {
    abort("Invalid reading-progress archive")
  }
  let paths : V = @web.create("Set", [])
  for path in @host.entries(@web.opt(value, "read")) {
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(v(!same(v(@host.type_name(path)), v("string"))), () => {
              v(!truthy(path))
            }),
            () => v(number(@web.opt(path, "length")) > 4096.0),
          ),
          () => @web.call(paths, "has", [path]),
        ),
      ) {
      abort("Invalid or duplicate chapter path")
    }
    @web.invoke(paths, "add", [path])
  }
  return obj([
    ("title", @web.opt(value, "title")),
    ("read", paths),
    ("last", @web.opt(value, "last")),
  ])
}

///|
fn sync_progress() -> V {
  if truthy(progress_persistent.val) {
    ignore(
      @web.checked(() => {
        reading.val = read_progress()
        @web.undef()
      }) catch {
        _ => {
          progress_persistent.val = v(false)
          @web.undef()
        }
      },
    )
  }
  refresh_reading_progress() |> ignore
  @web.undef()
}

///|
fn progress_fingerprint() -> V {
  return @web.call(@web.global("JSON"), "stringify", [
    obj([
      (
        "read",
        @web.call(
          @host.sequence(
            @host.spread([
              v(
                @web.call(@web.global("Array"), "from", [
                  @web.opt(reading.val, "read"),
                ]),
              ),
            ]).cast(),
          ),
          "sort",
          [],
        ),
      ),
      ("last", @web.opt(reading.val, "last")),
      ("persistent", progress_persistent.val),
    ]),
  ])
}

///|
fn clear_progress_preview() -> V {
  pending_progress.val = @values.absent
  progress_preview.set_with_string("hidden", v(true))
  @web.invoke(progress_items, "replaceChildren", [])
  progress_position.set_with_string("checked", v(false))
  @web.undef()
}

///|
fn show_progress_preview() -> V {
  let imported : V = @web.opt(pending_progress.val, "value")
  let mut added : V = v(0)
  let mut existing : V = v(0)
  let mut removed : V = v(0)
  @web.invoke(progress_items, "replaceChildren", [])
  for path in @host.entries(@web.opt(imported, "read")) {
    let page : V = @web.call(@web.opt(data, "pages"), "find", [
      v((page : V) => v(same(@web.opt(page, "path"), path))),
    ])
    let already : V = @web.call(@web.opt(reading.val, "read"), "has", [path])
    if truthy(already) {
      existing = @host.combine(existing, v(1))
    } else {
      added = @host.combine(added, v(1))
    }
    if !truthy(page) {
      removed = @host.combine(removed, v(1))
    }
    let item : V = @web.call(@web.global("document"), "createElement", [v("li")])
    item.set_with_string(
      "textContent",
      @host.combine(
        @host.combine(
          @host.combine(
            if truthy(page) {
              @web.opt(page, "title")
            } else {
              v("Removed or unknown chapter")
            },
            v(" — "),
          ),
          path,
        ),
        if truthy(already) {
          v(" (already marked read)")
        } else {
          v(" (add read mark)")
        },
      ),
    )
    @web.invoke(progress_items, "append", [item])
  }
  let position : V = @web.call(@web.opt(data, "pages"), "find", [
    v((page : V) => v(same(@web.opt(page, "path"), @web.opt(imported, "last")))),
  ])
  progress_summary.set_with_string(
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
                        v("From book: "),
                        @web.opt(imported, "title"),
                      ),
                      v(". "),
                    ),
                    added,
                  ),
                  v(" new read marks, "),
                ),
                existing,
              ),
              v(" already marked, "),
            ),
            removed,
          ),
          v(" removed or unknown paths. "),
        ),
        v(
          "Exact paths only; verify this is the same book. Existing read marks are kept. ",
        ),
      ),
      if truthy(position) {
        @host.combine(
          @host.combine(
            @host.combine(
              @host.combine(
                v("Imported position: "),
                @web.opt(position, "title"),
              ),
              v(" — "),
            ),
            @web.opt(position, "path"),
          ),
          v("."),
        )
      } else if truthy(@web.opt(imported, "last")) {
        @host.combine(
          @host.combine(
            v("Imported position is not in this book: "),
            @web.opt(imported, "last"),
          ),
          v(". It will not replace your position."),
        )
      } else {
        v("No imported reading position.")
      },
    ),
  )
  progress_position.set_with_string("checked", v(false))
  progress_position.set_with_string("disabled", v(!truthy(position)))
  pending_progress.val.set_with_string("fingerprint", progress_fingerprint())
  progress_preview.set_with_string("hidden", v(false))
  @web.undef()
}
