///|
using @values {type V, v, truthy, number, obj}

///|
using @host {same}

///|
let matches : Ref[V] = Ref(@web.undef())

///|
let offset : Ref[V] = Ref(@web.undef())

///|
let pages : V = @web.call(@web.global("JSON"), "parse", [
  @web.opt(@web.element("book-search-data"), "textContent"),
])

///|
let form : V = @web.element("book-search-form")

///|
let input : V = @web.element("book-search-query")

///|
let status : V = @web.element("book-search-status")

///|
let list : V = @web.element("book-search-results")

///|
let previous : V = @web.element("book-search-previous")

///|
let next : V = @web.element("book-search-next")

///|
let page_size : V = v(20)

///|
fn literal(term : V) -> V {
  return @web.create("RegExp", [
    @web.call(term, "replace", [
      @web.create("RegExp", [v("[.*+?^${}()|[\\]\\\\]"), v("g")]),
      v("\\$&"),
    ]),
    v("iu"),
  ])
}

///|
fn excerpt(text : V, terms : V) -> V {
  let mut position : V = v(-1.0)
  for term in @host.entries(terms) {
    let found : V = @web.call(term, "exec", [text])
    if truthy(
        @host.then_value(found, () => {
          @host.fallback(v(number(position) < 0.0), () => {
            v(number(@web.opt(found, "index")) < number(position))
          })
        }),
      ) {
      position = @web.opt(found, "index")
    }
  }
  if number(position) < 0.0 {
    position = v(0)
  }
  let before : V = @web.call(@web.global("Array"), "from", [
    @web.call(text, "slice", [v(0), position]),
  ])
  let after : V = @web.call(@web.global("Array"), "from", [
    @web.call(text, "slice", [position]),
  ])
  return @host.combine(
    @host.combine(
      @host.combine(
        if number(@web.opt(before, "length")) > 60.0 {
          v("…")
        } else {
          v("")
        },
        @web.call(@web.call(before, "slice", [v(-60.0)]), "join", [v("")]),
      ),
      @web.call(@web.call(after, "slice", [v(0), v(180)]), "join", [v("")]),
    ),
    if number(@web.opt(after, "length")) > 180.0 {
      v("…")
    } else {
      v("")
    },
  )
}

///|
fn render() -> V {
  @web.invoke(list, "replaceChildren", [])
  previous.set_with_string("disabled", v(same(offset.val, v(0))))
  next.set_with_string(
    "disabled",
    v(
      number(@host.combine(offset.val, page_size)) >=
      number(@web.opt(matches.val, "length")),
    ),
  )
  status.set_with_string(
    "textContent",
    if truthy(@web.opt(matches.val, "length")) {
      @host.combine(
        @host.combine(
          @host.combine(
            @host.combine(
              @host.combine(
                @host.combine(v("Showing "), @host.combine(offset.val, v(1))),
                v("–"),
              ),
              @web.call(@web.global("Math"), "min", [
                @host.combine(offset.val, page_size),
                @web.opt(matches.val, "length"),
              ]),
            ),
            v(" of "),
          ),
          @web.opt(matches.val, "length"),
        ),
        v(" matching chapters."),
      )
    } else {
      v("No matching chapters. Try different words.")
    },
  )
  for
    match_value in @host.entries(
      @web.call(matches.val, "slice", [
        offset.val,
        @host.combine(offset.val, page_size),
      ]),
    ) {
    let item : V = @web.call(@web.global("document"), "createElement", [v("li")])
    let link : V = @web.call(@web.global("document"), "createElement", [v("a")])
    link.set_with_string(
      "href",
      @web.call(
        @web.call(
          @web.call(@web.opt(@web.opt(match_value, "page"), "href"), "split", [
            v("/"),
          ]),
          "map",
          [@web.global("encodeURIComponent")],
        ),
        "join",
        [v("/")],
      ),
    )
    link.set_with_string(
      "textContent",
      @web.opt(@web.opt(match_value, "page"), "title"),
    )
    let path : V = @web.call(@web.global("document"), "createElement", [v("p")])
    path.set_with_string("className", v("search-path"))
    path.set_with_string(
      "textContent",
      @web.opt(@web.opt(match_value, "page"), "path"),
    )
    let preview : V = @web.call(@web.global("document"), "createElement", [
      v("p"),
    ])
    preview.set_with_string("className", v("search-excerpt"))
    preview.set_with_string("textContent", @web.opt(match_value, "excerpt"))
    @web.invoke(item, "append", [link, path, preview])
    @web.invoke(list, "append", [item])
  }
  @web.undef()
}

