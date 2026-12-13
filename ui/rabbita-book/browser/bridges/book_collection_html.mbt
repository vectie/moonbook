///|
pub fn book_collection_html_download(text : V) -> V {
  v(
    @web.immediate(() => {
      let blob : V = @web.create("Blob", [
        @host.sequence([text]),
        obj([("type", v("text/html;charset=utf-8"))]),
      ])
      download_blob(blob, v("moonbook-research-brief.html"))
      return v(
        "Offline HTML brief download requested. Check your browser downloads. Save JSON separately to resume editing and retain history.",
      )
    }),
  )
}
