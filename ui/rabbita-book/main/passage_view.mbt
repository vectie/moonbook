///|
fn passage_card(
  emit : @rabbita.Emit[WikiReviewMsg],
  entry : Json,
  label : String,
  selectable~ : Bool = true,
) -> @rabbita.Html {
  let source = passage_value(entry, "source")
  let target = passage_value(entry, "target")
  let reason = passage_text(entry, "reason")
  @html.article(
    style=[
      "border-left:3px solid #256b63", "padding:12px", "display:grid", "gap:8px",
      "overflow-wrap:anywhere",
    ],
    [
      @html.strong(
        label +
        " · " +
        passage_text(entry, "kind") +
        " · " +
        passage_text(entry, "scope"),
      ),
      @html.small(
        passage_text(source, "page") +
        " · line " +
        passage_value(source, "line").stringify(),
      ),
      @html.div(passage_text(source, "excerpt")),
      @html.small(
        passage_text(entry, "relation") +
        " → " +
        passage_text(target, "page") +
        " · " +
        passage_text(entry, "owner"),
      ),
      @html.div(passage_text(target, "excerpt")),
      if passage_text(entry, "replacement") != "" {
        wiki_review_text("Proposed wording", passage_text(entry, "replacement"))
      } else {
        @html.div("")
      },
      if reason != "" {
        @html.div("Reason · " + reason)
      } else {
        @html.div("")
      },
      if selectable {
        @html.button(
          class="moonbook-secondary-action",
          on_click=emit(Passage(InspectUse(entry))),
          "Select this use",
        )
      } else {
        @html.div("")
      },
      @html.details([
        @html.summary("Revision and citation details"),
        wiki_review_text("Private Book record", entry.stringify(indent=2)),
      ]),
    ],
  )
}

