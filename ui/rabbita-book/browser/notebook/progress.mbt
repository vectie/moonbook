///|
let progress_key : V = @host.combine(v("moonbook.reader-progress.v1:"), scope)

///|
let progress_status : V = @web.element("notebook-progress-status")

///|
let read_toggle : V = @web.element("notebook-read-toggle")

///|
let next_unread : V = @web.element("notebook-next-unread")

///|
let resume_button : V = @web.element("notebook-resume")

///|
let current_paths : V = @web.create("Set", [
  @web.call(@web.opt(data, "pages"), "map", [
    v((page : V) => @web.opt(page, "path")),
  ]),
])

///|
fn read_progress() -> V {
  let raw : V = @web.call(@web.global("localStorage"), "getItem", [progress_key])
  if same(raw, @values.absent) {
    return obj([("read", @web.create("Set", [])), ("last", v(""))])
  }
  let value : V = @web.call(@web.global("JSON"), "parse", [raw])
  if truthy(
      @host.fallback(
        @host.fallback(
          @host.fallback(
            @host.fallback(
              @host.fallback(v(!truthy(value)), () => {
                v(!same(@web.opt(value, "version"), v(1)))
              }),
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
    abort("Invalid reading progress")
  }
  let read : V = @web.create("Set", [])
  for path in @host.entries(@web.opt(value, "read")) {
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(v(!same(v(@host.type_name(path)), v("string"))), () => {
              v(!truthy(path))
            }),
            () => v(number(@web.opt(path, "length")) > 4096.0),
          ),
          () => @web.call(v(read), "has", [path]),
        ),
      ) {
      abort("Invalid chapter path")
    }
    @web.invoke(v(read), "add", [path])
  }
  return obj([("read", v(read)), ("last", @web.opt(value, "last"))])
}

///|
fn reading_needs_warning() -> V {
  return @host.then_value(v(!truthy(progress_persistent.val)), () => {
    progress_changed.val
  })
}

///|
fn refresh_reading_progress() -> V {
  let count : V = @web.opt(
    @web.call(@web.opt(data, "pages"), "filter", [
      v((page : V) => {
        @web.call(@web.opt(reading.val, "read"), "has", [@web.opt(page, "path")])
      }),
    ]),
    "length",
  )
  let current : V = @web.call(current_paths, "has", [selected.val])
  read_toggle.set_with_string("disabled", v(!truthy(current)))
  read_toggle.set_with_string(
    "textContent",
    if truthy(
        @host.then_value(
          @web.call(@web.opt(reading.val, "read"), "has", [selected.val]),
          () => current,
        ),
      ) {
      v("Mark selected chapter unread")
    } else {
      v("Mark selected chapter read")
    },
  )
  next_unread.set_with_string(
    "disabled",
    v(same(count, @web.opt(@web.opt(data, "pages"), "length"))),
  )
  resume_button.set_with_string(
    "disabled",
    v(!truthy(@web.call(current_paths, "has", [@web.opt(reading.val, "last")]))),
  )
  let last : V = @web.call(@web.opt(data, "pages"), "find", [
    v((page : V) => {
      v(same(@web.opt(page, "path"), @web.opt(reading.val, "last")))
    }),
  ])
  progress_status.set_with_string(
    "textContent",
    @host.combine(
      @host.combine(
        @host.combine(
          @host.combine(
            @host.combine(
              @host.combine(count, v(" of ")),
              @web.opt(@web.opt(data, "pages"), "length"),
            ),
            v(" chapters marked read. "),
          ),
          if truthy(
              @host.then_value(
                v(same(count, @web.opt(@web.opt(data, "pages"), "length"))),
                () => count,
              ),
            ) {
            v("All chapters marked read. ")
          } else {
            v("")
          },
        ),
        if truthy(last) {
          @host.combine(
            @host.combine(v("Reading position: "), @web.opt(last, "title")),
            v(". "),
          )
        } else {
          v("Open a chapter to save your reading position. ")
        },
      ),
      if truthy(progress_persistent.val) {
        v(
          "Saved in this browser only; export reading progress to move it. Notebook archives contain notes only.",
        )
      } else {
        v(
          "Progress stays in this tab only. Browser storage is unavailable or unreadable; existing stored data is untouched.",
        )
      },
    ),
  )
  @web.undef()
}

///|
fn update_progress(path : V, read_value : V) -> V {
  if !truthy(@web.call(current_paths, "has", [path])) {
    return @web.undef()
  }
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
  if same(read_value, v(true)) {
    @web.invoke(@web.opt(reading.val, "read"), "add", [path])
  }
  if same(read_value, v(false)) {
    @web.invoke(@web.opt(reading.val, "read"), "delete", [path])
  }
  reading.val.set_with_string("last", path)
  progress_changed.val = v(true)
  if truthy(progress_persistent.val) {
    ignore(
      @web.checked(() => {
        if truthy(
            @host.fallback(
              v(
                number(@web.opt(@web.opt(reading.val, "read"), "size")) >
                10000.0,
              ),
              () => v(number(@web.opt(path, "length")) > 4096.0),
            ),
          ) {
          abort("Progress limit exceeded")
        }
        @web.invoke(@web.global("localStorage"), "setItem", [
          progress_key,
          @web.call(@web.global("JSON"), "stringify", [
            obj([
              ("version", v(1)),
              (
                "read",
                @host.sequence(
                  @host.spread([
                    v(
                      @web.call(@web.global("Array"), "from", [
                        @web.opt(reading.val, "read"),
                      ]),
                    ),
                  ]).cast(),
                ),
              ),
              ("last", @web.opt(reading.val, "last")),
            ]),
          ]),
        ])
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
fn choose_reading_chapter(path : V) -> V {
  if !truthy(@web.call(current_paths, "has", [path])) {
    return @web.undef()
  }
  if truthy(@host.then_value(dirty.val, () => v(!same(selected.val, path)))) {
    keep() |> ignore
  }
  if !same(selected.val, path) {
    selected.val = path
    refresh_chapters() |> ignore
    show() |> ignore
  }
  update_progress(path, @web.undef()) |> ignore
  @web.undef()
}
