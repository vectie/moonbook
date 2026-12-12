///|
#derive(Debug)
struct QuestionPanel {
  sequence : Int32
  busy : Bool
  record : Json
  response : Json
  fields : Map[String, String]
  citations : Array[String]
  error : String?
}

///|
#derive(Debug)
enum QuestionMsg {
  Remember(BookSearchResult)
  Browse
  Recheck(String)
  History(String)
  Candidate(String, Json)
  Compare(String, String)
  Draft(String, String)
  Cite(String)
  Propose(String)
  Answered(Int32, Result[Json, String])
}

///|
fn question_initial() -> QuestionPanel {
  {
    sequence: 0,
    busy: false,
    record: Json::null(),
    response: Json::null(),
    fields: Map([]),
    citations: [],
    error: None,
  }
}

///|
fn question_reduce(
  state : QuestionPanel,
  msg : QuestionMsg,
) -> (QuestionPanel, Array[WikiReviewEffect]) {
  if msg is Answered(sequence, result) {
    if !state.busy || state.sequence != sequence {
      return (state, [])
    }
    let next = { ..state, busy: false, }
    return match result {
      Err(error) => ({ ..next, error: Some(error), }, [])
      Ok(response) if response is { "recorded": String(_), .. } =>
        question_reduce(next, Recheck(passage_text(state.record, "id")))
      Ok(response) if response
        is { "selected": Object(_), "snapshot": Object(_), .. } => {
        let item = passage_value(response, "selected")
        let page = passage_text(item, "page")
        let fresh = {
          ..question_initial(),
          sequence,
          record: response,
          citations: [page],
        }
        fresh.fields["previous"] = passage_text(item, "review_id")
        fresh.fields["quote_" + page] = passage_text(item, "quote")
        (fresh, [])
      }
      Ok(response) if response is { "saved": True, "outcomes": Array(data), .. } => {
        let key = state.fields.get("previous").unwrap_or("")
        let others = passage_rows(state.record, "outcomes").filter(row => {
          passage_text(row, "review_id") != key
        })
        if state.record is Object(fields) {
          let record = fields.copy()
          record["outcomes"] = Json::array(data + others)
          return ({ ..next, record: Json::object(record), response, }, [])
        }
        ({ ..next, response, }, [])
      }
      Ok(response) if response is { "snapshot": Object(_), .. } =>
        if passage_text(state.record, "id") == passage_text(response, "id") {
          ({ ..next, record: response, }, [])
        } else {
          ({ ..question_initial(), sequence, record: response, }, [])
        }
      Ok(response) => ({ ..next, response, }, [])
    }
  }
  if state.busy {
    return (state, [])
  }
  let next = { ..state, error: None, response: Json::null(), }
  let body : Json = match msg {
    Browse => { "operation": "list" }
    History(key) => { "operation": "history", "review_id": key }
    Candidate(op, row) =>
      {
        "operation": op,
        "review_id": passage_text(row, "review_id"),
        "candidate": passage_text(row, "candidate"),
      }
    Compare(op, token) => {
      if token != "" &&
        (
          token != passage_text(state.response, "expected_digest") ||
          !(state.response is { "preview": Object(_), .. })
        ) {
        return (state, [])
      }
      let fields : Map[String, Json] = Map([])
      for
        key in [
          "base", "rate", "alternative", "alternative_rate", "assumption", "observed_count",
          "observed", "observation",
        ] {
        fields[key] = Json::string(state.fields.get(key).unwrap_or(""))
      }
      fields["operation"] = Json::string(op)
      fields["review_id"] = Json::string(
        state.fields.get("previous").unwrap_or(""),
      )
      fields["expected_digest"] = Json::string(token)
      Json::object(fields)
    }
    Recheck(id) => { "operation": "recheck", "id": id }
    Remember(result) =>
      {
        "operation": "save",
        "question": result.question,
        "page": result.paging.map(p => p.page.to_string()).unwrap_or("0"),
        "brief": result.brief,
        "decisions": result.decisions.unwrap_or([]),
      }
    Draft(key, text) => {
      let fields = state.fields.copy()
      if key == "previous" {
        fields.remove("relationship")
      }
      fields[key] = text
      return ({ ..next, fields, }, [])
    }
    Cite(page) => {
      let citations = state.citations.filter(p => p != page)
      if !state.citations.contains(page) {
        citations.push(page)
      }
      return ({ ..next, citations, }, [])
    }
    Propose(token) => {
      if token != "" && token != passage_text(state.response, "expected_digest") {
        return (state, [])
      }
      let fields : Map[String, Json] = Map([])
      for
        key in [
          "public_question", "conclusion", "scope", "uncertainty", "next_check",
          "previous", "relationship",
        ] {
        fields[key] = Json::string(state.fields.get(key).unwrap_or(""))
      }
      let quotes : Map[String, Json] = Map([])
      for page in state.citations {
        if state.fields.get("quote_" + page) is Some(value) {
          quotes[page] = Json::string(value)
        }
      }
      fields["quotes"] = Json::object(quotes)
      fields["id"] = Json::string(passage_text(state.record, "id"))
      fields["operation"] = Json::string("propose")
      fields["citations"] = ToJson::to_json(state.citations)
      fields["expected_digest"] = Json::string(token)
      Json::object(fields)
    }
    Answered(_, _) => return (state, [])
  }
  let sequence = state.sequence + 1
  ({ ..next, sequence, busy: true, }, [QuestionRequest(sequence, body)])
}

///|
/// The shareable copy deliberately selects decision fields. No operator
/// record, passage note, draft, review rationale or full query is serialized.
fn question_brief(snapshot : Json) -> String {
  let lines = [
    "MoonBook · Decision snapshot",
    watch_time(passage_text(snapshot, "captured_at")),
    "Public decisions at capture",
  ]
  for item in passage_rows(snapshot, "decisions") {
    let summary = if passage_text(item, "capture") != "" {
      passage_text(item, "summary")
    } else {
      passage_text(item, "public_summary")
    }
    if summary != "" {
      lines.push(
        passage_text(item, "status") +
        " · " +
        (if passage_text(item, "public_question") != "" {
          passage_text(item, "public_question") + "\n"
        } else {
          ""
        }) +
        summary +
        "\nReview · " +
        passage_text(item, "review_id"),
      )
    }
  }
  if lines.length() == 3 {
    return ""
  }
  lines.push(
    "Captured at the time shown. Recheck the cited evidence before reuse.",
  )
  lines.join("\n\n")
}
