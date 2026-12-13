///|
pub fn request_wiki_review_json(method_value : V, url : V, body : V) -> V {
  v(
    @web.promise(() => {
      let controller : V = @web.create("AbortController", [])
      let timeout : V = @host.invoke(@web.global("setTimeout"), [
        v(fn() -> V { @web.call(controller, "abort", []) }),
        v(20000),
      ])
      defer @host.invoke(@web.global("clearTimeout"), [timeout]) |> ignore
      try {
        let response : V = @web.wait(() => {
          @host.invoke(@web.global("fetch"), [
            url,
            obj([
              ("method", method_value),
              ("credentials", v("same-origin")),
              ("cache", v("no-store")),
              ("headers", obj([("Content-Type", v("application/json"))])),
              (
                "body",
                if @host.same(method_value, v("GET")) {
                  @web.undef()
                } else {
                  body
                },
              ),
              ("signal", @web.get(controller, "signal")),
            ]),
          ])
        })
        return @web.call(@web.global("JSON"), "stringify", [
          obj([
            ("ok", @web.get(response, "ok")),
            ("status", @web.get(response, "status")),
            ("body", @web.wait(() => @web.call(response, "text", []))),
          ]),
        ])
      } catch {
        problem => {
          let error = problem_info(problem)
          return @web.call(@web.global("JSON"), "stringify", [
            obj([
              ("ok", v(false)),
              ("status", v(0)),
              ("body", v("")),
              ("error", v(string(error))),
            ]),
          ])
        }
      }
    }),
  )
}

///|
pub fn wiki_review_url_hint(url : V) -> V {
  return @web.checked(() => {
    return @host.fallback(
      @web.call(@web.get(@web.create("URL", [url]), "searchParams"), "get", [
        v("wiki_review"),
      ]),
      () => v(""),
    )
  }) catch {
    _ => return v("")
  }
}

///|
pub fn wiki_review_url_with_hint(url : V, review_id : V) -> V {
  return @web.checked(() => {
    let next : V = @web.create("URL", [url])
    @web.invoke(@web.get(next, "searchParams"), "set", [
      v("wiki_review"),
      review_id,
    ])
    next.set_with_string("hash", v("reviews"))
    return @web.get(next, "href")
  }) catch {
    _ => return url
  }
}

///|
pub fn wiki_review_browser_url() -> V {
  if @host.same(v(@host.type_name(@web.global("window"))), v("undefined")) {
    v("")
  } else {
    @web.get(@web.get(@web.global("window"), "location"), "href")
  }
}

///|
pub fn write_wiki_review_browser_url(url : V) -> V {
  try
    @web.checked(() => {
      @web.invoke(@web.get(@web.global("window"), "history"), "replaceState", [
        @web.get(@web.get(@web.global("window"), "history"), "state"),
        v(""),
        url,
      ])
      @host.optional_method(@web.element("reviews"), "scrollIntoView", [])
      |> ignore
      @web.undef()
    })
    |> ignore
  catch {
    _ => ()
  }
  @web.undef()
}
