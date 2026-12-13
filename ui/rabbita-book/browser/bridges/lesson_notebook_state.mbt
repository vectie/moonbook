///|
pub fn lesson_notebook_fits(text : V) -> V {
  v(
    number(
      @web.get(
        @web.call(@web.create("TextEncoder", []), "encode", [text]),
        "length",
      ),
    ) <=
    1048576.0,
  )
}
