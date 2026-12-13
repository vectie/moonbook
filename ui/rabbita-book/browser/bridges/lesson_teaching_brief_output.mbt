///|
pub fn lesson_teaching_download(text : V, markdown : V) -> V {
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
          v("moonbook-agent-teaching-brief.md")
        } else {
          v("moonbook-agent-teaching-brief.json")
        },
      )
      return if truthy(markdown) {
        v(
          "Agent teaching brief download requested. Check browser downloads. No learner was run.",
        )
      } else {
        v(
          "Editable teaching-brief JSON download requested. Check browser downloads before leaving this tab.",
        )
      }
    }),
  )
}
