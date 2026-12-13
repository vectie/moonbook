///|
fn main {
  notes.val = @web.create("Map", [])
  persistent.val = v(true)
  dirty.val = v(false)
  ignore(
    @web.checked(() => {
      notes.val = read()
      @web.undef()
    }) catch {
      _ => {
        persistent.val = v(false)
        status.set_with_string(
          "textContent",
          v(
            "Browser storage is unavailable or unreadable. Notes stay in this tab; export before leaving. Existing stored data is untouched.",
          ),
        )
        @web.undef()
      }
    },
  )
  refresh_chapters() |> ignore
  selected.val = if truthy(@web.opt(@web.opt(data, "pages"), "length")) {
    @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path")
  } else {
    @host.fallback(
      @web.opt(@web.call(@web.call(notes.val, "keys", []), "next", []), "value"),
      () => v(""),
    )
  }
  @web.call(editor, "addEventListener", [
    v("input"),
    v(() => {
      dirty.val = v(true)
      status.set_with_string(
        "textContent",
        v(
          "Unsaved note. Save, switch chapter, or export to keep it in this tab.",
        ),
      )
      refresh_discovery() |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.invoke(save, "addEventListener", [v("click"), v(keep)])
  @web.call(chapters, "addEventListener", [
    v("change"),
    v(() => {
      let next : V = @web.opt(chapters, "value")
      if truthy(dirty.val) {
        keep() |> ignore
      }
      selected.val = next
      show() |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(@web.global("window"), "addEventListener", [
    v("beforeunload"),
    v((event : V) => {
      if truthy(
          @host.fallback(
            @host.fallback(dirty.val, () => {
              @host.then_value(v(!truthy(persistent.val)), () => {
                @web.opt(notes.val, "size")
              })
            }),
            () => reading_needs_warning(),
          ),
        ) {
        @web.invoke(event, "preventDefault", [])
        event.set_with_string("returnValue", v(""))
      }
      @web.undef()
    }),
  ])
  |> ignore
  @web.invoke(download, "addEventListener", [
    v("click"),
    v(export_markdown_notes),
  ])
  pending.val = @values.absent
  load_sequence.val = v(0)
  for
    element_7203 in @host.entries(
      @host.sequence([
        @host.sequence([select_all_imports, v(true)]),
        @host.sequence([select_no_imports, v(false)]),
      ]),
    ) {
    let group_7203 : V = element_7203
    let button : V = @web.opt(group_7203, "0")
    let checked : V = @web.opt(group_7203, "1")
    @web.call(button, "addEventListener", [
      v("click"),
      v(() => {
        if !truthy(pending.val) {
          return @web.undef()
        }
        for
          control in @host.entries(
            @web.call(@web.opt(pending.val, "included"), "values", []),
          ) {
          control.set_with_string("checked", checked)
        }
        refresh_import_selection() |> ignore
        @web.undef()
      }),
    ])
    |> ignore
  }
  @web.call(archive_export, "addEventListener", [
    v("click"),
    v(() => {
      let text : V = @host.combine(
        @web.call(@web.global("JSON"), "stringify", [
          obj([
            ("format", v("moonbook.reader-notebook-archive")),
            ("version", v(1)),
            ("title", @web.opt(data, "title")),
            (
              "notes",
              @host.sequence(
                @host.spread([
                  v(
                    @web.call(@web.global("Array"), "from", [
                      snapshot_notes(@web.undef()),
                    ]),
                  ),
                ]).cast(),
              ),
            ),
          ]),
          @values.absent,
          v(2),
        ]),
        v("\n"),
      )
      ignore(
        @web.checked(() => {
          decode_archive(text) |> ignore
          download_file(
            text,
            v("application/json;charset=utf-8"),
            v("reading-notebook.json"),
          )
          |> ignore
          status.set_with_string(
            "textContent",
            v(
              "Notebook archive exported, including unsaved text. Import it in another book copy or browser.",
            ),
          )
          @web.undef()
        }) catch {
          problem => {
            let error = problem_info(problem)
            status.set_with_string(
              "textContent",
              @host.combine(
                @host.combine(
                  v("Cannot export archive: "),
                  @web.opt(error, "message"),
                ),
                v(" Markdown export is still available."),
              ),
            )
            @web.undef()
          }
        },
      )
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(archive_file, "addEventListener", [
    v("change"),
    v(() => {
      v(
        @web.promise(() => {
          let sequence : V = {
            load_sequence.val = @host.combine(load_sequence.val, v(1))
            load_sequence.val
          }
          clear_preview() |> ignore
          let file : V = @host.then_value(@web.opt(archive_file, "files"), () => {
            @host.lookup(@web.opt(archive_file, "files"), v(0))
          })
          if !truthy(file) {
            return @web.undef()
          }
          status.set_with_string("textContent", v("Reading notebook file…"))
          preview.set_with_string("hidden", v(false))
          summary.set_with_string(
            "textContent",
            v("Reading notes. You can cancel while it loads."),
          )
          defer (if same(sequence, load_sequence.val) {
            archive_file.set_with_string("value", v(""))
          })
          try {
            if number(@web.opt(file, "size")) > number(max_bytes) {
              fail(string(v("Archive exceeds 5 MiB.")))
            }
            let text : V = @web.wait(() => @web.call(file, "text", []))
            if !same(sequence, load_sequence.val) {
              return @web.undef()
            }
            let archive : V = @web.checked(() => decode_notebook_import(text))
            prepare(
              archive,
              snapshot_notes(@web.undef()),
              @web.undef(),
              @web.undef(),
            )
            |> ignore
          } catch {
            failure => {
              let error : V = @web.create("Error", [
                v(@web.error_message(failure)),
              ])
              if same(sequence, load_sequence.val) {
                clear_preview() |> ignore
                status.set_with_string(
                  "textContent",
                  @host.combine(
                    @host.combine(
                      v("Cannot import notes: "),
                      @web.opt(error, "message"),
                    ),
                    v(" Existing notes are unchanged."),
                  ),
                )
              }
            }
          }
          @web.undef()
        }),
      )
    }),
  ])
  |> ignore
  @web.call(cancel, "addEventListener", [
    v("click"),
    v(() => {
      load_sequence.val = @host.combine(load_sequence.val, v(1))
      clear_preview() |> ignore
      archive_file.set_with_string("value", v(""))
      status.set_with_string(
        "textContent",
        v("Import cancelled. Existing notes and unsaved text are unchanged."),
      )
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(apply, "addEventListener", [
    v("click"),
    v(() => {
      if !truthy(pending.val) {
        return @web.undef()
      }
      if !truthy(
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
            "some",
            [v((control : V) => @web.opt(control, "checked"))],
          ),
        ) {
        status.set_with_string(
          "textContent",
          v(
            "No notes selected. Choose the incoming notes to import, or cancel.",
          ),
        )
        return @web.undef()
      }
      let saved : V = snapshot_notes(v(false))
      let current : V = @web.create("Map", [saved])
      if truthy(@host.then_value(dirty.val, () => selected.val)) {
        if truthy(@web.opt(@web.opt(editor, "value"), "length")) {
          @web.invoke(current, "set", [selected.val, @web.opt(editor, "value")])
        } else {
          @web.invoke(current, "delete", [selected.val])
        }
      }
      if !truthy(same_notes(current, @web.opt(pending.val, "current"))) {
        prepare(
          @web.opt(pending.val, "archive"),
          current,
          v(
            "Notes changed since the preview. Selections cleared; choose notes again after reviewing. ",
          ),
          v(false),
        )
        |> ignore
        return @web.undef()
      }
      let merged : V = @web.create("Map", [saved])
      let imported_paths : V = @web.create("Set", [])
      for
        element_13262 in @host.entries(
          @web.opt(@web.opt(pending.val, "archive"), "notes"),
        ) {
        let group_13262 : V = element_13262
        let path : V = @web.opt(group_13262, "0")
        let text : V = @web.opt(group_13262, "1")
        if truthy(
            @host.then_value(
              @web.opt(
                @web.call(@web.opt(pending.val, "included"), "get", [path]),
                "checked",
              ),
              () => {
                @host.fallback(v(!truthy(@web.call(current, "has", [path]))), () => {
                  v(
                    same(
                      @web.opt(
                        @web.call(@web.opt(pending.val, "choices"), "get", [
                          path,
                        ]),
                        "value",
                      ),
                      v("import"),
                    ),
                  )
                })
              },
            ),
          ) {
          @web.invoke(merged, "set", [path, text])
          @web.invoke(imported_paths, "add", [path])
        }
      }
      notes.val = merged
      if truthy(
          @host.then_value(@web.opt(imported_paths, "size"), () => {
            persistent.val
          }),
        ) {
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
      if !truthy(selected.val) {
        selected.val = if truthy(@web.opt(@web.opt(data, "pages"), "length")) {
          @web.opt(@host.lookup(@web.opt(data, "pages"), v(0)), "path")
        } else {
          @host.fallback(
            @web.opt(
              @web.call(@web.call(notes.val, "keys", []), "next", []),
              "value",
            ),
            () => v(""),
          )
        }
      }
      refresh_chapters() |> ignore
      chapters.set_with_string("value", selected.val)
      if truthy(
          @host.fallback(v(!truthy(dirty.val)), () => {
            @web.call(imported_paths, "has", [selected.val])
          }),
        ) {
        show() |> ignore
      } else {
        refresh_discovery() |> ignore
      }
      clear_preview() |> ignore
      status.set_with_string(
        "textContent",
        if !truthy(@web.opt(imported_paths, "size")) {
          v("No incoming changes selected. Notes and drafts are unchanged.")
        } else if truthy(persistent.val) {
          @host.combine(
            @web.opt(imported_paths, "size"),
            v(
              " selected notes imported and saved in this browser. Unselected notes and kept-current drafts are unchanged.",
            ),
          )
        } else {
          @host.combine(
            @web.opt(imported_paths, "size"),
            v(
              " selected notes imported in this tab only. Browser storage is unavailable; export an archive before leaving.",
            ),
          )
        },
      )
      @web.undef()
    }),
  ])
  |> ignore
  @web.invoke(query, "addEventListener", [v("input"), v(refresh_discovery)])
  @web.invoke(filter, "addEventListener", [v("change"), v(refresh_discovery)])
  @web.call(@web.element("notebook-query-clear"), "addEventListener", [
    v("click"),
    v(() => {
      query.set_with_string("value", v(""))
      filter.set_with_string("value", v("all"))
      refresh_discovery() |> ignore
      @web.invoke(query, "focus", [])
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(@web.global("window"), "addEventListener", [
    v("storage"),
    v((event : V) => {
      if truthy(
          @host.fallback(v(same(@web.opt(event, "key"), key)), () => {
            v(same(@web.opt(event, "key"), @values.absent))
          }),
        ) {
        refresh_discovery() |> ignore
      }
      @web.undef()
    }),
  ])
  |> ignore
  reading.val = obj([("read", @web.create("Set", [])), ("last", v(""))])
  progress_persistent.val = v(true)
  progress_changed.val = v(false)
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
  if truthy(@web.call(current_paths, "has", [@web.opt(reading.val, "last")])) {
    selected.val = @web.opt(reading.val, "last")
  }
  @web.call(read_toggle, "addEventListener", [
    v("click"),
    v(() => {
      update_progress(
        selected.val,
        v(
          !truthy(
            @web.call(@web.opt(reading.val, "read"), "has", [selected.val]),
          ),
        ),
      )
      |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(next_unread, "addEventListener", [
    v("click"),
    v(() => {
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
      let start : V = @web.call(@web.opt(data, "pages"), "findIndex", [
        v((page : V) => v(same(@web.opt(page, "path"), selected.val))),
      ])
      for step = v(1)
          number(step) <= number(@web.opt(@web.opt(data, "pages"), "length"))
          step = v(number(step) + 1.0) {
        let page : V = @host.lookup(
          @web.opt(data, "pages"),
          v(
            number(@host.combine(start, step)) %
            number(@web.opt(@web.opt(data, "pages"), "length")),
          ),
        )
        if !truthy(
            @web.call(@web.opt(reading.val, "read"), "has", [
              @web.opt(page, "path"),
            ]),
          ) {
          choose_reading_chapter(@web.opt(page, "path")) |> ignore
          return @web.undef()
        }
      }
      refresh_reading_progress() |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(resume_button, "addEventListener", [
    v("click"),
    v(() => choose_reading_chapter(@web.opt(reading.val, "last"))),
  ])
  |> ignore
  @web.call(open, "addEventListener", [
    v("click"),
    v(() => update_progress(selected.val, @web.undef())),
  ])
  |> ignore
  @web.call(@web.global("window"), "addEventListener", [
    v("storage"),
    v((event : V) => {
      if truthy(
          @host.then_value(progress_persistent.val, () => {
            @host.fallback(v(same(@web.opt(event, "key"), progress_key)), () => {
              v(same(@web.opt(event, "key"), @values.absent))
            })
          }),
        ) {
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
        refresh_reading_progress() |> ignore
      }
      @web.undef()
    }),
  ])
  |> ignore
  pending_progress.val = @values.absent
  progress_file_token.val = v(0)
  @web.call(progress_export, "addEventListener", [
    v("click"),
    v(() => {
      ignore(
        @web.checked(() => {
          sync_progress() |> ignore
          let archive : V = obj([
            ("format", v("moonbook.reader-progress-archive")),
            ("version", v(1)),
            ("title", @web.opt(data, "title")),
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
          ])
          progress_archive(archive) |> ignore
          let text : V = @host.combine(
            @web.call(@web.global("JSON"), "stringify", [
              archive,
              @values.absent,
              v(2),
            ]),
            v("\n"),
          )
          if number(
              @web.opt(@web.create("Blob", [@host.sequence([text])]), "size"),
            ) >
            number(progress_limit) {
            abort("Archive exceeds 5 MiB")
          }
          download_file(
            text,
            v("application/json;charset=utf-8"),
            v("reading-progress.json"),
          )
          |> ignore
          progress_message.set_with_string(
            "textContent",
            v(
              "Reading progress exported. Notes are not included; export a notebook archive separately.",
            ),
          )
          @web.undef()
        }) catch {
          problem => {
            let error = problem_info(problem)
            progress_message.set_with_string(
              "textContent",
              @host.combine(
                v("Could not export reading progress: "),
                @web.opt(error, "message"),
              ),
            )
            @web.undef()
          }
        },
      )
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(progress_file, "addEventListener", [
    v("change"),
    v(() => {
      v(
        @web.promise(() => {
          let token : V = {
            progress_file_token.val = @host.combine(
              progress_file_token.val,
              v(1),
            )
            progress_file_token.val
          }
          clear_progress_preview() |> ignore
          let file : V = @host.then_value(@web.opt(progress_file, "files"), () => {
            @host.lookup(@web.opt(progress_file, "files"), v(0))
          })
          if !truthy(file) {
            return @web.undef()
          }
          progress_preview.set_with_string("hidden", v(false))
          progress_apply.set_with_string("disabled", v(true))
          progress_summary.set_with_string(
            "textContent",
            v("Reading progress archive…"),
          )
          defer (if same(token, progress_file_token.val) {
            progress_file.set_with_string("value", v(""))
            progress_apply.set_with_string("disabled", v(false))
          })
          try {
            if number(@web.opt(file, "size")) > number(progress_limit) {
              fail(string(v("Archive exceeds 5 MiB")))
            }
            let text : V = @web.wait(() => @web.call(file, "text", []))
            if !same(token, progress_file_token.val) {
              return @web.undef()
            }
            if number(
                @web.opt(@web.create("Blob", [@host.sequence([text])]), "size"),
              ) >
              number(progress_limit) {
              fail(string(v("Archive exceeds 5 MiB")))
            }
            let value : V = @web.checked(() => {
              progress_archive(@web.call(@web.global("JSON"), "parse", [text]))
            })
            sync_progress() |> ignore
            pending_progress.val = obj([("value", value)])
            show_progress_preview() |> ignore
            progress_message.set_with_string(
              "textContent",
              v("Preview only. No reading progress or notes have changed."),
            )
          } catch {
            failure => {
              let error : V = @web.create("Error", [
                v(@web.error_message(failure)),
              ])
              if !same(token, progress_file_token.val) {
                return @web.undef()
              }
              clear_progress_preview() |> ignore
              progress_message.set_with_string(
                "textContent",
                @host.combine(
                  v("Could not import reading progress: "),
                  @web.opt(error, "message"),
                ),
              )
            }
          }
          @web.undef()
        }),
      )
    }),
  ])
  |> ignore
  @web.call(progress_cancel, "addEventListener", [
    v("click"),
    v(() => {
      progress_file_token.val = @host.combine(progress_file_token.val, v(1))
      clear_progress_preview() |> ignore
      progress_file.set_with_string("value", v(""))
      progress_apply.set_with_string("disabled", v(false))
      progress_message.set_with_string(
        "textContent",
        v(
          "Progress import cancelled. Reading progress and notes are unchanged.",
        ),
      )
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(progress_apply, "addEventListener", [
    v("click"),
    v(() => {
      if !truthy(pending_progress.val) {
        return @web.undef()
      }
      sync_progress() |> ignore
      if !same(
          @web.opt(pending_progress.val, "fingerprint"),
          progress_fingerprint(),
        ) {
        show_progress_preview() |> ignore
        progress_message.set_with_string(
          "textContent",
          v(
            "Reading progress changed during preview. Review the refreshed preview and choose Import read marks again.",
          ),
        )
        return @web.undef()
      }
      let merged : V = @web.create("Set", [
        @host.sequence(
          @host.spread([
            v(
              @web.call(@web.global("Array"), "from", [
                @web.opt(reading.val, "read"),
              ]),
            ),
            v(
              @web.call(@web.global("Array"), "from", [
                @web.opt(@web.opt(pending_progress.val, "value"), "read"),
              ]),
            ),
          ]).cast(),
        ),
      ])
      if number(@web.opt(merged, "size")) > 10000.0 {
        progress_message.set_with_string(
          "textContent",
          v("Merged progress exceeds 10,000 paths. No progress was imported."),
        )
        return @web.undef()
      }
      let last : V = if truthy(
          @host.then_value(@web.opt(progress_position, "checked"), () => {
            @web.call(current_paths, "has", [
              @web.opt(@web.opt(pending_progress.val, "value"), "last"),
            ])
          }),
        ) {
        @web.opt(@web.opt(pending_progress.val, "value"), "last")
      } else {
        @web.opt(reading.val, "last")
      }
      reading.val = obj([("read", merged), ("last", last)])
      progress_changed.val = v(true)
      if truthy(progress_persistent.val) {
        ignore(
          @web.checked(() => {
            @web.invoke(@web.global("localStorage"), "setItem", [
              progress_key,
              @web.call(@web.global("JSON"), "stringify", [
                obj([
                  ("version", v(1)),
                  (
                    "read",
                    @host.sequence(
                      @host.spread([
                        v(@web.call(@web.global("Array"), "from", [merged])),
                      ]).cast(),
                    ),
                  ),
                  ("last", last),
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
      clear_progress_preview() |> ignore
      refresh_reading_progress() |> ignore
      progress_message.set_with_string(
        "textContent",
        if truthy(progress_persistent.val) {
          v(
            "Read marks imported. Your editor and notes are unchanged. Use Resume reading to open the chosen position.",
          )
        } else {
          v(
            "Read marks imported in this tab only. Export reading progress before leaving; existing stored data is untouched.",
          )
        },
      )
      @web.undef()
    }),
  ])
  |> ignore
  recovery_pending.val = @values.absent
  @web.invoke(recovery_target, "append", [
    recovery_option(v(""), v("Choose the current chapter…")),
  ])
  for page in @host.entries(@web.opt(data, "pages")) {
    @web.invoke(recovery_target, "append", [
      recovery_option(
        @web.opt(page, "path"),
        @host.combine(
          @host.combine(@web.opt(page, "title"), v(" · ")),
          @web.opt(page, "path"),
        ),
      ),
    ])
  }
  recovery_target.set_with_string("value", v(""))
  @web.call(recovery_review, "addEventListener", [
    v("click"),
    v(() => {
      prepare_recovery(
        @web.opt(recovery_source, "value"),
        @web.opt(recovery_target, "value"),
        snapshot_notes(@web.undef()),
        @web.undef(),
      )
      |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(recovery_mode, "addEventListener", [
    v("change"),
    v(() => {
      let result : V = recovery_text()
      recovery_result.set_with_string(
        "textContent",
        if same(result, @values.absent) {
          v("")
        } else {
          result
        },
      )
      recovery_apply.set_with_string(
        "disabled",
        v(same(result, @values.absent)),
      )
      @web.undef()
    }),
  ])
  |> ignore
  for
    control in @host.entries(@host.sequence([recovery_source, recovery_target])) {
    @web.call(control, "addEventListener", [
      v("change"),
      v(() => {
        clear_recovery() |> ignore
        recovery_message.set_with_string(
          "textContent",
          v("Selection changed. Preview the selected paths before saving."),
        )
        @web.undef()
      }),
    ])
    |> ignore
  }
  @web.call(@web.element("notebook-recovery-cancel"), "addEventListener", [
    v("click"),
    v(() => {
      clear_recovery() |> ignore
      recovery_message.set_with_string(
        "textContent",
        v(
          "Recovery cancelled. Notes, drafts and reading progress are unchanged.",
        ),
      )
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(recovery_apply, "addEventListener", [
    v("click"),
    v(() => {
      if !truthy(recovery_pending.val) {
        return @web.undef()
      }
      let saved : V = snapshot_notes(v(false))
      let current : V = @web.create("Map", [saved])
      if truthy(@host.then_value(dirty.val, () => selected.val)) {
        if truthy(@web.opt(@web.opt(editor, "value"), "length")) {
          @web.invoke(current, "set", [selected.val, @web.opt(editor, "value")])
        } else {
          @web.invoke(current, "delete", [selected.val])
        }
      }
      if !truthy(same_notes(current, @web.opt(recovery_pending.val, "current"))) {
        prepare_recovery(
          @web.opt(recovery_pending.val, "source"),
          @web.opt(recovery_pending.val, "target"),
          current,
          v("Notes changed during preview. Review again. "),
        )
        |> ignore
        return @web.undef()
      }
      let result : V = recovery_text()
      if same(result, @values.absent) {
        return @web.undef()
      }
      let group_39187 : V = recovery_pending.val
      let target : V = @web.opt(group_39187, "target")
      @web.invoke(saved, "set", [target, result])
      notes.val = saved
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
      clear_recovery() |> ignore
      refresh_chapters() |> ignore
      chapters.set_with_string("value", selected.val)
      if same(selected.val, target) {
        show() |> ignore
      } else {
        refresh_discovery() |> ignore
      }
      recovery_message.set_with_string(
        "textContent",
        if truthy(persistent.val) {
          @host.combine(
            @host.combine(v("Recovered note saved for "), target),
            v(
              ". Original note retained. Select that chapter to continue editing.",
            ),
          )
        } else {
          @host.combine(
            @host.combine(
              v("Recovered note kept in this tab only for "),
              target,
            ),
            v(
              ". Original note retained. Export a notebook archive before leaving.",
            ),
          )
        },
      )
      if same(selected.val, target) {
        status.set_with_string(
          "textContent",
          @web.opt(recovery_message, "textContent"),
        )
      }
      @web.undef()
    }),
  ])
  |> ignore
  clear_recovery() |> ignore
  selected_export.val = @values.absent
  @web.call(@web.element("notebook-selected-review"), "addEventListener", [
    v("click"),
    v(() => review_selected_export(snapshot_notes(@web.undef()), @web.undef())),
  ])
  |> ignore
  for
    element_42830 in @host.entries(
      @host.sequence([
        @host.sequence([v("notebook-selected-all"), v(true)]),
        @host.sequence([v("notebook-selected-none"), v(false)]),
      ]),
    ) {
    let group_42830 : V = element_42830
    let id : V = @web.opt(group_42830, "0")
    let checked : V = @web.opt(group_42830, "1")
    @web.call(
      @web.call(@web.global("document"), "getElementById", [id]),
      "addEventListener",
      [
        v("click"),
        v(() => {
          if !truthy(selected_export.val) {
            return @web.undef()
          }
          for
            control in @host.entries(
              @web.call(@web.opt(selected_export.val, "controls"), "values", []),
            ) {
            control.set_with_string("checked", checked)
          }
          update_selected_export() |> ignore
          @web.undef()
        }),
      ],
    )
    |> ignore
  }
  @web.call(@web.element("notebook-selected-cancel"), "addEventListener", [
    v("click"),
    v(() => {
      selected_export.val = @values.absent
      selected_export_preview.set_with_string("hidden", v(true))
      @web.invoke(selected_export_items, "replaceChildren", [])
      selected_markdown.set_with_string(
        "disabled",
        @host.put(selected_archive, "disabled", v(true)),
      )
      selected_export_message.set_with_string(
        "textContent",
        v("Selected export cancelled. Notes and drafts are unchanged."),
      )
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(selected_markdown, "addEventListener", [
    v("click"),
    v(() => download_selected_notes(v("markdown"))),
  ])
  |> ignore
  @web.call(selected_archive, "addEventListener", [
    v("click"),
    v(() => download_selected_notes(v("archive"))),
  ])
  |> ignore
  show() |> ignore
  if truthy(persistent.val) {
    status.set_with_string(
      "textContent",
      if truthy(@web.opt(@web.opt(data, "pages"), "length")) {
        @host.combine(
          @host.combine(
            v("Choose a chapter and write a note. "),
            @web.opt(notes.val, "size"),
          ),
          v(" saved notes."),
        )
      } else {
        v("No chapters in this book.")
      },
    )
  }
}
