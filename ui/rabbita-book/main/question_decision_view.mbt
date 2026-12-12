///|
fn question_field(
  emit : @rabbita.Emit[Msg],
  state : QuestionPanel,
  key : String,
  label : String,
) -> @rabbita.Html {
  @html.label([
    @html.span(label),
    @html.textarea(
      value=state.fields.get(key).unwrap_or(""),
      disabled=state.busy,
      on_input=value => emit(WikiReview(Question(Draft(key, value)))),
      rows=2,
      style=[
        "width:100%", "box-sizing:border-box", "font:inherit", "padding:8px",
      ],
      "",
    ),
  ])
}

///|
fn scenario_text(plan : Json) -> String {
  passage_text(plan, "assumption") +
  "\n" +
  passage_value(plan, "base").stringify() +
  " × " +
  passage_value(plan, "rate").stringify() +
  " = " +
  passage_text(plan, "before") +
  "\n" +
  passage_value(plan, "alternative").stringify() +
  " × " +
  passage_value(plan, "alternative_rate").stringify() +
  " = " +
  passage_text(plan, "after") +
  "\nChange · " +
  passage_text(plan, "difference")
}

///|
fn observation_text(row : Json) -> String {
  scenario_text(passage_value(row, "scenario")) +
  "\nObserved · " +
  passage_value(row, "observed_count").stringify() +
  " units, " +
  passage_value(row, "observed").stringify() +
  " total" +
  "\nDifference from alternative · " +
  passage_text(row, "difference") +
  "\n" +
  passage_text(row, "observation")
}

///|
fn version_cards(response : Json) -> Array[@rabbita.Html] {
  let cards = []
  for row in passage_rows(response, "versions") {
    let label = if row is { "superseded": True, .. } {
      "Earlier answer"
    } else {
      "Current answer"
    }
    let resolution = passage_text(row, "resolution")
    let date = if resolution.split(" at ").to_array() is [_, stamp] &&
      stamp.length() >= 12 {
      watch_time(stamp.to_owned())
    } else {
      resolution
    }
    cards.push(
      @html.article(
        style=["border-left:3px solid #94a3b8", "padding-left:12px"],
        [
          wiki_review_text(
            label + " · " + date,
            passage_text(row, "question") + "\n" + passage_text(row, "answer"),
          ),
          @html.details([
            @html.summary(
              "Evidence and relationship · " +
              passage_text(row, "relationship"),
            ),
            wiki_review_text(
              passage_text(row, "review_id"),
              passage_text(row, "evidence"),
            ),
          ]),
          ..passage_rows(row, "outcomes").map(observation => {
            wiki_review_text(
              "Private observation · " +
              watch_time(passage_text(observation, "time")),
              observation_text(observation),
            )
          }),
        ],
      ),
    )
  }
  cards
}

///|
fn question_matches(
  state : QuestionPanel,
  button : (String, QuestionMsg) -> @rabbita.Html,
) -> Array[@rabbita.Html] {
  let parts = []
  if state.record is { "last_watch": Object(_), .. } {
    let watch = passage_value(state.record, "last_watch")
    parts.push(
      @html.small(
        "Last book watch · " +
        watch_time(passage_text(watch, "time")) +
        " · " +
        passage_text(watch, "decision"),
      ),
    )
  }
  let matches = passage_rows(state.record, "candidates")
  if !matches.is_empty() {
    parts.push(
      @html.strong("Evidence to reconsider · " + matches.length().to_string()),
    )
    parts.push(
      @html.small(
        "These passages share words with a next check. Verify dates, scope and exceptions before drawing a conclusion.",
      ),
    )
  }
  for item in matches {
    let terms = passage_rows(item, "matched").map(v => {
      if v is String(word) {
        word
      } else {
        ""
      }
    })
    parts.push(
      @html.article(
        style=["background:#fff3cf", "padding:14px", "border-radius:10px"],
        [
          wiki_review_text(
            passage_text(item, "kind") + " · " + passage_text(item, "state"),
            passage_text(item, "check"),
          ),
          wiki_review_text(
            passage_text(item, "page") + " · " + passage_text(item, "change"),
            passage_text(item, "quote"),
          ),
          @html.p("Matched · " + terms.join(", ")),
          button("Save with this passage", Candidate("follow", item)),
          button("Investigate further", Candidate("investigate", item)),
          button("Dismiss this match", Candidate("dismiss", item)),
        ],
      ),
    )
  }
  parts
}

