///|
let recovery_source : V = @web.element("notebook-recovery-source")

///|
let recovery_target : V = @web.element("notebook-recovery-target")

///|
let recovery_review : V = @web.element("notebook-recovery-review")

///|
let recovery_message : V = @web.element("notebook-recovery-message")

///|
let recovery_preview : V = @web.element("notebook-recovery-preview")

///|
let recovery_summary : V = @web.element("notebook-recovery-summary")

///|
let recovery_original : V = @web.element("notebook-recovery-original")

///|
let recovery_current : V = @web.element("notebook-recovery-current")

///|
let recovery_mode : V = @web.element("notebook-recovery-mode")

///|
let recovery_result : V = @web.element("notebook-recovery-result")

///|
let recovery_apply : V = @web.element("notebook-recovery-apply")

///|
fn recovery_option(value : V, label : V) -> V {
  let option : V = @web.call(@web.global("document"), "createElement", [
    v("option"),
  ])
  option.set_with_string("value", value)
  option.set_with_string("textContent", label)
  return option
}

///|
fn refresh_recovery_sources(current : V) -> V {
  let prior : V = @web.opt(recovery_source, "value")
  let removed : V = @web.call(
    @host.sequence(
      @host.spread([v(@web.call(@web.global("Array"), "from", [current]))]).cast(),
    ),
    "filter",
    [
      v((arg_0 : V) => {
        let group_35326 : V = arg_0
        let path : V = @web.opt(group_35326, "0")
        let text : V = @web.opt(group_35326, "1")
        @host.then_value(@host.then_value(path, () => text), () => {
          v(
            !truthy(
              @web.call(@web.opt(data, "pages"), "some", [
                v((page : V) => v(same(@web.opt(page, "path"), path))),
              ]),
            ),
          )
        })
      }),
    ],
  )
  @web.invoke(recovery_source, "replaceChildren", [
    recovery_option(v(""), v("Choose a removed-chapter note…")),
  ])
  for element_35511 in @host.entries(removed) {
    let group_35511 : V = element_35511
    let path : V = @web.opt(group_35511, "0")
    @web.invoke(recovery_source, "append", [recovery_option(path, path)])
  }
  @host.put(
    recovery_source,
    "value",
    if truthy(
        @web.call(removed, "some", [
          v((arg_0 : V) => {
            let group_35622 : V = arg_0
            let path : V = @web.opt(group_35622, "0")
            v(same(path, prior))
          }),
        ]),
      ) {
      prior
    } else {
      v("")
    },
  )
  |> ignore
  recovery_source.set_with_string(
    "disabled",
    v(!truthy(@web.opt(removed, "length"))),
  )
  recovery_target.set_with_string(
    "disabled",
    v(!truthy(@web.opt(@web.opt(data, "pages"), "length"))),
  )
  recovery_review.set_with_string(
    "disabled",
    @host.fallback(v(!truthy(@web.opt(removed, "length"))), () => {
      v(!truthy(@web.opt(@web.opt(data, "pages"), "length")))
    }),
  )
  @web.undef()
}

///|
fn clear_recovery() -> V {
  recovery_pending.val = @values.absent
  recovery_preview.set_with_string("hidden", v(true))
  recovery_apply.set_with_string("disabled", v(true))
  recovery_mode.set_with_string("value", v(""))
  recovery_result.set_with_string("textContent", v(""))
  @web.undef()
}

///|
fn prepare_recovery(source : V, target : V, current : V, arg_3 : V) -> V {
  let message : V = @host.default_value(arg_3, () => v(""))
  clear_recovery() |> ignore
  if truthy(
      @host.fallback(
        @host.fallback(v(!truthy(source)), () => {
          @web.call(@web.opt(data, "pages"), "some", [
            v((page : V) => v(same(@web.opt(page, "path"), source))),
          ])
        }),
        () => v(!truthy(@web.call(current, "get", [source]))),
      ),
    ) {
    recovery_message.set_with_string(
      "textContent",
      v("Choose an available removed-chapter note. Nothing was saved."),
    )
    return @web.undef()
  }
  if !truthy(
      @web.call(@web.opt(data, "pages"), "some", [
        v((page : V) => v(same(@web.opt(page, "path"), target))),
      ]),
    ) {
    recovery_message.set_with_string(
      "textContent",
      v("Choose a current destination chapter. Nothing was saved."),
    )
    return @web.undef()
  }
  let original : V = @web.call(current, "get", [source])
  let existing : V = @host.fallback(@web.call(current, "get", [target]), () => {
    v("")
  })
  recovery_pending.val = obj([
    ("source", source),
    ("target", target),
    ("current", current),
    ("original", original),
    ("existing", existing),
  ])
  recovery_summary.set_with_string(
    "textContent",
    @host.combine(
      @host.combine(
        @host.combine(@host.combine(v("From: "), source), v(" → To: ")),
        target,
      ),
      v(
        ". The original note is retained. Only the destination note will be saved.",
      ),
    ),
  )
  recovery_original.set_with_string("textContent", original)
  recovery_current.set_with_string(
    "textContent",
    @host.fallback(existing, () => v("(No destination note)")),
  )
  @web.invoke(recovery_mode, "replaceChildren", [
    recovery_option(v(""), v("Choose after reviewing both notes…")),
  ])
  if truthy(existing) {
    @web.invoke(recovery_mode, "append", [
      recovery_option(v("append"), v("Append original after current note")),
      recovery_option(v("replace"), v("Replace current note with original")),
    ])
  } else {
    @web.invoke(recovery_mode, "append", [
      recovery_option(v("copy"), v("Copy original into empty destination")),
    ])
  }
  recovery_mode.set_with_string("value", v(""))
  recovery_preview.set_with_string("hidden", v(false))
  recovery_message.set_with_string(
    "textContent",
    @host.combine(
      message,
      v(
        "Preview only. Choose how to recover, then review the exact resulting text before saving. Unrelated drafts stay unsaved.",
      ),
    ),
  )
  @web.undef()
}

///|
fn recovery_text() -> V {
  if !truthy(recovery_pending.val) {
    return @values.absent
  }
  let group_37575 : V = recovery_pending.val
  let existing : V = @web.opt(group_37575, "existing")
  let original : V = @web.opt(group_37575, "original")
  if truthy(
      @host.fallback(
        @host.then_value(v(!truthy(existing)), () => {
          v(same(@web.opt(recovery_mode, "value"), v("copy")))
        }),
        () => {
          @host.then_value(existing, () => {
            v(same(@web.opt(recovery_mode, "value"), v("replace")))
          })
        },
      ),
    ) {
    return original
  }
  if truthy(
      @host.then_value(existing, () => {
        v(same(@web.opt(recovery_mode, "value"), v("append")))
      }),
    ) {
    return @host.combine(@host.combine(existing, v("\n\n")), original)
  }
  return @values.absent
}
