///|
pub fn lesson_evolution_download(text : V, html : V) -> V {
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
          v("moonbook-lesson-evolution.html")
        } else {
          v("moonbook-lesson-evolution.json")
        },
      )
      return v(
        "Lesson evolution download requested. Check browser downloads. This captured comparison does not establish current guidance or authority.",
      )
    }),
  )
}
