///|
#derive(Debug)
struct PassagePanel {
  expanded : Bool
  fields : Map[String, String]
  sequence : Int32
  pending : Bool
  token : String
  operation : String
  response : Json
  error : String?
}

///|
#derive(Debug)
enum PassageAction {
  TogglePanel
  EditField(String, String)
  Capture(String, BookSearchPage, Int32, Int32)
  InspectUse(Json)
  CompareUse(Json)
  OutcomeFor(Json, String)
  Preview(String)
  Save(String)
  Received(Int32, Result[Json, String])
}

///|
fn passage_initial() -> PassagePanel {
  {
    expanded: false,
    fields: { "owner": "local", "kind": "assertion", "relation": "supports" },
    sequence: 0,
    pending: false,
    token: "",
    operation: "",
    response: Json::null(),
    error: None,
  }
}

///|
fn passage_value(object : Json, key : String) -> Json {
  match object {
    Object(fields) => fields.get(key).unwrap_or(Json::null())
    _ => Json::null()
  }
}

///|
fn passage_text(object : Json, key : String) -> String {
  match passage_value(object, key) {
    String(s) => s
    _ => ""
  }
}

///|
fn passage_rows(object : Json, key : String) -> Array[Json] {
  match passage_value(object, key) {
    Array(rows) => rows
    _ => []
  }
}

///|
fn passage_reduce(
  state : PassagePanel,
  action : PassageAction,
) -> (PassagePanel, Array[WikiReviewEffect]) {
  if action is TogglePanel {
    return ({ ..state, expanded: !state.expanded, }, [])
  }
  if action is Received(request, result) {
    if request != state.sequence || !state.pending {
      return (state, [])
    }
    let next = { ..state, pending: false, token: "", }
    return match result {
      Err(error) => ({ ..next, error: Some(error), }, [])
      Ok(response) => {
        if state.fields.get("open_comparison") is Some(id) {
          let fields = state.fields.copy()
          fields.remove("open_comparison")
          let ready = { ..next, fields, response, }
          for row in passage_rows(response, "direct") {
            let entry = passage_value(row, "entry")
            if passage_text(entry, "id") == id {
              return passage_reduce(ready, InspectUse(entry))
            }
          }
          return (
            {
              ..ready,
              error: Some("This citation changed. Select a current use below."),
            },
            [],
          )
        }
        (
          {
            ..next,
            response,
            token: passage_text(response, "expected_digest"),
          },
          [],
        )
      }
    }
  }
  if state.pending {
    return (state, [])
  }
  let fields = state.fields.copy()
  let next = {
    ..state,
    expanded: true,
    error: None,
    token: "",
    fields,
    response: Json::null(),
  }
  match action {
    OutcomeFor(entry, note) => {
      let ready = passage_reduce(
          { ..passage_initial(), sequence: state.sequence, },
          InspectUse(entry),
        ).0
      ready.fields["reason"] = note
      passage_reduce(ready, Preview("outcome"))
    }
    CompareUse(item) => {
      let fresh = passage_initial()
      fresh.fields["source"] = passage_text(item, "source")
      fresh.fields["edition"] = passage_text(item, "edition")
      fresh.fields["open_comparison"] = passage_text(item, "id")
      passage_reduce({ ..fresh, sequence: state.sequence, }, Preview("impact"))
    }
    Capture(key, page, start, end) => {
      if start < 0 || end <= start || end > page.content.length() {
        return (
          {
            ..next,
            error: Some("Select the exact words on the inspected page first."),
          },
          [],
        )
      }
      if key == "replacement" &&
        (fields.get("target") != Some(page.citation) || !fields.contains("id")) {
        return (
          {
            ..next,
            error: Some(
              "Select the citation for this target before repairing it.",
            ),
          },
          [],
        )
      }
      if key == "source" || key == "target" {
        fields.remove("id")
      }
      let field = passage_excerpt_field(key)
      if key != "replacement" {
        fields[key] = page.citation
      }
      fields[field] = page.content[start:end].to_owned()
      fields[field + "_offset"] = start.to_string()
      fields[field + "_snapshot"] = page.content
      (
        {
          ..next,
          response: { "captured": fields[field], "page": page.citation },
        },
        [],
      )
    }
    EditField(key, value) => {
      if key.has_prefix("peer_") {
        fields[key] = value
        return ({ ..next, response: state.response, }, [])
      }
      let field = passage_excerpt_field(key)
      fields.remove(field + "_offset")
      fields.remove(field + "_snapshot")
      if key == "source" || key == "target" {
        fields.remove("id")
      }
      fields[key] = value
      (
        {
          ..next,
          response: if state.token != "" ||
            ["source", "target", "edition"].contains(key) {
            Json::null()
          } else {
            state.response
          },
        },
        [],
      )
    }
    InspectUse(entry) => {
      for key in fields.keys().to_array() {
        if key.has_prefix("peer_") {
          fields.remove(key)
        }
      }
      for key in ["excerpt", "new_excerpt", "sentence", "replacement"] {
        fields.remove(key + "_offset")
        fields.remove(key + "_snapshot")
      }
      fields["id"] = passage_text(entry, "id")
      let source = passage_text(passage_value(entry, "source"), "page")
      if fields.get("source") != Some(source) {
        fields.remove("edition")
      }
      fields["source"] = source
      fields["excerpt"] = passage_text(
        passage_value(entry, "source"),
        "excerpt",
      )
      fields["sentence"] = passage_text(
        passage_value(entry, "target"),
        "excerpt",
      )
      for key in ["scope", "kind", "relation", "owner"] {
        fields[key] = passage_text(entry, key)
      }
      fields["target"] = passage_text(passage_value(entry, "target"), "page")
      fields["reason"] = ""
      fields["replacement"] = ""
      fields["new_excerpt"] = ""
      let response : Json = if state.response is { "before": String(page), .. } &&
        page == source {
        state.response
      } else {
        { "selected": entry }
      }
      ({ ..next, response, }, [])
    }
    Preview(_) | Save(_) => {
      if action is Save(token) && (token == "" || token != state.token) {
        return (state, [])
      }
      let operation = if action is Preview(name) {
        name
      } else {
        state.operation
      }
      let body = fields.copy()
      body.remove("open_comparison")
      for key in ["excerpt", "sentence", "replacement", "new_excerpt"] {
        if (operation == "cite" && (key == "excerpt" || key == "sentence")) ||
          (operation == "repair" && key == "replacement") ||
          (
            ["repair", "revise", "keep", "propose"].contains(operation) &&
            key == "new_excerpt"
          ) {
          continue
        }
        body.remove(key + "_snapshot")
        body.remove(key + "_offset")
      }
      body["operation"] = operation
      if action is Save(token) {
        body["expected_digest"] = token
      }
      if operation == "history" {
        body.remove("id")
      }
      let sequence = state.sequence + 1
      (
        { ..next, operation, sequence, pending: true, },
        [PassageRequest(sequence, ToJson::to_json(body))],
      )
    }
    _ => (state, [])
  }
}
