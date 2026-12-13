///|
pub fn outcome_review_scroll() -> V {
  let node : V = @host.optional_method(
    @web.get(@web.global("globalThis"), "document"),
    "getElementById",
    [v("bookkeeper-review-controls")],
  )
  @host.optional_method(node, "scrollIntoView", [obj([("block", v("center"))])])
  |> ignore
  @web.undef()
}
