///|
pub fn lesson_teaching_well_formed(text : V) -> V {
  let mut walk : V = @web.undef()
  walk = v(fn(v_value : V) -> V {
    if @host.same(v(@host.type_name(v_value)), v("string")) {
      v(
        @host.same(
          @web.call(@web.create("TextDecoder", []), "decode", [
            @web.call(@web.create("TextEncoder", []), "encode", [v_value]),
          ]),
          v_value,
        ),
      )
    } else if truthy(@web.call(@web.global("Array"), "isArray", [v_value])) {
      @web.call(v_value, "every", [walk])
    } else if truthy(
        @host.then_value(v_value, () => {
          v(@host.same(v(@host.type_name(v_value)), v("object")))
        }),
      ) {
      @web.call(
        @web.call(@web.global("Object"), "values", [v_value]),
        "every",
        [walk],
      )
    } else {
      v(true)
    }
  })
  return @web.checked(() => {
    return @host.invoke(walk, [@web.call(@web.global("JSON"), "parse", [text])])
  }) catch {
    _ => return v(false)
  }
}
