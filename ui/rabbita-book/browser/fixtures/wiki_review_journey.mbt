///|
pub fn guided_book_before(html : V, left : V, right : V) -> V {
  @host.then_value(v(number(@web.call(html, "indexOf", [left])) >= 0.0), () => {
    v(
      number(@web.call(html, "indexOf", [right])) >
      number(@web.call(html, "indexOf", [left])),
    )
  })
}

///|
pub fn guided_book_primary_href(html : V) -> V {
  @host.fallback(
    @host.lookup(
      @host.optional_method(
        @web.call(
          @host.fallback(
            @web.call(html, "match", [
              @web.create("RegExp", [v("<a\\b[^>]*>"), v("g")]),
            ]),
            () => @host.sequence([]),
          ),
          "find",
          [
            v(fn(tag : V) -> V {
              @web.call(
                @web.create("RegExp", [
                  v("class=\"moonbook-primary-action\""),
                  v(""),
                ]),
                "test",
                [tag],
              )
            }),
          ],
        ),
        "match",
        [@web.create("RegExp", [v("href=\"([^\"]*)\""), v("")])],
      ),
      v(1),
    ),
    () => v(""),
  )
}