///|
fn decision_tools(
  emit : @rabbita.Emit[Msg],
  state : QuestionPanel,
  button : (String, QuestionMsg) -> @rabbita.Html,
) -> Array[@rabbita.Html] {
  let record = state.record
  let parts = []
  let selected = state.fields.get("previous").unwrap_or("")
  let active = if record is { "current_decisions": Array(_), .. } {
    passage_rows(record, "current_decisions")
  } else {
    passage_rows(passage_value(record, "snapshot"), "decisions")
  }
  let choices = active.filter(row => passage_text(row, "capture") != "")
  let related = passage_rows(record, "related")
  if choices.is_empty() && related.is_empty() {
    return parts
  }
  parts.push(@html.strong("Choose a reviewed answer to compare or update"))
  for row in choices + related {
    let key = passage_text(row, "review_id")
    let label = if passage_text(row, "capture") == "" {
      "Possibly related · " + passage_text(row, "question")
    } else {
      "Reviewed guidance"
    }
    parts.push(
      @html.div([
        wiki_review_text(label, passage_text(row, "summary")),
        button("Compare versions", History(key)),
        if key == selected {
          button("Clear selection", Draft("previous", ""))
        } else {
          button("Use this answer", Draft("previous", key))
        },
      ]),
    )
    for event in passage_rows(record, "outcomes") {
      if passage_text(event, "review_id") != key {
        continue
      }
      parts.push(
        wiki_review_text(
          "Private observation · " + watch_time(passage_text(event, "time")),
          observation_text(event),
        ),
      )
      for use_ in passage_rows(passage_value(record, "linked_uses"), key) {
        parts.push(
          @html.button(
            class="moonbook-secondary-action",
            on_click=@cmd.custom_cmd(scheduler => {
              scheduler.add(
                emit(
                  WikiReview(
                    Passage(
                      OutcomeFor(use_, passage_text(event, "observation")),
                    ),
                  ),
                ),
              )
              scroll_to_comparison()
            }),
            "Preview passage outcome for " +
            passage_text(passage_value(use_, "target"), "page"),
          ),
        )
      }
    }
  }
  if selected == "" {
    return parts
  }
  let form = [
    @html.summary("Compare assumptions and record a private outcome"),
    @html.p(
      "Compare count × rate for the chosen answer. Use whole numbers. The comparison leaves the book unchanged.",
    ),
    ..[
      ("assumption", "Assumption and units"),
      ("base", "Starting count"),
      ("rate", "Output per unit"),
      ("alternative", "Alternative count"),
      ("alternative_rate", "Alternative rate (blank keeps the same rate)"),
    ].map(pair => question_field(emit, state, pair.0, pair.1)),
    button("Compare without saving", Compare("scenario", "")),
  ]
  if state.response is { "scenario": Object(_), .. } {
    form.push(
      wiki_review_text(
        "Estimated totals",
        scenario_text(passage_value(state.response, "scenario")),
      ),
    )
  }
  form.push(@html.h4("What happened?"))
  for
    pair in [
      ("observed_count", "Actual count"),
      ("observed", "Actual total"),
      ("observation", "Observation, date and conditions"),
    ] {
    form.push(question_field(emit, state, pair.0, pair.1))
  }
  form.push(button("Preview observation", Compare("outcome", "")))
  if state.response
    is { "preview": Object(_), "expected_digest": String(token), .. } {
    form.push(
      wiki_review_text(
        "Local observation",
        observation_text(passage_value(state.response, "preview")),
      ),
    )
    form.push(button("Save observation privately", Compare("outcome", token)))
  }
  if state.response is { "saved": True, "outcomes": Array(_), .. } {
    form.push(
      wiki_review_notice(
        "Observation saved. The reviewed answer remains unchanged.",
      ),
    )
  }
  parts.push(@html.details(form))
  parts
}
