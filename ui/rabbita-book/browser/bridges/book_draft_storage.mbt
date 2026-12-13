///|
pub fn book_summary_storage(operation : V, key : V, summary : V) -> V {
  let result : V = v(fn(value : V, arg_1 : V) -> V {
    let error : V = @host.default_value(arg_1, () => @values.absent)
    @web.call(@web.global("JSON"), "stringify", [
      obj([("value", value), ("error", error)]),
    ])
  })
  return @web.checked(() => {
    let name : V = @host.combine(
      v("moonbook.review-summary.v1:"),
      @host.invoke(@web.global("encodeURIComponent"), [key]),
    )
    if @host.same(operation, v("discard")) {
      @web.invoke(
        @web.get(@web.global("globalThis"), "localStorage"),
        "removeItem",
        [name],
      )
      return @host.invoke(result, [@values.absent])
    }
    if @host.same(operation, v("save")) {
      if number(@web.get(summary, "length")) > 65536.0 {
        return @host.invoke(result, [
          @values.absent,
          v("Summary exceeds the 65,536-character local limit."),
        ])
      }
      @web.invoke(
        @web.get(@web.global("globalThis"), "localStorage"),
        "setItem",
        [
          name,
          @web.call(@web.global("JSON"), "stringify", [
            obj([("version", v(1)), ("summary", summary)]),
          ]),
        ],
      )
      return @host.invoke(result, [summary])
    }
    if !@host.same(operation, v("read")) {
      return @host.invoke(result, [
        @values.absent,
        v("Unsupported storage operation."),
      ])
    }
    let raw : V = @web.call(
      @web.get(@web.global("globalThis"), "localStorage"),
      "getItem",
      [name],
    )
    if @host.same(raw, @values.absent) {
      return @host.invoke(result, [@values.absent])
    }
    if number(@web.get(raw, "length")) > 400000.0 {
      return @host.invoke(result, [
        @values.absent,
        v("Saved summary is too large to restore."),
      ])
    }
    let data : V = @web.call(@web.global("JSON"), "parse", [raw])
    if truthy(
        @host.fallback(
          @host.fallback(
            @host.fallback(v(!truthy(data)), () => {
              v(!@host.same(@web.get(data, "version"), v(1)))
            }),
            () => {
              v(
                !@host.same(
                  v(@host.type_name(@web.get(data, "summary"))),
                  v("string"),
                ),
              )
            },
          ),
          () => {
            v(number(@web.get(@web.get(data, "summary"), "length")) > 65536.0)
          },
        ),
      ) {
      return @host.invoke(result, [
        @values.absent,
        v("Saved summary has an unsupported format."),
      ])
    }
    return @host.invoke(result, [@web.get(data, "summary")])
  }) catch {
    _ =>
      return @host.invoke(result, [
        @values.absent,
        v("Browser storage is blocked, full, or unreadable."),
      ])
  }
}
