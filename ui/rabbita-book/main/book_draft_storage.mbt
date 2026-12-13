///|
/// Only a version and user-authored summary are stored. The opaque key scopes
/// text to a Book and exact record/decision; it is not an authority source.
fn book_summary_storage(
  operation : String,
  key : String,
  summary : String,
) -> String {
  @bridges.book_summary_storage(
    @js.Value::cast_from(operation),
    @js.Value::cast_from(key),
    @js.Value::cast_from(summary),
  ).cast()
}

///|
fn book_summary_storage_result(raw : String) -> Result[String?, String] {
  try @json.parse(raw) catch {
    _ => Err("Browser storage returned an unreadable response.")
  } noraise {
    { "error": String(error), .. } => Err(error)
    { "error": Null, "value": String(value), .. } => Ok(Some(value))
    { "error": Null, "value": Null, .. } => Ok(None)
    _ => Err("Browser storage returned an unsupported response.")
  }
}

///|
fn book_summary_storage_cmd(
  emit : @rabbita.Emit[Msg],
  request : Int32,
  operation : String,
  key : String,
  summary : String,
) -> @rabbita.Cmd {
  @cmd.custom_cmd(scheduler => {
    let result = book_summary_storage_result(
      book_summary_storage(operation, key, summary),
    )
    @cmd.Scheduler::add(
      scheduler,
      emit(DraftRecovery(StorageFinished(request, key, operation, result))),
    )
  })
}
