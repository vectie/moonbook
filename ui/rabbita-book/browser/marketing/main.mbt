///|
using @values {type V, v, truthy, number, string, obj}

///|
using @host {same}

///|
let body_page : V = if truthy(
    @host.then_value(@web.opt(@web.global("document"), "body"), () => {
      @web.opt(@web.opt(@web.global("document"), "body"), "dataset")
    }),
  ) {
  @web.opt(
    @web.opt(@web.opt(@web.global("document"), "body"), "dataset"),
    "page",
  )
} else {
  v("")
}

///|
fn main {
  if truthy(@web.opt(@web.global("window"), "mermaid")) {
    @web.invoke(@web.opt(@web.global("window"), "mermaid"), "initialize", [
      obj([
        ("startOnLoad", v(true)),
        ("theme", v("base")),
        ("flowchart", obj([("useMaxWidth", v(true)), ("htmlLabels", v(true))])),
      ]),
    ])
  }
  let reduce_motion = @motion.install()
  @web.call(
    @web.call(@web.global("document"), "querySelectorAll", [v(".quiz-toggle")]),
    "forEach",
    [
      v((button : V) => {
        @web.call(button, "addEventListener", [
          v("click"),
          v(() => {
            let answer : V = @host.then_value(
              @web.opt(button, "parentElement"),
              () => {
                @web.call(@web.opt(button, "parentElement"), "querySelector", [
                  v(".quiz-answer"),
                ])
              },
            )
            if !truthy(answer) {
              return @web.undef()
            }
            let hidden : V = @web.call(answer, "hasAttribute", [v("hidden")])
            if truthy(hidden) {
              @web.invoke(answer, "removeAttribute", [v("hidden")])
              button.set_with_string("textContent", v("Hide answer"))
            } else {
              @web.invoke(answer, "setAttribute", [v("hidden"), v("hidden")])
              button.set_with_string("textContent", v("Reveal answer"))
            }
            @web.undef()
          }),
        ])
        |> ignore
        @web.undef()
      }),
    ],
  )
  |> ignore
  if same(body_page, v("reader")) {
    let valid_views : V = @web.create("Set", [
      @host.sequence([v("learn"), v("apply"), v("research")]),
    ])
    let panels : V = @web.call(@web.global("Array"), "from", [
      @web.call(@web.global("document"), "querySelectorAll", [
        v("[data-reader-panel]"),
      ]),
    ])
    let choices : V = @web.call(@web.global("Array"), "from", [
      @web.call(@web.global("document"), "querySelectorAll", [
        v("[data-reader-choice]"),
      ]),
    ])
    let nav_links : V = @web.call(@web.global("Array"), "from", [
      @web.call(@web.global("document"), "querySelectorAll", [
        v("[data-reader-nav]"),
      ]),
    ])
    let activate_reader_view : V = v((requested : V, update_url : V) => {
      let view : V = if truthy(@web.call(valid_views, "has", [requested])) {
        requested
      } else {
        v("learn")
      }
      @web.call(panels, "forEach", [
        v((panel : V) => {
          let selected : V = v(
            same(@web.opt(@web.opt(panel, "dataset"), "readerPanel"), view),
          )
          panel.set_with_string("hidden", v(!truthy(selected)))
          if truthy(selected) {
            @web.invoke(@web.opt(panel, "classList"), "add", [v("is-visible")])
          }
          @web.undef()
        }),
      ])
      |> ignore
      @web.call(choices, "forEach", [
        v((choice : V) => {
          let selected : V = v(
            same(@web.opt(@web.opt(choice, "dataset"), "readerChoice"), view),
          )
          @web.invoke(@web.opt(choice, "classList"), "toggle", [
            v("is-selected"),
            selected,
          ])
          if truthy(selected) {
            @web.invoke(choice, "setAttribute", [v("aria-current"), v("page")])
          } else {
            @web.invoke(choice, "removeAttribute", [v("aria-current")])
          }
          @web.undef()
        }),
      ])
      |> ignore
      @web.call(nav_links, "forEach", [
        v((link : V) => {
          let selected : V = v(
            same(@web.opt(@web.opt(link, "dataset"), "readerNav"), view),
          )
          if truthy(selected) {
            @web.invoke(link, "setAttribute", [v("aria-current"), v("page")])
          } else {
            @web.invoke(link, "removeAttribute", [v("aria-current")])
          }
          @web.undef()
        }),
      ])
      |> ignore
      if truthy(update_url) {
        let url : V = @web.create("URL", [
          @web.opt(@web.opt(@web.global("window"), "location"), "href"),
        ])
        @web.invoke(@web.opt(url, "searchParams"), "set", [v("view"), view])
        @web.invoke(@web.opt(@web.global("window"), "history"), "pushState", [
          obj([]),
          v(""),
          url,
        ])
      }
      @web.undef()
    })
    let initial_view : V = @host.fallback(
      @web.call(
        @web.opt(
          @web.create("URL", [
            @web.opt(@web.opt(@web.global("window"), "location"), "href"),
          ]),
          "searchParams",
        ),
        "get",
        [v("view")],
      ),
      () => v("learn"),
    )
    @host.invoke(activate_reader_view, [initial_view, v(false)]) |> ignore
    @web.call(@web.call(choices, "concat", [nav_links]), "forEach", [
      v((link : V) => {
        @web.call(link, "addEventListener", [
          v("click"),
          v((event : V) => {
            let view : V = @host.fallback(
              @web.opt(@web.opt(link, "dataset"), "readerChoice"),
              () => @web.opt(@web.opt(link, "dataset"), "readerNav"),
            )
            if !truthy(@web.call(valid_views, "has", [view])) {
              return @web.undef()
            }
            @web.invoke(event, "preventDefault", [])
            @host.invoke(activate_reader_view, [view, v(true)]) |> ignore
            let selector : V = @web.call(
              @web.global("document"),
              "querySelector",
              [v(".reader-route-section")],
            )
            if truthy(selector) {
              @web.invoke(selector, "scrollIntoView", [
                obj([
                  (
                    "behavior",
                    if reduce_motion {
                      v("auto")
                    } else {
                      v("smooth")
                    },
                  ),
                  ("block", v("start")),
                ]),
              ])
            }
            @web.undef()
          }),
        ])
        |> ignore
        @web.undef()
      }),
    ])
    |> ignore
    @web.call(@web.global("window"), "addEventListener", [
      v("popstate"),
      v(() => {
        let view : V = @host.fallback(
          @web.call(
            @web.opt(
              @web.create("URL", [
                @web.opt(@web.opt(@web.global("window"), "location"), "href"),
              ]),
              "searchParams",
            ),
            "get",
            [v("view")],
          ),
          () => v("learn"),
        )
        @host.invoke(activate_reader_view, [view, v(false)]) |> ignore
        @web.undef()
      }),
    ])
    |> ignore
  }
  if same(body_page, v("skills")) {
    let inline_state : V = @web.element("skills-state-inline")
    let inline_root : V = @web.element("skills-root-inline")
    let mut parsed : V = @values.absent
    let mut root : V = v(".")
    if truthy(
        @host.then_value(inline_state, () => {
          @web.opt(inline_state, "textContent")
        }),
      ) {
      ignore(
        @web.checked(() => {
          parsed = @web.call(@web.global("JSON"), "parse", [
            @web.opt(inline_state, "textContent"),
          ])
          @web.undef()
        }) catch {
          _ => {
            parsed = @values.absent
            @web.undef()
          }
        },
      )
    }
    if truthy(
        @host.then_value(inline_root, () => @web.opt(inline_root, "textContent")),
      ) {
      ignore(
        @web.checked(() => {
          root = @web.call(@web.global("JSON"), "parse", [
            @web.opt(inline_root, "textContent"),
          ])
          @web.undef()
        }) catch {
          _ => {
            root = v(".")
            @web.undef()
          }
        },
      )
    }
    let state_promise : V = if truthy(parsed) {
      @web.call(@web.global("Promise"), "resolve", [parsed])
    } else {
      @web.call(
        @web.call(
          @host.invoke(@web.global("fetch"), [v("./skills-state.json")]),
          "then",
          [v((response : V) => @web.call(response, "json", []))],
        ),
        "catch",
        [v(() => @values.absent)],
      )
    }
    @web.call(state_promise, "then", [
      v((state : V) => {
        if truthy(
            @host.fallback(v(!truthy(state)), () => {
              v(
                !truthy(
                  @web.call(@web.global("Array"), "isArray", [
                    @web.opt(state, "skills"),
                  ]),
                ),
              )
            }),
          ) {
          return @web.undef()
        }
        let list : V = @web.element("skill-list")
        let empty : V = @web.element("skill-empty")
        let search : V = @web.element("skill-search")
        let filters : V = @web.call(@web.global("Array"), "from", [
          @web.call(@web.global("document"), "querySelectorAll", [
            v("[data-skill-filter]"),
          ]),
        ])
        let detail_name : V = @web.element("skill-detail-name")
        let detail_description : V = @web.element("skill-detail-description")
        let detail_path : V = @web.element("skill-detail-path")
        let detail_origin : V = @web.element("skill-detail-origin")
        let detail_extension : V = @web.element("skill-detail-extension")
        let detail_references : V = @web.element("skill-detail-references")
        let detail_overrides : V = @web.element("skill-detail-overrides")
        let detail_shadowed : V = @web.element("skill-detail-shadowed")
        let detail_lines : V = @web.element("skill-detail-lines")
        let detail_content : V = @web.element("skill-detail-content")
        let detail_badges : V = @web.element("skill-detail-badges")
        let compare_status : V = @web.element("skill-compare-status")
        let compare_summary : V = @web.element("skill-compare-summary")
        let compare_baseline_path : V = @web.element(
          "skill-compare-baseline-path",
        )
        let compare_baseline_scope : V = @web.element(
          "skill-compare-baseline-scope",
        )
        let compare_counts : V = @web.element("skill-compare-counts")
        let compare_anchor : V = @web.element("skill-compare-anchor")
        let compare_selected : V = @web.element("skill-compare-selected")
        let compare_baseline : V = @web.element("skill-compare-baseline")
        let command_show : V = @web.element("skill-command-show")
        let command_compare : V = @web.element("skill-command-compare")
        let command_sync : V = @web.element("skill-command-sync")
        let command_install : V = @web.element("skill-command-install")
        let command_scaffold : V = @web.element("skill-command-scaffold")
        let command_doctor : V = @web.element("skill-command-doctor")
        let command_note : V = @web.element("skill-command-note")
        let command_buttons : V = @web.call(@web.global("Array"), "from", [
          @web.call(@web.global("document"), "querySelectorAll", [
            v(".skill-copy-command"),
          ]),
        ])
        let mut active_filter : V = v("all")
        let mut selected_key : V = if truthy(
            @host.lookup(@web.opt(state, "skills"), v(0)),
          ) {
          @web.opt(@host.lookup(@web.opt(state, "skills"), v(0)), "key")
        } else {
          v("")
        }
        let shell_quote : V = v((value : V) => {
          let text : V = @host.invoke(@web.global("String"), [
            if same(value, @values.absent) {
              v("")
            } else {
              value
            },
          ])
          return v(
            "'" +
            string(
              @web.call(text, "replace", [
                @web.create("RegExp", [v("'"), v("g")]),
                v("'\"'\"'"),
              ]),
            ) +
            "'",
          )
        })
        let skill_slug : V = v((value : V) => {
          let slug : V = @web.call(
            @web.call(
              @web.call(
                @host.invoke(@web.global("String"), [
                  @host.fallback(value, () => v("")),
                ]),
                "toLowerCase",
                [],
              ),
              "replace",
              [@web.create("RegExp", [v("[^a-z0-9]+"), v("g")]), v("-")],
            ),
            "replace",
            [@web.create("RegExp", [v("^-+|-+$"), v("g")]), v("")],
          )
          return @host.fallback(slug, () => v("new-skill"))
        })
        let skill_selector : V = v((skill : V) => {
          if truthy(
              @host.then_value(
                @host.then_value(
                  @host.then_value(skill, () => {
                    v(same(@web.opt(skill, "scope"), v("seed-extension")))
                  }),
                  () => @web.opt(skill, "extension"),
                ),
                () => v(!same(@web.opt(skill, "extension"), v("-"))),
              ),
            ) {
            return v(
              string(@web.opt(skill, "name")) +
              "@" +
              string(@web.opt(skill, "extension")),
            )
          }
          return if truthy(
              @host.then_value(skill, () => @web.opt(skill, "name")),
            ) {
            @web.opt(skill, "name")
          } else {
            v("")
          }
        })
        let command_text : V = v((skill : V, kind : V) => {
          let quoted_root : V = @host.invoke(shell_quote, [
            @host.fallback(root, () => v(".")),
          ])
          let quoted_name : V = @host.invoke(shell_quote, [
            @host.invoke(skill_selector, [skill]),
          ])
          if same(kind, v("show")) {
            return v(
              "moonbook skill show " +
              string(quoted_name) +
              " " +
              string(quoted_root),
            )
          }
          if same(kind, v("compare")) {
            return v(
              "moonbook skill compare " +
              string(quoted_name) +
              " " +
              string(quoted_root),
            )
          }
          if same(kind, v("sync")) {
            return if truthy(
                @host.then_value(skill, () => {
                  v(same(@web.opt(skill, "scope"), v("workspace")))
                }),
              ) {
              v(
                "moonbook skill sync " +
                string(quoted_name) +
                " " +
                string(quoted_root),
              )
            } else {
              v("# sync requires a workspace-owned override")
            }
          }
          if same(kind, v("doctor")) {
            return v("moonbook skill doctor " + string(quoted_root))
          }
          if same(kind, v("scaffold")) {
            return v(
              "moonbook skill scaffold " +
              string(
                @host.invoke(shell_quote, [
                  @host.invoke(skill_slug, [
                    if truthy(
                        @host.then_value(skill, () => @web.opt(skill, "name")),
                      ) {
                      @web.opt(skill, "name")
                    } else {
                      v("new-skill")
                    },
                  ]),
                ]),
              ) +
              " " +
              string(quoted_root),
            )
          }
          if same(kind, v("install")) {
            return if truthy(
                @host.then_value(skill, () => {
                  @host.fallback(
                    v(same(@web.opt(skill, "scope"), v("workspace"))),
                    () => {
                      @host.then_value(
                        @web.call(@web.global("Array"), "isArray", [
                          @web.opt(skill, "shadowed_by"),
                        ]),
                        () => {
                          v(
                            number(
                              @web.opt(@web.opt(skill, "shadowed_by"), "length"),
                            ) >
                            0.0,
                          )
                        },
                      )
                    },
                  )
                }),
              ) {
              v("# already installed in workspace")
            } else {
              v(
                "moonbook skill install " +
                string(quoted_name) +
                " " +
                string(quoted_root),
              )
            }
          }
          return v("")
        })
        let copy_text : V = v((value : V) => {
          v(
            @web.promise(() => {
              if truthy(
                  @host.then_value(
                    @web.opt(@web.global("navigator"), "clipboard"),
                    () => @web.opt(@web.global("window"), "isSecureContext"),
                  ),
                ) {
                @web.wait(() => {
                  @web.call(
                    @web.opt(@web.global("navigator"), "clipboard"),
                    "writeText",
                    [value],
                  )
                })
                |> ignore
                return @web.undef()
              }
              let node : V = @web.call(
                @web.global("document"),
                "createElement",
                [v("textarea")],
              )
              node.set_with_string("value", value)
              @web.invoke(node, "setAttribute", [v("readonly"), v("")])
              @host.put(@web.opt(node, "style"), "position", v("fixed"))
              |> ignore
              @host.put(@web.opt(node, "style"), "top", v("-9999px")) |> ignore
              @web.invoke(
                @web.opt(@web.global("document"), "body"),
                "appendChild",
                [node],
              )
              @web.invoke(node, "focus", [])
              @web.invoke(node, "select", [])
              @web.invoke(@web.global("document"), "execCommand", [v("copy")])
              @web.invoke(
                @web.opt(@web.global("document"), "body"),
                "removeChild",
                [node],
              )
              @web.undef()
            }),
          )
        })
        let render_detail : V = v((skill : V) => {
          if !truthy(skill) {
            return @web.undef()
          }
          detail_name.set_with_string("textContent", @web.opt(skill, "name"))
          detail_description.set_with_string(
            "textContent",
            @host.fallback(@web.opt(skill, "description"), () => {
              v("No description.")
            }),
          )
          detail_path.set_with_string(
            "textContent",
            @host.fallback(@web.opt(skill, "path"), () => v("-")),
          )
          detail_origin.set_with_string(
            "textContent",
            @host.fallback(@web.opt(skill, "origin"), () => v("-")),
          )
          detail_extension.set_with_string(
            "textContent",
            @host.fallback(@web.opt(skill, "extension"), () => v("-")),
          )
          detail_references.set_with_string(
            "textContent",
            @web.call(
              if truthy(
                  @host.then_value(@web.opt(skill, "references"), () => {
                    @web.opt(@web.opt(skill, "references"), "length")
                  }),
                ) {
                @web.opt(skill, "references")
              } else {
                @host.sequence([v("None")])
              },
              "join",
              [v("\n")],
            ),
          )
          detail_overrides.set_with_string(
            "textContent",
            @web.call(
              if truthy(
                  @host.then_value(@web.opt(skill, "overrides"), () => {
                    @web.opt(@web.opt(skill, "overrides"), "length")
                  }),
                ) {
                @web.opt(skill, "overrides")
              } else {
                @host.sequence([v("None")])
              },
              "join",
              [v("\n")],
            ),
          )
          detail_shadowed.set_with_string(
            "textContent",
            @web.call(
              if truthy(
                  @host.then_value(@web.opt(skill, "shadowed_by"), () => {
                    @web.opt(@web.opt(skill, "shadowed_by"), "length")
                  }),
                ) {
                @web.opt(skill, "shadowed_by")
              } else {
                @host.sequence([v("Not shadowed")])
              },
              "join",
              [v("\n")],
            ),
          )
          detail_lines.set_with_string(
            "textContent",
            v(
              string(@host.fallback(@web.opt(skill, "line_count"), () => v(0))) +
              " lines",
            ),
          )
          detail_content.set_with_string(
            "textContent",
            @host.fallback(@web.opt(skill, "content"), () => v("")),
          )
          if truthy(compare_status) {
            compare_status.set_with_string(
              "textContent",
              @host.fallback(@web.opt(skill, "compare_status"), () => v("-")),
            )
          }
          if truthy(compare_summary) {
            compare_summary.set_with_string(
              "textContent",
              @host.fallback(@web.opt(skill, "compare_summary"), () => {
                v("No comparison summary.")
              }),
            )
          }
          if truthy(compare_baseline_path) {
            compare_baseline_path.set_with_string(
              "textContent",
              @host.fallback(@web.opt(skill, "compare_baseline_path"), () => {
                v("-")
              }),
            )
          }
          if truthy(compare_baseline_scope) {
            compare_baseline_scope.set_with_string(
              "textContent",
              @host.fallback(@web.opt(skill, "compare_baseline_scope"), () => {
                v("-")
              }),
            )
          }
          if truthy(compare_counts) {
            compare_counts.set_with_string(
              "textContent",
              v(
                "changed=" +
                string(
                  @host.fallback(
                    @web.opt(skill, "compare_changed_line_count"),
                    () => v(0),
                  ),
                ) +
                " | selected-only=" +
                string(
                  @host.fallback(
                    @web.opt(skill, "compare_selected_only_line_count"),
                    () => v(0),
                  ),
                ) +
                " | baseline-only=" +
                string(
                  @host.fallback(
                    @web.opt(skill, "compare_baseline_only_line_count"),
                    () => v(0),
                  ),
                ),
              ),
            )
          }
          if truthy(compare_anchor) {
            compare_anchor.set_with_string(
              "textContent",
              v(
                "first change line: " +
                string(
                  @host.fallback(@web.opt(skill, "compare_first_change_line"), () => {
                    v("-")
                  }),
                ),
              ),
            )
          }
          if truthy(compare_selected) {
            compare_selected.set_with_string(
              "textContent",
              @web.call(
                if truthy(
                    @host.then_value(
                      @web.opt(skill, "compare_selected_excerpt"),
                      () => {
                        @web.opt(
                          @web.opt(skill, "compare_selected_excerpt"),
                          "length",
                        )
                      },
                    ),
                  ) {
                  @web.opt(skill, "compare_selected_excerpt")
                } else {
                  @host.sequence([v("No selected excerpt.")])
                },
                "join",
                [v("\n")],
              ),
            )
          }
          if truthy(compare_baseline) {
            compare_baseline.set_with_string(
              "textContent",
              @web.call(
                if truthy(
                    @host.then_value(
                      @web.opt(skill, "compare_baseline_excerpt"),
                      () => {
                        @web.opt(
                          @web.opt(skill, "compare_baseline_excerpt"),
                          "length",
                        )
                      },
                    ),
                  ) {
                  @web.opt(skill, "compare_baseline_excerpt")
                } else {
                  @host.sequence([v("No baseline excerpt.")])
                },
                "join",
                [v("\n")],
              ),
            )
          }
          if truthy(command_show) {
            command_show.set_with_string(
              "textContent",
              @host.invoke(command_text, [skill, v("show")]),
            )
          }
          if truthy(command_compare) {
            command_compare.set_with_string(
              "textContent",
              @host.invoke(command_text, [skill, v("compare")]),
            )
          }
          if truthy(command_sync) {
            command_sync.set_with_string(
              "textContent",
              @host.invoke(command_text, [skill, v("sync")]),
            )
          }
          if truthy(command_install) {
            command_install.set_with_string(
              "textContent",
              @host.invoke(command_text, [skill, v("install")]),
            )
          }
          if truthy(command_scaffold) {
            command_scaffold.set_with_string(
              "textContent",
              @host.invoke(command_text, [skill, v("scaffold")]),
            )
          }
          if truthy(command_doctor) {
            command_doctor.set_with_string(
              "textContent",
              @host.invoke(command_text, [skill, v("doctor")]),
            )
          }
          if truthy(command_note) {
            command_note.set_with_string(
              "textContent",
              if truthy(
                  @host.fallback(
                    v(same(@web.opt(skill, "scope"), v("workspace"))),
                    () => {
                      @host.then_value(
                        @web.call(@web.global("Array"), "isArray", [
                          @web.opt(skill, "shadowed_by"),
                        ]),
                        () => {
                          v(
                            number(
                              @web.opt(@web.opt(skill, "shadowed_by"), "length"),
                            ) >
                            0.0,
                          )
                        },
                      )
                    },
                  ),
                ) {
                v(
                  "This skill is already workspace-owned. Edit the path above directly or scaffold a sibling variant if you want a clean branch.",
                )
              } else {
                v(
                  "This skill currently resolves from a seeded pack. Install it into the workspace if you want local ownership and edits.",
                )
              },
            )
          }
          detail_badges.set_with_string("innerHTML", v(""))
          let badges : V = @host.sequence([
            @web.opt(skill, "scope"),
            @web.opt(skill, "origin"),
          ])
          if truthy(
              @host.then_value(@web.opt(skill, "extension"), () => {
                v(!same(@web.opt(skill, "extension"), v("-")))
              }),
            ) {
            @web.invoke(badges, "push", [@web.opt(skill, "extension")])
          }
          if truthy(@web.opt(skill, "duplicate")) {
            @web.invoke(badges, "push", [v("duplicate")])
          }
          if truthy(
              @host.then_value(
                @web.call(@web.global("Array"), "isArray", [
                  @web.opt(skill, "missing_references"),
                ]),
                () => @web.opt(@web.opt(skill, "missing_references"), "length"),
              ),
            ) {
            @web.invoke(badges, "push", [v("missing references")])
          }
          @web.call(badges, "forEach", [
            v((label : V) => {
              let span : V = @web.call(
                @web.global("document"),
                "createElement",
                [v("span")],
              )
              span.set_with_string(
                "className",
                v(
                  "chip " +
                  string(
                    if truthy(
                        @host.fallback(v(same(label, v("duplicate"))), () => {
                          v(same(label, v("missing references")))
                        }),
                      ) {
                      v("chip-alert")
                    } else if same(label, v("workspace")) {
                      v("chip-review")
                    } else {
                      v("chip-healthy")
                    },
                  ),
                ),
              )
              span.set_with_string("textContent", label)
              @web.invoke(detail_badges, "appendChild", [span])
              @web.undef()
            }),
          ])
          |> ignore
          @web.undef()
        })
        let visible_skills : V = v(() => {
          let query : V = if truthy(
              @host.then_value(search, () => @web.opt(search, "value")),
            ) {
            @web.call(
              @web.call(@web.opt(search, "value"), "trim", []),
              "toLowerCase",
              [],
            )
          } else {
            v("")
          }
          return @web.call(@web.opt(state, "skills"), "filter", [
            v((skill : V) => {
              let matches_filter : V = if same(active_filter, v("all")) {
                v(true)
              } else if same(active_filter, v("duplicate")) {
                v(!(!truthy(@web.opt(skill, "duplicate"))))
              } else {
                v(same(@web.opt(skill, "scope"), active_filter))
              }
              let haystack : V = @web.call(
                @web.call(
                  @host.sequence([
                    @web.opt(skill, "name"),
                    @web.opt(skill, "scope"),
                    @web.opt(skill, "origin"),
                    @web.opt(skill, "extension"),
                    @web.opt(skill, "description"),
                    @web.opt(skill, "path"),
                  ]),
                  "join",
                  [v(" ")],
                ),
                "toLowerCase",
                [],
              )
              return @host.then_value(matches_filter, () => {
                @host.fallback(v(!truthy(query)), () => {
                  @web.call(haystack, "includes", [query])
                })
              })
            }),
          ])
        })
        let render_list : V = v(() => {
          let filtered : V = @host.invoke(visible_skills, [])
          @web.call(
            @web.call(@web.global("Array"), "from", [
              @web.call(list, "querySelectorAll", [v(".skill-row")]),
            ]),
            "forEach",
            [
              v((node : V) => {
                let skill : V = @web.call(@web.opt(state, "skills"), "find", [
                  v((item : V) => {
                    v(
                      same(
                        @web.opt(item, "key"),
                        @web.opt(@web.opt(node, "dataset"), "skillKey"),
                      ),
                    )
                  }),
                ])
                let show : V = @web.call(filtered, "includes", [skill])
                node.set_with_string("hidden", v(!truthy(show)))
                @web.invoke(@web.opt(node, "classList"), "toggle", [
                  v("is-selected"),
                  @host.then_value(@host.then_value(show, () => skill), () => {
                    v(same(@web.opt(skill, "key"), selected_key))
                  }),
                ])
                @web.undef()
              }),
            ],
          )
          |> ignore
          if truthy(empty) {
            empty.set_with_string(
              "hidden",
              v(number(@web.opt(filtered, "length")) > 0.0),
            )
          }
          if truthy(
              @host.then_value(
                v(
                  !truthy(
                    @web.call(filtered, "find", [
                      v((item : V) => {
                        v(same(@web.opt(item, "key"), selected_key))
                      }),
                    ]),
                  ),
                ),
                () => @host.lookup(filtered, v(0)),
              ),
            ) {
            selected_key = @web.opt(@host.lookup(filtered, v(0)), "key")
            @host.invoke(render_detail, [@host.lookup(filtered, v(0))])
            |> ignore
          }
          @web.undef()
        })
        @web.call(list, "addEventListener", [
          v("click"),
          v((event : V) => {
            let button : V = if truthy(
                @host.then_value(@web.opt(event, "target"), () => {
                  @web.opt(@web.opt(event, "target"), "closest")
                }),
              ) {
              @web.call(@web.opt(event, "target"), "closest", [v(".skill-row")])
            } else {
              @values.absent
            }
            if !truthy(button) {
              return @web.undef()
            }
            let skill : V = @web.call(@web.opt(state, "skills"), "find", [
              v((item : V) => {
                v(
                  same(
                    @web.opt(item, "key"),
                    @web.opt(@web.opt(button, "dataset"), "skillKey"),
                  ),
                )
              }),
            ])
            if !truthy(skill) {
              return @web.undef()
            }
            selected_key = @web.opt(skill, "key")
            @host.invoke(render_detail, [skill]) |> ignore
            @host.invoke(render_list, []) |> ignore
            @web.undef()
          }),
        ])
        |> ignore
        @web.call(command_buttons, "forEach", [
          v((button : V) => {
            @web.call(button, "addEventListener", [
              v("click"),
              v(() => {
                v(
                  @web.promise(() => {
                    let skill : V = @web.call(
                      @web.opt(state, "skills"),
                      "find",
                      [
                        v((item : V) => {
                          v(same(@web.opt(item, "key"), selected_key))
                        }),
                      ],
                    )
                    if !truthy(skill) {
                      return @web.undef()
                    }
                    let kind : V = @host.fallback(
                      @web.opt(@web.opt(button, "dataset"), "skillCommand"),
                      () => v("show"),
                    )
                    let text : V = @host.invoke(command_text, [skill, kind])
                    if !truthy(text) {
                      return @web.undef()
                    }
                    @web.wait(() => @host.invoke(copy_text, [text])) |> ignore
                    let original : V = @web.opt(button, "textContent")
                    button.set_with_string("textContent", v("Copied"))
                    @web.call(@web.global("window"), "setTimeout", [
                      v(() => {
                        button.set_with_string("textContent", original)
                        @web.undef()
                      }),
                      v(1400),
                    ])
                    |> ignore
                    @web.undef()
                  }),
                )
              }),
            ])
            |> ignore
            @web.undef()
          }),
        ])
        |> ignore
        @web.call(filters, "forEach", [
          v((button : V) => {
            @web.call(button, "addEventListener", [
              v("click"),
              v(() => {
                active_filter = @host.fallback(
                  @web.opt(@web.opt(button, "dataset"), "skillFilter"),
                  () => v("all"),
                )
                @web.call(filters, "forEach", [
                  v((item : V) => {
                    @web.call(@web.opt(item, "classList"), "toggle", [
                      v("is-active"),
                      v(same(item, button)),
                    ])
                  }),
                ])
                |> ignore
                @host.invoke(render_list, []) |> ignore
                @web.undef()
              }),
            ])
            |> ignore
            @web.undef()
          }),
        ])
        |> ignore
        if truthy(search) {
          @web.invoke(search, "addEventListener", [v("input"), render_list])
        }
        @host.invoke(render_detail, [
          @host.lookup(@web.opt(state, "skills"), v(0)),
        ])
        |> ignore
        @host.invoke(render_list, []) |> ignore
        @web.undef()
      }),
    ])
    |> ignore
  }
}
