///|
fn lesson_requested_saved_reference() -> String {
  @bridges.lesson_requested_saved_reference().cast()
}

///|
fn lesson_return_book_origin() -> String {
  @bridges.lesson_return_book_origin().cast()
}

///|
fn lesson_download_saved_receipt(text : String) -> Unit {
  @bridges.lesson_download_saved_receipt(@js.Value::cast_from(text)) |> ignore
}

///|
fn lesson_send_saved_receipt_on(
  browser : LessonReceiverBrowser,
  text : String,
) -> @js.Promise[@js.Value] {
  @bridges.lesson_send_saved_receipt_on(
    @js.Value::cast_from(browser),
    @js.Value::cast_from(text),
  ).cast()
}
