///|
fn lesson_practice_csv_bridge(
  session : String,
  input : String,
  template : Bool,
) -> String {
  @bridges.lesson_practice_csv_bridge(
    @js.Value::cast_from(session),
    @js.Value::cast_from(input),
    @js.Value::cast_from(template),
  ).cast()
}

///|
fn lesson_practice_csv_preview(
  session : LessonPracticeSession,
  input : String,
) -> Result[LessonPracticeSession, String] {
  let result = @json.parse(
    lesson_practice_csv_bridge(
      ToJson::to_json(session).stringify(),
      input,
      false,
    ),
  ) catch {
    _ => return Err("Could not read the CSV preview.")
  }
  match result {
    { "error": String(error), .. } => Err(error)
    { "workbook": workbook, .. } => lesson_practice_decode(workbook.stringify())
    _ => Err("No practice workbook was produced.")
  }
}
