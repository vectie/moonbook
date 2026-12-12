///|
fn question_panel(
  emit : @rabbita.Emit[Msg],
  state : QuestionPanel,
  search : BookSearchState,
) -> @rabbita.Html {
  let send = emit.map(action => WikiReview(Question(action)))
  let button = fn(label : String, action : QuestionMsg) {
    @html.button(
      class="moonbook-secondary-action",
      disabled=state.busy,
      on_click=send(action),
      label,
    )
  }
  let snapshot = passage_value(state.record, "snapshot")
  let id = passage_text(state.record, "id")
  let actions = [button("Browse saved questions", Browse)]
  if search.result is Some(result) &&
    !search.pending &&
    search.draft == result.question {
    actions.push(button("Save this result privately", Remember(result)))
  }
  let sections = [
    @html.h2(style=["margin:0", "font-size:22px"], "Saved questions"),
    @html.p(
      style=muted_text_style() + ["margin:0"],
      "Keep a snapshot in this local Book. Saving leaves sources and reviews untouched. A new selection replaces the open draft.",
    ),
    @html.div(style=["display:flex", "gap:8px", "flex-wrap:wrap"], actions),
  ]
  if state.busy {
    sections.push(wiki_review_notice("Checking this Book…"))
  }
  if state.error is Some(error) {
    sections.push(wiki_review_notice(error, error=true))
  }
  if state.response is { "items": Array(items), .. } {
    if items.is_empty() {
      sections.push(@html.p("No saved questions in this Book."))
    }
    for item in items {
      sections.push(
        button(
          passage_text(item, "question") +
          " · " +
          watch_time(passage_text(item, "captured_at")),
          Recheck(passage_text(item, "id")),
        ),
      )
    }
  }
  sections.append(version_cards(state.response))
  if id != "" {
    sections.push(
      @html.h3(
        style=["margin:0", "overflow-wrap:anywhere"],
        passage_text(snapshot, "question"),
      ),
    )
    sections.push(
      @html.small(
        "Saved " +
        watch_time(passage_text(snapshot, "captured_at")) +
        " · page " +
        (if snapshot is { "page": Number(p, ..), .. } {
          (p.to_int() + 1).to_string()
        } else {
          "1"
        }),
      ),
    )
    sections.push(button("Recheck against the current book", Recheck(id)))
    if state.record is { "now": String(current), .. } {
      let changes = passage_rows(state.record, "changed").map(row => {
        if row is String(page) {
          page
        } else {
          ""
        }
      })
      sections.push(
        wiki_review_notice(
          (if changes.is_empty() {
            "Captured pages match."
          } else {
            "Changed or unavailable · " + changes.join(", ")
          }) +
          (if state.record is { "decisions_changed": True, .. } {
            " Decision context changed."
          } else {
            " Decision context matches."
          }),
        ),
      )
      sections.push(
        @html.div(
          style=[
            "display:grid", "gap:12px", "grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))",
          ],
          [
            wiki_review_text("At capture", passage_text(snapshot, "answer")),
            wiki_review_text("Current reading", current),
          ],
        ),
      )
    } else {
      sections.push(
        @html.details([
          @html.summary("Read the saved snapshot"),
          wiki_review_text("At capture", passage_text(snapshot, "answer")),
        ]),
      )
    }
    sections.append(question_matches(state, button))
    sections.append(decision_tools(emit, state, button))
    let brief = question_brief(snapshot)
    if brief != "" {
      if state.record is { "attention_required": True, .. } {
        sections.push(
          wiki_review_notice(
            "Review the changes above before sharing. This download keeps the historical answer.",
          ),
        )
      }
      sections.push(
        @html.details([
          @html.summary("Share the dated decision snapshot"),
          wiki_review_text("Review before sharing", brief),
          @html.button(
            class="moonbook-secondary-action",
            on_click=@cmd.custom_cmd(_ => download_decision_text(brief)),
            "Download this snapshot as text",
          ),
        ]),
      )
    }
    if passage_value(snapshot, "revisions") is Object(paths) &&
      !paths.is_empty() {
      let pages = paths.keys().to_array()
      pages.sort()
      let form = [
        @html.strong("Propose an answer for local review"),
        @html.p(
          "Choose supporting pages and write the wording others may read. Approval adds this answer to the overview and Keeper memory.",
        ),
        question_field(
          emit, state, "public_question", "Public question (blank uses the saved question above)",
        ),
        ..if state.fields.get("previous").unwrap_or("") != "" {
          [
            @html.strong("How does this relate to the selected answer?"),
            ..[
              ("revise", "Replace it"),
              ("coexist", "Keep both under different conditions"),
              ("unresolved", "Leave the relationship unresolved"),
            ].map(pair => {
              button(
                (if state.fields.get("relationship") == Some(pair.0) {
                  "✓ "
                } else {
                  ""
                }) +
                pair.1,
                Draft("relationship", pair.0),
              )
            }),
          ]
        } else {
          []
        },
        ..pages.map(page => {
          button(
            (if state.citations.contains(page) { "✓ " } else { "+ " }) + page,
            Cite(page),
          )
        }),
        ..state.citations.map(page => {
          question_field(
            emit,
            state,
            "quote_" + page,
            "Exact passage from " +
            page +
            " (blank suggests a passage in preview)",
          )
        }),
        ..[
          ("conclusion", "What can we conclude?"),
          ("scope", "When does it apply?"),
          ("uncertainty", "What remains uncertain?"),
          ("next_check", "Which evidence would change the answer?"),
        ].map(pair => question_field(emit, state, pair.0, pair.1)),
        button("Preview answer and evidence", Propose("")),
      ]
      if state.response
        is { "preview": String(text), "expected_digest": String(token), .. } {
        form.push(wiki_review_text("Proposed review", text))
        form.push(button("Submit this proposal for review", Propose(token)))
      }
      if state.response is { "review_id": String(review), .. } {
        form.push(
          wiki_review_notice(
            "Proposal recorded. Inspect it in the Book review queue.",
          ),
        )
        form.push(
          @html.button(
            class="moonbook-secondary-action",
            on_click=emit(WikiReview(InspectDecision(review))),
            "Inspect this proposal",
          ),
        )
      }
      sections.push(
        @html.section(
          style=[
            "display:grid", "gap:10px", "border-top:1px solid #cbd5e1", "padding-top:14px",
          ],
          form,
        ),
      )
    } else {
      sections.push(
        wiki_review_notice(
          "This question has no captured evidence. Search again when more material is available.",
        ),
      )
    }
  }
  @html.section(
    id="saved-questions",
    style=panel_style() +
      [
        "padding:20px", "display:grid", "gap:12px", "min-width:0", "overflow-wrap:anywhere",
      ],
    sections,
  )
}

///|
extern "js" fn download_decision_text(text : String) -> Unit =
  #| text => {
  #|   const url = URL.createObjectURL(new Blob([text], {type:"text/plain;charset=utf-8"}));
  #|   const a = document.createElement("a");
  #|   a.href=url; a.download="moonbook-decision.txt";
  #|   document.body.appendChild(a);
  #|   try { a.click() } finally { a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000) }
  #| }
