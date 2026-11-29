///|
fn book_test_render_component(
  component : () -> @rabbita.Val[@rabbita.Html],
) -> String {
  render_test_dom(component)
}
