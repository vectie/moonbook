///|
pub fn scroll_to_comparison() -> V {
  @host.optional_method(@web.element("reviews"), "scrollIntoView", [])
}

///|
pub fn scroll_to_answers() -> V {
  @host.optional_method(@web.element("saved-questions"), "scrollIntoView", [
    obj([("block", v("start"))]),
  ])
}
