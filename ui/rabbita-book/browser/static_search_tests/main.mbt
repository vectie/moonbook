///|
using @values {type V, v, truthy, number, obj}

///|
let read_file_sync : V = @web.get(
  @testkit.require_module("node:fs"),
  "readFileSync",
)

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let test_value : V = @web.get(@testkit.require_module("node:test"), "test")

///|
let vm : V = @testkit.require_module("node:vm")

///|
let html : V = @host.invoke(read_file_sync, [
  @host.lookup(@web.opt(@web.global("process"), "argv"), v(2)),
  v("utf8"),
])

///|
let data_text : V = @host.lookup(
  @web.call(html, "match", [
    @web.create("RegExp", [
      v(
        "<script id=\"book-search-data\" type=\"application\\/json\">([\\s\\S]*?)<\\/script>",
      ),
      v(""),
    ]),
  ]),
  v(1),
)

///|
let script : V = @host.lookup(
  @web.call(html, "match", [
    @web.create("RegExp", [
      v("<script id=\"book-search-script\">([\\s\\S]*?)<\\/script>"),
      v(""),
    ]),
  ]),
  v(1),
)

///|
let generated : V = @web.call(@web.global("JSON"), "parse", [data_text])

///|
let page : V = v((title : V, text : V, arg_2 : V) => {
  let href : V = @host.default_value(arg_2, () => v("../chapter.html"))
  obj([
    ("title", title),
    ("text", text),
    ("href", href),
    ("path", @web.call(href, "slice", [v(3)])),
  ])
})