///|
fn search() -> V {
  matches.val = @host.sequence([])
  offset.val = v(0)
  let query : V = @web.call(@web.opt(input, "value"), "trim", [])
  if truthy(
      @host.fallback(v(!truthy(query)), () => {
        v(number(@web.opt(query, "length")) > 200.0)
      }),
    ) {
    @web.invoke(list, "replaceChildren", [])
    previous.set_with_string("disabled", v(true))
    next.set_with_string("disabled", v(true))
    status.set_with_string(
      "textContent",
      if truthy(query) {
        v("Use at most 200 characters.")
      } else {
        @host.combine(
          @host.combine(v("Enter words to search "), @web.opt(pages, "length")),
          v(" chapters."),
        )
      },
    )
    return @web.undef()
  }
  let words : V = @web.call(@web.global("Array"), "from", [
    @web.create("Set", [
      @web.call(query, "split", [@web.create("RegExp", [v("\\s+"), v("u")])]),
    ]),
  ])
  if number(@web.opt(words, "length")) > 20.0 {
    @web.invoke(list, "replaceChildren", [])
    previous.set_with_string("disabled", v(true))
    next.set_with_string("disabled", v(true))
    status.set_with_string("textContent", v("Use at most 20 search words."))
    return @web.undef()
  }
  let terms : V = @web.call(words, "map", [v(literal)])
  for order = v(0)
      number(order) < number(@web.opt(pages, "length"))
      order = v(number(order) + 1.0) {
    let page : V = @host.lookup(pages, order)
    if !truthy(
        @web.call(terms, "every", [
          v((term : V) => {
            @host.fallback(@web.call(term, "test", [@web.opt(page, "title")]), () => {
              @web.call(term, "test", [@web.opt(page, "text")])
            })
          }),
        ]),
      ) {
      continue
    }
    let score : V = @web.opt(
      @web.call(terms, "filter", [
        v((term : V) => @web.call(term, "test", [@web.opt(page, "title")])),
      ]),
      "length",
    )
    @web.invoke(matches.val, "push", [
      obj([
        ("page", page),
        ("order", order),
        ("score", score),
        ("excerpt", excerpt(@web.opt(page, "text"), terms)),
      ]),
    ])
  }
  @web.call(matches.val, "sort", [
    v((a : V, b : V) => {
      @host.fallback(
        v(number(@web.opt(b, "score")) - number(@web.opt(a, "score"))),
        () => v(number(@web.opt(a, "order")) - number(@web.opt(b, "order"))),
      )
    }),
  ])
  |> ignore
  render() |> ignore
  @web.undef()
}

///|
fn main {
  matches.val = @host.sequence([])
  offset.val = v(0)
  @web.call(form, "addEventListener", [
    v("submit"),
    v((event : V) => {
      @web.invoke(event, "preventDefault", [])
      search() |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.invoke(input, "addEventListener", [v("input"), v(search)])
  @web.call(previous, "addEventListener", [
    v("click"),
    v(() => {
      offset.val = @web.call(@web.global("Math"), "max", [
        v(0),
        v(number(offset.val) - number(page_size)),
      ])
      render() |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(next, "addEventListener", [
    v("click"),
    v(() => {
      if number(@host.combine(offset.val, page_size)) <
        number(@web.opt(matches.val, "length")) {
        offset.val = @host.combine(offset.val, page_size)
      }
      render() |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  search() |> ignore
}
