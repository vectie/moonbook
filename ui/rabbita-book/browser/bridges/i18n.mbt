///|
pub fn browser_interface_locale() -> V {
  let mut stored : V = @values.absent
  try
    @web.checked(() => {
      let cookie : V = @web.call(
        @web.get(@web.global("document"), "cookie"),
        "match",
        [
          @web.create("RegExp", [
            v("(?:^|; )moonsuite_interface_locale=([^;]+)"),
            v(""),
          ]),
        ],
      )
      stored = if truthy(cookie) {
        @host.invoke(@web.global("decodeURIComponent"), [
          @host.lookup(cookie, v(1)),
        ])
      } else {
        @web.call(@web.global("localStorage"), "getItem", [
          v("moonsuite.interfaceLocale"),
        ])
      }
      @web.undef()
    })
    |> ignore
  catch {
    _ => ()
  }
  let raw : V = if truthy(
      @host.fallback(v(!truthy(stored)), () => {
        v(@host.same(stored, v("system")))
      }),
    ) {
    @host.fallback(
      @host.fallback(
        @host.lookup(
          @web.opt(
            @web.get(@web.global("globalThis"), "navigator"),
            "languages",
          ),
          v(0),
        ),
        () => {
          @web.opt(@web.get(@web.global("globalThis"), "navigator"), "language")
        },
      ),
      () => v("en-US"),
    )
  } else {
    stored
  }
  return if truthy(
      @web.call(
        @web.create("RegExp", [v("^(zh(?:-|_)(?:Hans|CN|SG)|zh$)"), v("i")]),
        "test",
        [raw],
      ),
    ) {
    v("zh-Hans")
  } else {
    v("en-US")
  }
}

///|
pub fn persist_browser_interface_locale(locale : V) -> V {
  try
    @web.checked(() => {
      @host.put(
        @web.global("document"),
        "cookie",
        @host.combine(
          @host.combine(
            v("moonsuite_interface_locale="),
            @host.invoke(@web.global("encodeURIComponent"), [locale]),
          ),
          v("; Path=/; Max-Age=31536000; SameSite=Lax"),
        ),
      )
      |> ignore
      @web.invoke(@web.global("localStorage"), "setItem", [
        v("moonsuite.interfaceLocale"),
        locale,
      ])
      @web.undef()
    })
    |> ignore
  catch {
    _ => ()
  }
  @host.put(
    @web.get(@web.global("document"), "documentElement"),
    "lang",
    locale,
  )
  |> ignore
  @host.put(
    @web.get(@web.global("document"), "documentElement"),
    "dir",
    v("ltr"),
  )
  |> ignore
  @web.undef()
}

///|
pub fn use_browser_system_locale() -> V {
  try
    @web.checked(() => {
      @host.put(
        @web.global("document"),
        "cookie",
        v(
          "moonsuite_interface_locale=system; Path=/; Max-Age=31536000; SameSite=Lax",
        ),
      )
      |> ignore
      @web.invoke(@web.global("localStorage"), "setItem", [
        v("moonsuite.interfaceLocale"),
        v("system"),
      ])
      @web.undef()
    })
    |> ignore
  catch {
    _ => ()
  }
  let raw : V = @host.fallback(
    @host.fallback(
      @host.lookup(
        @web.opt(@web.get(@web.global("globalThis"), "navigator"), "languages"),
        v(0),
      ),
      () => {
        @web.opt(@web.get(@web.global("globalThis"), "navigator"), "language")
      },
    ),
    () => v("en-US"),
  )
  @host.put(
    @web.get(@web.global("document"), "documentElement"),
    "lang",
    if truthy(
        @web.call(
          @web.create("RegExp", [v("^(zh(?:-|_)(?:Hans|CN|SG)|zh$)"), v("i")]),
          "test",
          [raw],
        ),
      ) {
      v("zh-Hans")
    } else {
      v("en-US")
    },
  )
  |> ignore
  @host.put(
    @web.get(@web.global("document"), "documentElement"),
    "dir",
    v("ltr"),
  )
  |> ignore
  @web.undef()
}

///|
pub fn browser_system_locale() -> V {
  if truthy(
      @web.call(
        @web.create("RegExp", [v("^(zh(?:-|_)(?:Hans|CN|SG)|zh$)"), v("i")]),
        "test",
        [
          @host.fallback(
            @host.fallback(
              @host.lookup(
                @web.opt(
                  @web.get(@web.global("globalThis"), "navigator"),
                  "languages",
                ),
                v(0),
              ),
              () => {
                @web.opt(
                  @web.get(@web.global("globalThis"), "navigator"),
                  "language",
                )
              },
            ),
            () => v("en-US"),
          ),
        ],
      ),
    ) {
    v("zh-Hans")
  } else {
    v("en-US")
  }
}
