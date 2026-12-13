///|
/// This production preview runs literal checks on supplied text only. The Book
/// host independently recomputes them before immutable journal admission.
fn lesson_rehearsal_preview_json(text : String) -> String {
  @bridges.lesson_rehearsal_preview_json(@js.Value::cast_from(text)).cast()
}

///|
fn lesson_rehearsal_request(
  state : OutcomeLessonWorkspace,
) -> Result[Json, String] {
  let lesson = match lesson_ui_payload(state, "prepare") {
    Ok(value) => value
    Err(error) => return Err(error)
  }
  let checks = lesson_field(state, "rehearsal-checks")
    .split("\n")
    .map(line => line.trim().to_owned())
    .filter(line => !line.is_empty())
    .to_array()
  Ok({
    "contract_version": "moonbook.outcome-lesson-rehearsal.v1",
    "lesson": lesson,
    "example_input": lesson_field(state, "rehearsal-input"),
    "baseline_output": lesson_field(state, "rehearsal-baseline"),
    "corrected_output": lesson_field(state, "rehearsal-corrected"),
    "required_text": Json(checks),
  })
}

///|
fn lesson_rehearsal_try(
  state : OutcomeLessonWorkspace,
) -> OutcomeLessonWorkspace {
  if state.pending {
    return state
  }
  let request = match lesson_rehearsal_request(state) {
    Ok(value) => value
    Err(error) =>
      return {
        ..state,
        notice: error,
        rehearsal_request: None,
        rehearsal_result: None,
      }
  }
  let result = @json.parse(lesson_rehearsal_preview_json(request.stringify())) catch {
    _ =>
      return {
        ..state,
        notice: "Rehearsal preview could not be read.",
        rehearsal_request: None,
        rehearsal_result: None,
      }
  }
  if result is { "error": String(error), .. } {
    return {
      ..state,
      notice: error,
      rehearsal_request: None,
      rehearsal_result: None,
    }
  }
  {
    ..state,
    rehearsal_request: Some(request),
    rehearsal_result: Some(result),
    notice: "Rehearsal compared supplied outputs on literal checks. No model was run. Inspect each check before saving for human review.",
  }
}

///|
fn lesson_rehearsal_save_payload(
  state : OutcomeLessonWorkspace,
) -> Result[Json, String] {
  let current = match lesson_rehearsal_request(state) {
    Ok(value) => value
    Err(error) => return Err(error)
  }
  if state.rehearsal_request != Some(current) ||
    !(state.rehearsal_result
    is Some(
      {
        "improved": true,
        "model_executed": false,
        "activation_authorized": false,
        ..
      },
    )) {
    return Err(
      "Run the same-example rehearsal for this exact draft first. Every corrected-output check must pass and at least one baseline check must fail.",
    )
  }
  Ok(current)
}

///|
fn lesson_rehearsal_has_inputs(state : OutcomeLessonWorkspace) -> Bool {
  [
    "rehearsal-input", "rehearsal-baseline", "rehearsal-corrected", "rehearsal-checks",
  ].any(key => !lesson_field(state, key).is_empty())
}

///|
fn lesson_rehearsal_clear(
  state : OutcomeLessonWorkspace,
) -> OutcomeLessonWorkspace {
  if state.pending {
    return state
  }
  let fields = state.fields.copy()
  for
    key in [
      "rehearsal-input", "rehearsal-baseline", "rehearsal-corrected", "rehearsal-checks",
    ] {
    fields[key] = ""
  }
  {
    ..state,
    fields,
    rehearsal_request: None,
    rehearsal_result: None,
    notice: "Rehearsal cleared. Your lesson guidance and scope are unchanged.",
  }
}
