///|
pub fn lesson_practice_csv_bridge(session : V, input : V, template : V) -> V {
  return @web.checked(() => {
    let s : V = @web.call(@web.global("JSON"), "parse", [session])
    let columns : V = @host.sequence([
      v("round"),
      v("practice"),
      v("record_id"),
      v("record_version"),
      v("record_digest"),
      v("exercise"),
      v("before"),
      v("after"),
      v("feedback"),
      v("next_practice"),
    ])
    let quote : V = v(fn(v_value : V) -> V {
      @host.combine(
        @host.combine(
          v("\""),
          @web.call(v(string(v_value)), "replaceAll", [v("\""), v("\"\"")]),
        ),
        v("\""),
      )
    })
    let identity : V = v(fn(item : V, i : V) -> V {
      @host.sequence([
        @host.invoke(@web.global("String"), [
          @host.combine(
            @web.get(@web.get(s, "previous_rounds"), "length"),
            v(1),
          ),
        ]),
        @host.invoke(@web.global("String"), [@host.combine(i, v(1))]),
        @web.get(@web.get(@web.get(item, "snapshot"), "reference"), "record_id"),
        @web.get(
          @web.get(@web.get(item, "snapshot"), "reference"),
          "record_version",
        ),
        @web.get(
          @web.get(@web.get(item, "snapshot"), "reference"),
          "record_digest",
        ),
        @web.get(item, "exercise"),
      ])
    })
    if truthy(template) {
      return @host.combine(
        @web.call(
          @host.sequence(
            @host.spread([
              @host.sequence([@web.call(columns, "join", [v(",")])]),
              v(
                @web.call(@web.global("Array"), "from", [
                  @web.call(@web.get(@web.get(s, "teaching"), "items"), "map", [
                    v(fn(item : V, i : V) -> V {
                      @web.call(
                        @web.call(
                          @host.sequence(
                            @host.spread([
                              v(
                                @web.call(@web.global("Array"), "from", [
                                  @host.invoke(identity, [item, i]),
                                ]),
                              ),
                              @host.sequence([v("")]),
                              @host.sequence([v("")]),
                              @host.sequence([v("")]),
                              @host.sequence([v("")]),
                            ]).cast(),
                          ),
                          "map",
                          [quote],
                        ),
                        "join",
                        [v(",")],
                      )
                    }),
                  ]),
                ]),
              ),
            ]).cast(),
          ),
          "join",
          [v("\r\n")],
        ),
        v("\r\n"),
      )
    }
    if number(
        @web.get(
          @web.call(@web.create("TextEncoder", []), "encode", [input]),
          "length",
        ),
      ) >
      1048576.0 {
      abort("Use at most 1 MiB of CSV.")
    }
    let rows : V = @host.sequence([])
    let mut row : V = @host.sequence([])
    let mut field : V = v("")
    let mut mode : V = v("start")
    let input = if @host.same(@web.call(input, "charCodeAt", [v(0)]), v(65279)) {
      @web.call(input, "slice", [v(1)])
    } else {
      input
    }
    let mut i = v(0)
    while number(i) < number(@web.get(input, "length")) {
      defer {
        i = v(number(i) + 1.0)
      }
      let c : V = @host.lookup(input, i)
      if @host.same(mode, v("quoted")) {
        if @host.same(c, v("\"")) {
          if @host.same(@host.lookup(input, @host.combine(i, v(1))), v("\"")) {
            field = @host.combine(field, v("\""))
            i = @host.combine(i, v(1))
          } else {
            mode = v("closed")
          }
        } else {
          field = @host.combine(field, c)
        }
        continue
      }
      if truthy(
          @host.fallback(
            @host.fallback(v(@host.same(c, v(","))), () => {
              v(@host.same(c, v("\n")))
            }),
            () => v(@host.same(c, v("\r"))),
          ),
        ) {
        @web.invoke(row, "push", [field])
        field = v("")
        mode = v("start")
        if !@host.same(c, v(",")) {
          if truthy(
              @host.then_value(v(@host.same(c, v("\r"))), () => {
                v(
                  @host.same(
                    @host.lookup(input, @host.combine(i, v(1))),
                    v("\n"),
                  ),
                )
              }),
            ) {
            i = @host.combine(i, v(1))
          }
          @web.invoke(rows, "push", [row])
          row = @host.sequence([])
        }
        continue
      }
      if @host.same(mode, v("closed")) {
        abort("Unexpected text after a closing CSV quote.")
      }
      if @host.same(c, v("\"")) {
        if !@host.same(mode, v("start")) {
          abort("Quote the complete CSV field.")
        }
        mode = v("quoted")
      } else {
        field = @host.combine(field, c)
        mode = v("plain")
      }
    }
    if @host.same(mode, v("quoted")) {
      abort("Unclosed CSV quote.")
    }
    if truthy(
        @host.fallback(
          @host.fallback(@web.get(row, "length"), () => {
            v(!@host.same(field, v("")))
          }),
          () => v(!@host.same(mode, v("start"))),
        ),
      ) {
      @web.invoke(row, "push", [field])
      @web.invoke(rows, "push", [row])
    }
    if !@host.same(
        @web.call(@web.global("JSON"), "stringify", [
          @web.call(rows, "shift", []),
        ]),
        @web.call(@web.global("JSON"), "stringify", [columns]),
      ) {
      abort("Use the exact response-template header.")
    }
    if truthy(
        @host.fallback(v(!truthy(@web.get(rows, "length"))), () => {
          v(
            number(@web.get(rows, "length")) >
            number(
              @web.get(@web.get(@web.get(s, "teaching"), "items"), "length"),
            ),
          )
        }),
      ) {
      abort("Include one or more current practice rows, each at most once.")
    }
    let seen : V = @web.create("Set", [])
    for r in @host.entries(rows) {
      if !@host.same(@web.get(r, "length"), @web.get(columns, "length")) {
        abort("Every CSV row needs all ten columns.")
      }
      let i : V = v(
        number(@host.invoke(@web.global("Number"), [@host.lookup(r, v(1))])) -
        1.0,
      )
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                v(!truthy(@web.call(@web.global("Number"), "isInteger", [i]))),
                () => v(number(i) < 0.0),
              ),
              () => {
                v(
                  number(i) >=
                  number(
                    @web.get(
                      @web.get(@web.get(s, "teaching"), "items"),
                      "length",
                    ),
                  ),
                )
              },
            ),
            () => @web.call(seen, "has", [i]),
          ),
        ) {
        abort("Unknown or duplicate practice row.")
      }
      if !@host.same(
          @web.call(@web.global("JSON"), "stringify", [
            @web.call(r, "slice", [v(0), v(6)]),
          ]),
          @web.call(@web.global("JSON"), "stringify", [
            @host.invoke(identity, [
              @host.lookup(@web.get(@web.get(s, "teaching"), "items"), i),
              i,
            ]),
          ]),
        ) {
        abort(
          "Round, task or exact lesson identity changed; use the current template.",
        )
      }
      @web.invoke(seen, "add", [i])
      for j = v(6); number(j) < 10.0; j = v(number(j) + 1.0) {
        let key : V = @host.lookup(columns, j)
        let value : V = @host.lookup(r, j)
        let old : V = @host.lookup(
          @host.lookup(@web.get(s, "observations"), i),
          key,
        )
        if number(@web.get(value, "length")) > 16384.0 {
          abort("Observation fields support at most 16384 characters.")
        }
        if @host.same(value, v("")) {
          continue
        }
        if truthy(
            @host.then_value(v(!@host.same(old, v(""))), () => {
              v(!@host.same(old, value))
            }),
          ) {
          abort(
            "An existing response differs. Edit it explicitly in the workbook; CSV does not overwrite it.",
          )
        }
        @host.put(
          @host.lookup(@web.get(s, "observations"), i),
          string(key),
          value,
        )
        |> ignore
      }
    }
    return @web.call(@web.global("JSON"), "stringify", [obj([("workbook", s)])])
  }) catch {
    problem => {
      let e = problem_info(problem)
      return @web.call(@web.global("JSON"), "stringify", [
        obj([("error", @web.get(e, "message"))]),
      ])
    }
  }
}