///|
/// native build emits exact current SUMMARY-only index and inert embedded JSON
fn check_native_build_emits_exact_current_summary_only_index() -> V {
  @web.call(assertion, "equal", [@web.opt(generated, "length"), v(3)]) |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.lookup(generated, v(0)), "text"),
    @web.create("RegExp", [v("six onboarding teams"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(generated, v(1)), "href"),
    v("../nested/index.html"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(generated, v(1)), "path"),
    v("nested/README.md"),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@host.lookup(generated, v(2)), "text"),
    @web.create("RegExp", [v("<\\/script><script>bad\\(\\)<\\/script>"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    v(!truthy(@web.call(data_text, "includes", [v("<")]))),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    v(!truthy(@web.call(html, "includes", [v("Unlisted private note")]))),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    v(!truthy(@web.call(html, "includes", [v("src=")]))),
  ])
  |> ignore
  @web.call(assertion, "match", [
    html,
    @web.create("RegExp", [v("<noscript>"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// actual emitted script searches generated data and produces working nested links
fn check_actual_emitted_script_searches_generated_data_and_produces() -> V {
  let ui : V = mount(@web.undef())
  @web.call(assertion, "match", [
    @web.opt(@web.opt(ui, "status"), "textContent"),
    @web.create("RegExp", [v("Enter words to search 3 chapters"), v("")]),
  ])
  |> ignore
  @web.call(ui, "search", [v("teams")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(ui, "titles", []), "length"),
    v(2),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "links", []),
    @host.sequence([v("../intro.html"), v("../nested/index.html")]),
  ])
  |> ignore
  @web.call(ui, "search", [v("東京")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(ui, "titles", []), "length"),
    v(1),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @host.lookup(@web.call(ui, "links", []), v(0)),
    v("../nested/index.html"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.opt(ui, "form"), "dispatch", [v("submit")]),
    v(true),
  ])
  |> ignore
  @web.call(ui, "search", [v("[a+b]")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(ui, "titles", []), "length"),
    v(1),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @host.lookup(@web.call(ui, "excerpts", []), v(0)),
    @web.create("RegExp", [v("<\\/script><script>bad\\(\\)<\\/script>"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// all terms must match, title matches rank first, ties retain SUMMARY order
fn check_all_terms_must_match_title_matches_rank_first() -> V {
  let ui : V = mount(
    @host.sequence([
      @host.invoke(page, [v("First"), v("AURORA teams")]),
      @host.invoke(page, [v("Aurora"), v("teams")]),
      @host.invoke(page, [v("Third"), v("aurora teams")]),
      @host.invoke(page, [v("Partial"), v("aurora")]),
    ]),
  )
  @web.call(ui, "search", [v("  aurora\nTeams  ")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "titles", []),
    @host.sequence([v("Aurora"), v("First"), v("Third")]),
  ])
  |> ignore
  @web.call(ui, "search", [v("missing")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "titles", []),
    @host.sequence([]),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@web.opt(ui, "status"), "textContent"),
    @web.create("RegExp", [v("No matching chapters"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// query punctuation is literal and hostile text remains text, URLs encode filenames
fn check_query_punctuation_is_literal_and_hostile_text_remains() -> V {
  let hostile : V = v("</script><img onerror=bad()> & \" 😀")
  let ui : V = mount(
    @host.sequence([
      @host.invoke(page, [
        hostile,
        v("Literal [a+b].* and a.b \\ value"),
        v("../dir/a?# &ü.html"),
      ]),
      @host.invoke(page, [v("Other"), v("aaab and axb")]),
    ]),
  )
  @web.call(ui, "search", [v("[a+b].*")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "titles", []),
    @host.sequence([hostile]),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "links", []),
    @host.sequence([v("../dir/a%3F%23%20%26%C3%BC.html")]),
  ])
  |> ignore
  @web.call(ui, "search", [v("a.b")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "titles", []),
    @host.sequence([hostile]),
  ])
  |> ignore
  @web.call(ui, "search", [v("\\")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "titles", []),
    @host.sequence([hostile]),
  ])
  |> ignore
  @web.undef()
}

///|
/// every match is reachable through pages and edited queries reset pagination
fn check_every_match_is_reachable_through_pages_and_edited() -> V {
  let ui : V = mount(
    @web.call(@web.global("Array"), "from", [
      obj([("length", v(43))]),
      v((__value : V, i : V) => {
        @host.invoke(page, [@host.combine(v("Page "), i), v("needle")])
      }),
    ]),
  )
  @web.call(ui, "search", [v("needle")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(ui, "titles", []), "length"),
    v(20),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(ui, "previous"), "disabled"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(ui, "next"), "disabled"),
    v(false),
  ])
  |> ignore
  @web.call(@web.opt(ui, "next"), "dispatch", [v("click")]) |> ignore
  @web.call(assertion, "equal", [
    @host.lookup(@web.call(ui, "titles", []), v(0)),
    v("Page 20"),
  ])
  |> ignore
  @web.call(@web.opt(ui, "next"), "dispatch", [v("click")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "titles", []),
    @host.sequence([v("Page 40"), v("Page 41"), v("Page 42")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(ui, "next"), "disabled"),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@web.opt(ui, "status"), "textContent"),
    @web.create("RegExp", [v("41–43 of 43"), v("")]),
  ])
  |> ignore
  @web.call(@web.opt(ui, "previous"), "dispatch", [v("click")]) |> ignore
  @web.call(assertion, "equal", [
    @host.lookup(@web.call(ui, "titles", []), v(0)),
    v("Page 20"),
  ])
  |> ignore
  @web.call(ui, "search", [v("Page 42")]) |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(ui, "titles", []),
    @host.sequence([v("Page 42")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(ui, "previous"), "disabled"),
    v(true),
  ])
  |> ignore
  @web.undef()
}

///|
/// empty, whitespace, oversized and over-word-count input clear old matches visibly
fn check_empty_whitespace_oversized_and_over_word_count_input() -> V {
  let ui : V = mount(@host.sequence([@host.invoke(page, [v("x"), v("match")])]))
  @web.call(ui, "search", [v("match")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(ui, "titles", []), "length"),
    v(1),
  ])
  |> ignore
  for
    element_5278 in @host.entries(
      @host.sequence([
        @host.sequence([
          v("  "),
          @web.create("RegExp", [v("Enter words"), v("")]),
        ]),
        @host.sequence([
          @web.call(v("a"), "repeat", [v(201)]),
          @web.create("RegExp", [v("200 characters"), v("")]),
        ]),
        @host.sequence([
          @web.call(
            @web.call(@web.global("Array"), "from", [
              obj([("length", v(21))]),
              v((__value : V, i : V) => @host.combine(v("a"), i)),
            ]),
            "join",
            [v(" ")],
          ),
          @web.create("RegExp", [v("20 search words"), v("")]),
        ]),
      ]),
    ) {
    let group_5278 : V = element_5278
    let query : V = @web.opt(group_5278, "0")
    let notice : V = @web.opt(group_5278, "1")
    @web.call(ui, "search", [query]) |> ignore
    @web.call(assertion, "deepEqual", [
      @web.call(ui, "titles", []),
      @host.sequence([]),
    ])
    |> ignore
    @web.call(assertion, "match", [
      @web.opt(@web.opt(ui, "status"), "textContent"),
      notice,
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(ui, "previous"), "disabled"),
      v(true),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(ui, "next"), "disabled"),
      v(true),
    ])
    |> ignore
  }
  let empty : V = mount(@host.sequence([]))
  @web.call(empty, "search", [v("word")]) |> ignore
  @web.call(assertion, "match", [
    @web.opt(@web.opt(empty, "status"), "textContent"),
    @web.create("RegExp", [v("No matching"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// Unicode literal matches and bounded excerpts preserve code points around late hits
fn check_unicode_literal_matches_and_bounded_excerpts_preserve_code() -> V {
  let text : V = @host.combine(
    @host.combine(
      @web.call(v("😀"), "repeat", [v(1000)]),
      v("Résumé 東京"),
    ),
    @web.call(v("🚀"), "repeat", [v(1000)]),
  )
  let ui : V = mount(@host.sequence([@host.invoke(page, [v("Unicode"), text])]))
  @web.call(ui, "search", [v("RÉSUMÉ")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(ui, "titles", []), "length"),
    v(1),
  ])
  |> ignore
  let excerpt : V = @host.lookup(@web.call(ui, "excerpts", []), v(0))
  @web.call(assertion, "ok", [
    @host.then_value(@web.call(excerpt, "startsWith", [v("…")]), () => {
      @web.call(excerpt, "endsWith", [v("…")])
    }),
  ])
  |> ignore
  @web.call(assertion, "match", [
    excerpt,
    @web.create("RegExp", [v("Résumé 東京"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "ok", [
    v(
      number(
        @web.opt(@web.call(@web.global("Array"), "from", [excerpt]), "length"),
      ) <=
      number(v(242)),
    ),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(excerpt, "isWellFormed", []),
    v(true),
  ])
  |> ignore
  @web.call(ui, "search", [v("東京")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.call(ui, "titles", []), "length"),
    v(1),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "native build emits exact current SUMMARY-only index and inert embedded JSON",
    ),
    v(check_native_build_emits_exact_current_summary_only_index),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "actual emitted script searches generated data and produces working nested links",
    ),
    v(check_actual_emitted_script_searches_generated_data_and_produces),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "all terms must match, title matches rank first, ties retain SUMMARY order",
    ),
    v(check_all_terms_must_match_title_matches_rank_first),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "query punctuation is literal and hostile text remains text, URLs encode filenames",
    ),
    v(check_query_punctuation_is_literal_and_hostile_text_remains),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "every match is reachable through pages and edited queries reset pagination",
    ),
    v(check_every_match_is_reachable_through_pages_and_edited),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "empty, whitespace, oversized and over-word-count input clear old matches visibly",
    ),
    v(check_empty_whitespace_oversized_and_over_word_count_input),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "Unicode literal matches and bounded excerpts preserve code points around late hits",
    ),
    v(check_unicode_literal_matches_and_bounded_excerpts_preserve_code),
  ])
  |> ignore
}
