///|
pub fn lesson_receiver_test_browser() -> V {
  let b : V = obj([
    (
      "location",
      obj([
        (
          "search",
          v(
            "?proj_lesson_source=https%3A%2F%2Fproj.example&proj_lesson_nonce=test-nonce",
          ),
        ),
      ]),
    ),
    ("calls", @host.sequence([])),
    ("listener", @values.absent),
    ("timer", @values.absent),
  ])
  @host.put(
    b,
    "opener",
    obj([
      (
        "postMessage",
        v(fn(value : V, origin : V) -> V {
          @web.call(@web.get(b, "calls"), "push", [
            obj([("value", value), ("origin", origin)]),
          ])
        }),
      ),
    ]),
  )
  |> ignore
  @host.put(
    b,
    "addEventListener",
    v(fn(__value : V, fn_value : V) -> V { @host.put(b, "listener", fn_value) }),
  )
  |> ignore
  @host.put(
    b,
    "removeEventListener",
    v(fn() -> V { @host.put(b, "listener", @values.absent) }),
  )
  |> ignore
  @host.put(
    b,
    "setTimeout",
    v(fn(fn_value : V) -> V {
      b.set_with_string("timer", fn_value)
      return v(1)
    }),
  )
  |> ignore
  @host.put(
    b,
    "clearTimeout",
    v(fn() -> V { @host.put(b, "timer", @values.absent) }),
  )
  |> ignore
  return b
}

///|
pub fn lesson_receiver_test_send(
  b : V,
  origin : V,
  correct : V,
  nonce : V,
  payload : V,
) -> V {
  @host.optional_method(b, "listener", [
    obj([
      ("origin", origin),
      ("source", if truthy(correct) { @web.get(b, "opener") } else { obj([]) }),
      (
        "data",
        obj([
          ("kind", v("moonproj.lesson-handoff.v1")),
          ("nonce", nonce),
          ("payload", payload),
        ]),
      ),
    ]),
  ])
}

///|
pub fn lesson_receiver_test_listening(b : V) -> V {
  v(!(!truthy(@web.get(b, "listener"))))
}

///|
pub fn task_handoff_http_fixture(url : V, body : V) -> V {
  v(
    @web.immediate(() => {
      @web.call(@web.global("JSON"), "stringify", [
        obj([
          ("ok", v(@host.same(url, v("/api/bookkeeper/lessons/task-handoff")))),
          ("status", v(200)),
          (
            "body",
            @web.call(@web.global("JSON"), "stringify", [
              obj([
                ("schema", v("moonbook.outcome-lesson-operation.v1")),
                ("ok", v(true)),
                ("operation", v("task-handoff")),
                (
                  "result",
                  obj([
                    ("contract_version", v("moonbook.task-lesson-readback.v1")),
                    ("handoff", @web.call(@web.global("JSON"), "parse", [body])),
                    ("sources", @host.sequence([])),
                    ("pending", @host.sequence([])),
                    ("state", v("reviewed_source_missing")),
                    ("activation_authorized", v(false)),
                    ("external_side_effects_applied", v(false)),
                  ]),
                ),
              ]),
            ]),
          ),
        ]),
      ])
    }),
  )
}
