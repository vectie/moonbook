///|
fn task_guidance_incoming_origin() -> String {
  @bridges.task_guidance_incoming_origin().cast()
}

///|
fn task_guidance_export_fits(text : String) -> Bool {
  @bridges.task_guidance_export_fits(@js.Value::cast_from(text)).cast()
}

///|
fn task_guidance_cancel_on(browser : LessonReceiverBrowser) -> Unit {
  @bridges.task_guidance_cancel_on(@js.Value::cast_from(browser)) |> ignore
}

///|
fn task_guidance_receive_on(
  browser : LessonReceiverBrowser,
) -> @js.Promise[@js.Value] {
  @bridges.task_guidance_receive_on(@js.Value::cast_from(browser)).cast()
}

///|
fn task_guidance_send_on(
  browser : LessonReceiverBrowser,
  text : String,
  expected_origin : String,
) -> @js.Promise[@js.Value] {
  @bridges.task_guidance_send_on(
    @js.Value::cast_from(browser),
    @js.Value::cast_from(text),
    @js.Value::cast_from(expected_origin),
  ).cast()
}
