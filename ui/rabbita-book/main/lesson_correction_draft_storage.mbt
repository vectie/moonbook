///|
/// Explicit browser-local authoring only. Recovered text never supplies review
/// authority, request identities, staged state, or an evaluation result.
fn lesson_correction_draft_storage_json(text : String) -> String {
  @bridges.lesson_correction_draft_storage_json(
    @js.Value::cast_from(text),
    @js.globalThis,
  ).cast()
}
