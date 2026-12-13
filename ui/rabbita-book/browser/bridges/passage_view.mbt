///|
pub fn watch_time(ms : V) -> V {
  @web.call(
    @web.create("Date", [@host.invoke(@web.global("Number"), [ms])]),
    "toLocaleString",
    [],
  )
}
