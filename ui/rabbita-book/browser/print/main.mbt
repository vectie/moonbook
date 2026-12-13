///|
fn main {
  let button = @web.call(@web.global("document"), "getElementById", [
    @web.value("print-book"),
  ])
  button.set_with_string("hidden", false)
  @web.invoke(button, "addEventListener", [
    @web.value("click"),
    @web.value(() => @web.invoke(@web.global("window"), "print", [])),
  ])
}
