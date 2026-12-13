///|
fn main {
  @web.invoke(@web.global("location"), "replace", [
    @web.value("./generated/index.html"),
  ])
}
