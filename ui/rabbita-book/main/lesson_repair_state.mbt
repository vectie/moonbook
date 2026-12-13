///|
/// Scope repair is an operator proposal, never a factual finding or acceptance.
fn lesson_repair_plan_json(text : String) -> String {
  @bridges.lesson_repair_plan_json(@js.Value::cast_from(text)).cast()
}

///|
fn lesson_repair_context(state : OutcomeLessonWorkspace) -> Json {
  guard state.history.data is Some(data) &&
    lesson_history_selected_accepted(state.history) is Some(record) &&
    lesson_record_value(record) is Some(lesson) else {
    return Json::null()
  }
  {
    "eligible": !state.pending &&
    state.history.change is None &&
    data.current == Some(record.record) &&
    lesson_history_can_revise(state.history),
    "binding": {
      "record": ToJson::to_json(record),
      "current": lesson_nullable_reference_json(data.current),
      "head": lesson_nullable_reference_json(data.head),
      "reviews": Json(data.accepted_reviews),
      "request": state.request,
    },
    "lesson": lesson,
    "reference": ToJson::to_json(record.record),
    "versions": Json(data.versions.map(v => v.lesson.record.record_version)),
  }
}

///|
fn lesson_repair_plan(state : OutcomeLessonWorkspace) -> Json {
  let request : Json = {
    "draft": state.repair,
    "context": lesson_repair_context(state),
  }
  @json.parse(lesson_repair_plan_json(request.stringify())) catch {
    _ => { "error": "The failure case could not be read." }
  }
}

///|
fn lesson_repair_update(
  model : Model,
  action : String,
  key : String,
  value : String,
) -> (@rabbita.Cmd, Model) {
  let state = model.outcome_lessons
  if state.pending {
    return (@rabbita.none, model)
  }
  let next = if action == "discard" {
    { ..state, repair: Json::null(), }
  } else if action == "begin" {
    let context = lesson_repair_context(state)
    if lesson_task_field(context, "eligible") != Json::boolean(true) ||
      state.repair != Json::null() {
      return (@rabbita.none, model)
    }
    {
      ..state,
      repair: {
        "binding": lesson_task_field(context, "binding"),
        "fields": {},
        "preview": Json::null(),
      },
    }
  } else if action == "edit" {
    guard state.repair is Object(draft) else { return (@rabbita.none, model) }
    guard lesson_task_field(state.repair, "fields") is Object(fields) else {
      return (@rabbita.none, model)
    }
    let fields = fields.copy()
    fields[key] = Json::string(value)
    let draft = draft.copy()
    draft["fields"] = Json::object(fields)
    draft["preview"] = Json::null()
    { ..state, repair: Json::object(draft), }
  } else if action == "preview" || action == "stage" {
    let plan = lesson_repair_plan(state)
    if plan is { "error": String(error), .. } {
      return (
        @rabbita.none,
        { ..model, outcome_lessons: { ..state, notice: error, }, },
      )
    }
    guard state.repair is Object(draft) else { return (@rabbita.none, model) }
    if action == "preview" {
      let draft = draft.copy()
      draft["preview"] = plan
      {
        ..state,
        repair: Json::object(draft),
        notice: "Preview ready. Inspect the narrower scope before staging a revision.",
      }
    } else {
      if lesson_task_field(state.repair, "preview") != plan {
        return (
          @rabbita.none,
          {
            ..model,
            outcome_lessons: {
              ..state,
              notice: "Preview this exact failure case before staging it.",
            },
          },
        )
      }
      let history = lesson_history_begin(
        state.history,
        "revise",
        bookkeeper_nonce(),
        bookkeeper_unix_seconds(),
      )
      guard history.change is Some(change) else {
        return (@rabbita.none, model)
      }
      let fields = change.fields.copy()
      for key in ["invalidation", "version", "reason"] {
        fields[key] = lesson_task_text(plan, key)
      }
      {
        ..state,
        history: { ..history, change: Some({ ..change, fields, }), },
        repair: Json::null(),
        notice: "Narrowed revision staged below. Review and save it through the existing named-human review workflow; current guidance is unchanged.",
      }
    }
  } else {
    state
  }
  (@rabbita.none, { ..model, outcome_lessons: next, })
}
