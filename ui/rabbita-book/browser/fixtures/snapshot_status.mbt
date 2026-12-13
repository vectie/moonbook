///|
pub fn snapshot_test_button_tag(html : V) -> V {
  @host.fallback(
    @web.call(
      @host.fallback(
        @web.call(html, "match", [
          @web.create("RegExp", [v("<button\\b[^>]*>"), v("g")]),
        ]),
        () => @host.sequence([]),
      ),
      "find",
      [
        v(fn(tag : V) -> V {
          @web.call(
            @web.create("RegExp", [v("id=\"snapshot-retry\""), v("")]),
            "test",
            [tag],
          )
        }),
      ],
    ),
    () => v(""),
  )
}
