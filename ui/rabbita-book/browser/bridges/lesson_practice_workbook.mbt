///|
pub fn lesson_practice_download(text : V, markdown : V) -> V {
  v(
    @web.immediate(() => {
      let blob : V = @web.create("Blob", [
        @host.sequence([text]),
        obj([
          (
            "type",
            if truthy(markdown) {
              v("text/markdown;charset=utf-8")
            } else {
              v("application/json;charset=utf-8")
            },
          ),
        ]),
      ])
      download_blob(
        blob,
        if truthy(markdown) {
          v("moonbook-agent-practice-workbook.md")
        } else {
          v("moonbook-agent-practice-workbook.json")
        },
      )
      return v(
        "Practice workbook download requested. Check browser downloads; observations remain operator reports.",
      )
    }),
  )
}
