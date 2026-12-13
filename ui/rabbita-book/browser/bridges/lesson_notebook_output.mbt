///|
pub fn lesson_notebook_download(text : V, html : V) -> V {
  v(
    @web.immediate(() => {
      let blob : V = @web.create("Blob", [
        @host.sequence([text]),
        obj([
          (
            "type",
            if truthy(html) {
              v("text/html;charset=utf-8")
            } else {
              v("application/json;charset=utf-8")
            },
          ),
        ]),
      ])
      download_blob(
        blob,
        if truthy(html) {
          v("moonbook-decision-notebook.html")
        } else {
          v("moonbook-decision-notebook.json")
        },
      )
      return if truthy(html) {
        v(
          "Offline decision notebook download requested. Check browser downloads. Save JSON separately to resume.",
        )
      } else {
        v(
          "Editable notebook JSON download requested. Check browser downloads before leaving this tab.",
        )
      }
    }),
  )
}
