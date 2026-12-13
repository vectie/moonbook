///|
/// Local comparative reuse controller. Inputs are operator-supplied outputs, not
/// model runs. The existing host rechecks exact lesson currentness on selection.
fn lesson_comparison_transition_json(text : String) -> String {
  @bridges.lesson_comparison_transition_json(@js.Value::cast_from(text)).cast()
}

///|
fn initial_lesson_comparison() -> Json {
  {
    "revision": 0,
    "query": Json::null(),
    "input": "",
    "checks": "",
    "entries": [],
    "preview": Json::null(),
  }
}

///|
fn lesson_comparison_context(state : OutcomeLessonWorkspace) -> Json {
  match (lesson_ui_payload(state, "retrieve"), state.result) {
    (Ok(query), Some(result)) => { "query": query, "retrieval": result }
    _ => Json::null()
  }
}

///|
fn lesson_comparison_transition(
  state : OutcomeLessonWorkspace,
  action : Json,
) -> Json {
  let request : Json = {
    "state": state.comparison,
    "context": lesson_comparison_context(state),
    "action": action,
    "pending": state.pending,
  }
  @json.parse(lesson_comparison_transition_json(request.stringify())) catch {
    _ =>
      {
        "state": state.comparison,
        "error": "Comparison could not be read. Clear it and try again.",
      }
  }
}

///|
fn lesson_comparison_action(
  state : OutcomeLessonWorkspace,
  kind : String,
  reference~ : Json = Json::null(),
  field~ : String = "",
  value~ : String = "",
) -> Json {
  {
    "kind": kind,
    "expected_revision": lesson_task_field(state.comparison, "revision"),
    "reference": reference,
    "field": field,
    "value": value,
  }
}

///|
fn lesson_comparison_update(
  emit : @rabbita.Emit[Msg],
  model : Model,
  action : Json,
) -> (@rabbita.Cmd, Model) {
  let result = lesson_comparison_transition(model.outcome_lessons, action)
  if result is { "error": String(error), .. } {
    return (
      @rabbita.none,
      { ..model, outcome_lessons: { ..model.outcome_lessons, notice: error, }, },
    )
  }
  if result is { "selection": reference, .. } {
    let reference : BookkeeperRecordReference = @json.from_json(reference) catch {
      _ => return (@rabbita.none, model)
    }
    // Keep destination confirmation, exact host revalidation, bounded wire and
    // Proj acknowledgement in the existing selection path. Comparison data is
    // intentionally not exported as accepted knowledge or evaluation evidence.
    return task_guidance_update(emit, model, Use(reference))
  }
  (
    @rabbita.none,
    {
      ..model,
      outcome_lessons: {
        ..model.outcome_lessons,
        comparison: lesson_task_field(result, "state"),
        notice: "",
      },
    },
  )
}
