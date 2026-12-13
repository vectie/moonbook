///|
pub fn book_search_export(text : V, download : V) -> V {
  v(
    @web.promise(() => {
      if !truthy(download) {
        @web.wait(() => {
          @web.call(
            @web.get(@web.global("navigator"), "clipboard"),
            "writeText",
            [text],
          )
        })
        |> ignore
        return v("Context brief copied.")
      }
      return @web.checked(() => {
        let blob : V = @web.create("Blob", [
          @host.sequence([text]),
          obj([("type", v("text/plain;charset=utf-8"))]),
        ])
        download_blob(blob, v("moonbook-context.txt"))
        return v("Context brief download requested.")
      })
    }),
  )
}