///|
fn passage_results(
  emit : @rabbita.Emit[WikiReviewMsg],
  state : PassagePanel,
) -> @rabbita.Html {
  let response = state.response
  let children : Array[@rabbita.Html] = []
  if response is { "schema": String("moonbook.watch-status.v1"), .. } {
    children.push(
      @html.h4(
        "Checks recorded in this Book · " +
        passage_value(response, "checks").stringify(),
      ),
    )
    for
      (key, title) in [
        ("last_attempt", "Last attempt"),
        ("last_verified", "Last check against a matching baseline"),
        ("last_knowledge_change", "Last update that changed maintained content"),
      ] {
      let item = passage_value(response, key)
      children.push(
        @html.div([
          @html.strong(title),
          @html.p(
            if item is Null {
              "No record"
            } else {
              watch_time(passage_text(item, "time")) +
              " · " +
              passage_text(item, "decision") +
              " · baseline " +
              passage_text(item, "verification")
            },
          ),
        ]),
      )
    }
    children.push(
      wiki_review_text(
        "Current baseline digest",
        passage_text(response, "baseline_digest"),
      ),
    )
  }
  if response is { "captured": String(words), "page": String(path), .. } {
    children.push(wiki_review_text("Selection from " + path, words))
  }
  if response is { "preview": entry, .. } {
    if response is { "prior": Object(old), .. } {
      children.push(
        passage_card(
          emit,
          Json::object(old),
          "Previously recorded",
          selectable=false,
        ),
      )
    }
    children.push(
      passage_card(
        emit,
        entry,
        "Preview · " + state.operation,
        selectable=false,
      ),
    )
    let peers = passage_rows(response, "peers")
    if !peers.is_empty() {
      children.push(@html.h4("Other citations for this sentence"))
      if state.operation == "propose" {
        children.push(
          wiki_review_notice(
            "Decide how to handle the other citations when the proposed page returns.",
          ),
        )
      } else {
        children.push(
          wiki_review_notice(
            "Choose which evidence still applies. Unresolved citations remain in history for repair.",
          ),
        )
      }
      for peer in peers {
        let key = "peer_" + passage_text(peer, "id")
        let source = passage_value(peer, "source")
        children.push(
          @html.article(
            style=[
              "padding:12px", "background:#f1f5f9", "display:grid", "gap:8px",
            ],
            [
              @html.strong(
                passage_text(peer, "scope") +
                " · " +
                passage_text(peer, "relation"),
              ),
              @html.small(passage_text(source, "page")),
              @html.p(passage_text(source, "excerpt")),
              if state.operation == "propose" {
                @html.div("")
              } else {
                @html.div(
                  style=["display:flex", "gap:6px", "flex-wrap:wrap"],
                  [
                    ..[
                      ("unresolved", "Leave for repair"),
                      ("retain", "Retain on new wording"),
                      ("retire", "Retire citation"),
                    ].map(pair => {
                      @html.button(
                        class="moonbook-secondary-action",
                        on_click=emit(Passage(EditField(key, pair.0))),
                        (if state.fields.get(key).unwrap_or("unresolved") ==
                          pair.0 {
                          "✓ "
                        } else {
                          ""
                        }) +
                        pair.1,
                      )
                    }),
                  ],
                )
              },
            ],
          ),
        )
      }
    }
    children.push(
      if state.token == "" {
        @html.button(
          class="moonbook-primary-action",
          on_click=emit(Passage(Preview(state.operation))),
          "Preview updated choices",
        )
      } else {
        @html.button(
          class="moonbook-primary-action",
          on_click=emit(Passage(Save(state.token))),
          if state.operation == "revise" {
            "Confirm and edit this Book page"
          } else {
            "Confirm and save locally"
          },
        )
      },
    )
  }
  if response is { "selected": entry, .. } {
    children.push(passage_card(emit, entry, "Selected", selectable=false))
  }
  if response is { "saved": True, .. } {
    children.push(
      wiki_review_notice(
        "Saved. Inspect the current uses or read their history.",
      ),
    )
  }
  if response is { "coverage": String(coverage), "diff": diff, .. } {
    children.push(wiki_review_notice(coverage))
    if !passage_rows(response, "suggestions").is_empty() {
      children.push(
        @html.details(
          [
            @html.summary(
              "Suggested statements from register links · verify before citing",
            ),
            ..passage_rows(response, "suggestions").map(value => {
              @html.p(if value is String(line) { line } else { "" })
            }),
          ],
        ),
      )
    }
    let changes = StringBuilder()
    for row in passage_rows(diff, "lines") {
      let kind = passage_text(row, "kind")
      if kind != "equal" {
        changes.write_string(kind + "   " + passage_text(row, "text") + "\n")
      }
    }
    children.push(
      wiki_review_text(
        "Edition changes",
        if changes.to_string().is_empty() {
          "The supplied pages match."
        } else {
          changes.to_string()
        },
      ),
    )
    children.push(
      @html.h4(
        "Direct uses · " +
        passage_rows(response, "direct").length().to_string(),
      ),
    )
    for row in passage_rows(response, "direct") {
      let stale = if row is { "target_changed": True, .. } ||
        row is { "original_changed": True, .. } {
        " · recorded page changed"
      } else {
        ""
      }
      children.push(
        passage_card(
          emit,
          passage_value(row, "entry"),
          passage_text(row, "status") +
          stale +
          " · matching lines " +
          passage_value(row, "candidate_lines").stringify(),
        ),
      )
    }
    children.push(
      @html.h4(
        "Possible downstream uses · " +
        passage_rows(response, "downstream").length().to_string(),
      ),
    )
    for entry in passage_rows(response, "downstream") {
      children.push(passage_card(emit, entry, "Check dependency"))
    }
    let uses = passage_rows(response, "direct").map(row => {
      passage_value(row, "entry")
    })
    let related = passage_rows(response, "downstream")
    if !uses.is_empty() {
      children.push(
        @html.details(
          [
            @html.summary("Revisit this change with readers"),
            @html.h4("Learn · check examples and questions"),
            ..(uses + related).map(entry => {
              @html.p(
                passage_text(passage_value(entry, "target"), "page") +
                " · " +
                passage_text(passage_value(entry, "target"), "excerpt"),
              )
            }),
            @html.h4("Apply · verify scope and effective dates"),
            ..uses.map(entry => {
              @html.p(
                passage_text(entry, "scope") +
                " → " +
                passage_text(passage_value(entry, "target"), "excerpt"),
              )
            }),
            @html.h4("Research · inspect disagreement and assumptions"),
            ..uses.map(entry => {
              @html.p(
                passage_text(passage_value(entry, "source"), "excerpt") +
                " · " +
                passage_text(entry, "relation") +
                " · " +
                passage_text(entry, "kind") +
                " · " +
                passage_text(entry, "scope"),
              )
            }),
          ],
        ),
      )
    }
  }
  if response is { "suggested_header": String(header), .. } {
    children.push(
      wiki_review_text("Suggested metadata · preview only", header),
    )
    children.push(
      wiki_review_text(
        "Retained source binding",
        passage_value(response, "raw_binding").stringify(),
      ),
    )
  }
  if response is { "current": Array(entries), .. } {
    children.push(
      @html.h4("Current citations · " + entries.length().to_string()),
    )
    for entry in entries {
      children.push(passage_card(emit, entry, passage_text(entry, "action")))
    }
  }
  if response is { "events": Array(events), .. } {
    let history = [
      for event in events => {
        let entry = passage_value(event, "entry")
        passage_card(
          emit,
          entry,
          passage_text(entry, "action") +
          " · " +
          passage_text(event, "timestamp"),
          selectable=false,
        )
      }
    ]
    children.push(
      @html.details([@html.summary("Earlier wording and reasons"), ..history]),
    )
  }
  @html.div(style=["display:grid", "gap:12px"], children)
}

