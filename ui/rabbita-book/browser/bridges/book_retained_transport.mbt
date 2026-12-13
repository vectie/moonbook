///|
pub fn book_search_verify_source(
  encoded : V,
  digest : V,
  size : V,
  text : V,
) -> V {
  v(
    @web.promise(() => {
      let binary : V = @host.invoke(@web.global("atob"), [encoded])
      if truthy(
          @host.fallback(v(!@host.same(@web.get(binary, "length"), size)), () => {
            v(!@host.same(@host.invoke(@web.global("btoa"), [binary]), encoded))
          }),
        ) {
        fail(string(v("Invalid retained bytes")))
      }
      let bytes : V = @web.call(@web.global("Uint8Array"), "from", [
        binary,
        v(fn(ch : V) -> V { @web.call(ch, "charCodeAt", [v(0)]) }),
      ])
      if !truthy(
          @web.call(
            @web.create("RegExp", [v("^sha256:[0-9a-f]{64}$"), v("")]),
            "test",
            [digest],
          ),
        ) {
        fail(string(v("Invalid retained digest")))
      }
      if truthy(
          @web.opt(@web.get(@web.global("globalThis"), "crypto"), "subtle"),
        ) {
        let hash : V = @web.create("Uint8Array", [
          @web.wait(() => {
            @web.call(@web.get(@web.global("crypto"), "subtle"), "digest", [
              v("SHA-256"),
              bytes,
            ])
          }),
        ])
        if !@host.same(
            @host.combine(
              v("sha256:"),
              @web.call(
                @web.call(@web.global("Array"), "from", [
                  hash,
                  v(fn(b : V) -> V {
                    @web.call(@web.call(b, "toString", [v(16)]), "padStart", [
                      v(2),
                      v("0"),
                    ])
                  }),
                ]),
                "join",
                [v("")],
              ),
            ),
            digest,
          ) {
          fail(string(v("Retained byte digest mismatch")))
        }
      }
      if truthy(
          @host.then_value(v(!@host.same(text, @web.undef())), () => {
            v(!@host.same(text, @values.absent))
          }),
        ) {
        let decoded : V = @web.call(
          @web.create("TextDecoder", [
            v("utf-8"),
            obj([("fatal", v(true)), ("ignoreBOM", v(true))]),
          ]),
          "decode",
          [bytes],
        )
        if truthy(
            @host.fallback(@web.call(decoded, "includes", [v("\u0000")]), () => {
              v(!@host.same(decoded, text))
            }),
          ) {
          fail(string(v("Retained text mismatch")))
        }
      }
      return v(true)
    }),
  )
}

///|
pub fn book_search_download_source(encoded : V, reference : V) -> V {
  v(
    @web.immediate(() => {
      let bytes : V = @web.call(@web.global("Uint8Array"), "from", [
        @host.invoke(@web.global("atob"), [encoded]),
        v(fn(ch : V) -> V { @web.call(ch, "charCodeAt", [v(0)]) }),
      ])
      let blob : V = @web.create("Blob", [
        @host.sequence([bytes]),
        obj([("type", v("application/octet-stream"))]),
      ])
      download_blob(
        blob,
        @host.combine(
          v("moonbook-retained-"),
          @web.call(@web.call(reference, "split", [v("/")]), "pop", []),
        ),
      )
      return v("Exact retained bytes download requested.")
    }),
  )
}
