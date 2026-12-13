///|
fn book_collection_export(
  text : String,
  download : Bool,
) -> @js.Promise[@js.Value] {
  @bridges.book_collection_export(
    @js.Value::cast_from(text),
    @js.Value::cast_from(download),
  ).cast()
}
