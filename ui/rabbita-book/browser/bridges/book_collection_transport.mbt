///|
pub fn book_collection_export(text : V, download : V) -> V {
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
        return v(
          "Research brief copied. Keep a downloaded copy before leaving.",
        )
      }
      return @web.checked(() => {
        let blob : V = @web.create("Blob", [
          @host.sequence([text]),
          obj([("type", v("text/markdown;charset=utf-8"))]),
        ])
        download_blob(blob, v("moonbook-research-brief.md"))
        return v(
          "Research brief download requested. Check your browser downloads before leaving.",
        )
      })
    }),
  )
}