///|
fn passage_panel(
  emit : @rabbita.Emit[WikiReviewMsg],
  state : PassagePanel,
) -> @rabbita.Html {
  let button = fn(label : String, action : PassageAction) {
    @html.button(
      class="moonbook-secondary-action",
      disabled=state.pending,
      on_click=emit(Passage(action)),
      label,
    )
  }
  if !state.expanded {
    return button("Review a source change or cite a passage", TogglePanel)
  }
  let field = fn(key : String, label : String) {
    @html.label(style=["display:grid", "gap:5px"], [
      @html.span(label),
      @html.textarea(
        value=state.fields.get(key).unwrap_or(""),
        disabled=state.pending,
        on_input=value => emit(Passage(EditField(key, value))),
        style=[
          "box-sizing:border-box", "width:100%", "min-height:56px", "font:inherit",
          "padding:8px",
        ],
        "",
      ),
    ])
  }
  let pick = fn(key : String, options : Array[String]) {
    @html.div(
      style=["display:flex", "gap:6px", "flex-wrap:wrap"],
      [
        ..options.map(value => {
          button(
            (if state.fields.get(key) == Some(value) { "✓ " } else { "" }) +
            value,
            EditField(key, value),
          )
        }),
      ],
    )
  }
  let wrap = ["display:flex", "flex-wrap:wrap", "gap:8px"]
  @html.section(
    id="passage-review",
    style=[
      "display:grid", "gap:12px", "padding:16px", "border:1px solid #94a3b8", "border-radius:12px",
      "min-width:0",
    ],
    [
      @html.h3("Review a source change"),
      @html.p(
        "Use inspected pages from Search or enter Book paths such as wiki/sources/policy.md. Citations and reasons stay in this Book. Revised page text may be published.",
      ),
      @html.div(style=wrap, [
        button("Show citations and history", Preview("history")),
        button("Check history and baseline", Preview("checks")),
        button("Close", TogglePanel),
      ]),
      field("source", "Source page"),
      field("edition", "New edition for comparison"),
      @html.div(style=wrap, [
        button("Compare and find uses", Preview("impact")),
        button("Inspect metadata", Preview("metadata")),
      ]),
      @html.details([
        @html.summary("Cite a passage"),
        field("excerpt", "Exact source text or captured selection"),
        field("target", "Page using this evidence"),
        field("sentence", "Exact target wording or captured selection"),
        field("scope", "Scope and effective dates"),
        @html.p("Statement kind"),
        pick("kind", [
          "assertion", "calculation", "inference", "assumption", "question",
        ]),
        @html.p("How the source relates to this statement"),
        pick("relation", ["supports", "contradicts", "assumes"]),
        @html.p("Who edits the target page?"),
        pick("owner", ["local", "external"]),
        button("Preview citation", Preview("cite")),
      ]),
      if state.fields.get("id") is Some(_) {
        @html.div(style=["display:grid", "gap:8px"], [
          @html.strong(
            "Decision for " + state.fields.get("target").unwrap_or(""),
          ),
          @html.p(
            state.fields.get("sentence").unwrap_or("") +
            " · " +
            state.fields.get("scope").unwrap_or(""),
          ),
          field("new_excerpt", "Exact passage in the new edition"),
          field(
            "replacement", "Replacement wording, or exact current target wording for repair",
          ),
          field("reason", "Reason or observed outcome"),
          @html.div(style=wrap, [
            button("Keep with reason", Preview("keep")),
            button("Revise wording", Preview("revise")),
            button("Leave open", Preview("defer")),
            button("Propose to owner", Preview("propose")),
            button("Verify returned page", Preview("confirm")),
            button("Record outcome", Preview("outcome")),
            button("Reattach to current wording", Preview("repair")),
            button("Retire citation", Preview("retire")),
          ]),
        ])
      } else {
        @html.p("Select a use from the comparison or history to review it.")
      },
      if state.pending {
        wiki_review_notice("Checking the current Book…")
      } else {
        @html.div("")
      },
      match state.error {
        Some(error) => wiki_review_notice(error, error=true)
        None => @html.div("")
      },
      passage_results(emit, state),
    ],
  )
}

///|
extern "js" fn watch_time(ms : String) -> String =
  #| ms => new Date(Number(ms)).toLocaleString()
