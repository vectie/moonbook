///|
pub fn book_collection_find_excerpt(text : V, query : V) -> V {
  let query = @web.call(query, "trim", [])
  if truthy(
      @host.fallback(v(!truthy(query)), () => {
        v(number(@web.get(query, "length")) > 200.0)
      }),
    ) {
    return v("")
  }
  let pattern : V = @web.call(query, "replace", [
    @web.create("RegExp", [v("[.*+?^${}()|[\\]\\\\]"), v("g")]),
    v("\\$&"),
  ])
  let match_value : V = @web.call(
    @web.create("RegExp", [pattern, v("iu")]),
    "exec",
    [text],
  )
  if !truthy(match_value) {
    return v("")
  }
  let before : V = @web.call(@web.global("Array"), "from", [
    @web.call(text, "slice", [v(0), @web.get(match_value, "index")]),
  ])
  let after : V = @web.call(@web.global("Array"), "from", [
    @web.call(text, "slice", [
      @host.combine(
        @web.get(match_value, "index"),
        @web.get(@host.lookup(match_value, v(0)), "length"),
      ),
    ]),
  ])
  return @host.combine(
    @host.combine(
      @host.combine(
        @host.combine(
          if number(@web.get(before, "length")) > 70.0 {
            v("…")
          } else {
            v("")
          },
          @web.call(@web.call(before, "slice", [v(-70.0)]), "join", [v("")]),
        ),
        @host.lookup(match_value, v(0)),
      ),
      @web.call(@web.call(after, "slice", [v(0), v(70)]), "join", [v("")]),
    ),
    if number(@web.get(after, "length")) > 70.0 {
      v("…")
    } else {
      v("")
    },
  )
}
