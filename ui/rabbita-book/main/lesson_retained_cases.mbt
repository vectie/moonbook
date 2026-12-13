///|
/// Read-only extraction from the exact accepted-current record already bound by
/// history. Recomputes stored literal results; no new evidence or review is made.
fn lesson_retained_cases_json(text : String) -> String {
  @bridges.lesson_retained_cases_json(@js.Value::cast_from(text)).cast()
}

///|
fn lesson_retained_cases(context : Json) -> Json {
  @json.parse(lesson_retained_cases_json(context.stringify())) catch {
    _ =>
      {
        "items": [],
        "unavailable": [],
        "notice": "Retained examples could not be read.",
      }
  }
}
