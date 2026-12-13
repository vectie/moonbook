///|
using @values {type V, v, number, string, truthy, obj}

///|
fn problem_info(err : Error) -> V {
  obj([("message", v(@web.error_message(err)))])
}

///|
/// After a successful click the browser still needs a short interval to
/// consume the temporary URL. Both success and failure remove the link.
fn download_blob(blob : V, filename : V) -> Unit {
  let url = @web.call(@web.global("URL"), "createObjectURL", [blob])
  let mut link = @web.undef()
  let result = Ok(
    @web.checked(() => {
      let doc = @web.global("document")
      link = @web.call(doc, "createElement", [v("a")])
      link.set_with_string("href", url)
      link.set_with_string("download", filename)
      @web.invoke(@web.get(doc, "body"), "appendChild", [link])
      @web.call(link, "click", [])
    }),
  ) catch {
    e => Err(e)
  }
  if @web.exists(link) {
    @web.attempt(() => @web.call(link, "remove", [])) |> ignore
  }
  @host.invoke(@web.global("setTimeout"), [
    v(() => @web.invoke(@web.global("URL"), "revokeObjectURL", [url])),
    v(1000),
  ])
  |> ignore
  if result is Err(err) {
    abort(@web.error_message(err))
  }
}
