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
  InspectUse(Json)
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
      Ok(response) =>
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
    EditField(key, value) => {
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
