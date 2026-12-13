///|
using @values {type V, v, truthy, string, obj}

///|
using @host {same}

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let clone : V = v((v_value : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @web.call(@web.global("JSON"), "stringify", [v_value]),
  ])
})

///|
let context : V = v(() => {
  obj([
    ("eligible", v(true)),
    (
      "binding",
      obj([
        ("change_id", v("first-change")),
        ("rehearsal_epoch", v("first-epoch")),
        (
          "original",
          obj([
            ("record_id", v("lesson")),
            ("record_version", v("2")),
            ("record_digest", v("digest")),
          ]),
        ),
        ("record", obj([("payload", v("exact accepted guidance"))])),
        ("current", v("current")),
        ("head", v("head")),
        ("accepted_reviews", @host.sequence([v("review")])),
        ("reviews", @host.sequence([v("named human")])),
        (
          "fields",
          obj([
            ("guidance", v("Original guidance")),
            ("reason", v("")),
            ("applicability", v("customer=A")),
            ("invalidation", v("")),
          ]),
        ),
      ]),
    ),
  ])
})

///|
let fields : V = v(() => {
  obj([
    ("title", v("Correction 東京 <&>")),
    ("version", v("3")),
    ("guidance", v("Original guidance")),
    ("reason", v("")),
    ("applicability", v("customer=A")),
    ("invalidation", v("")),
  ])
})

///|
let rehearsal : V = v(() => {
  obj([
    ("revision", v(12)),
    ("staged", v(true)),
    ("preview", obj([("ready", v(true)), ("activation_authorized", v(true))])),
    ("guidance", v("Revised exact rule\n")),
    ("rationale", v("Keep known case and fix adverse case")),
    (
      "cases",
      @host.sequence([
        obj([
          ("id", v("case-1")),
          ("kind", v("useful")),
          ("name", v("Known case")),
          ("input", v("Known task")),
          ("original", v("Source: useful")),
          ("revised", v("Source: useful")),
          ("required", v("Source:")),
          ("forbidden", v("invented")),
        ]),
        obj([
          ("id", v("case-8")),
          ("kind", v("adverse")),
          ("name", v("Adverse")),
          ("input", v("Uncertain task")),
          ("original", v("invented")),
          ("revised", v("Source: uncertain")),
          ("required", v("Source:")),
          ("forbidden", v("invented")),
        ]),
      ]),
    ),
    (
      "intake",
      obj([
        ("text", v("CSV not imported yet")),
        ("preview", obj([("ready", v(true))])),
      ]),
    ),
  ])
})

///|
fn fixture() -> V {
  let data : V = @web.create("Map", [])
  let mut blocked : V = v(false)
  let mut writes : V = v(0)
  let storage : V = obj([
    (
      "getItem",
      v((k : V) => {
        if truthy(blocked) {
          abort(
            string(@host.invoke(@web.global("Error"), [v("Storage denied")])),
          )
        }
        return @host.coalesce(@web.call(data, "get", [k]), () => @values.absent)
      }),
    ),
    (
      "setItem",
      v((k : V, v_value : V) => {
        if truthy(blocked) {
          abort(
            string(@host.invoke(@web.global("Error"), [v("Quota exceeded")])),
          )
        }
        ({
          let prior = writes
          ({
            writes = @host.combine(writes, v(1))
            writes
          })
          |> ignore
          prior
        })
        |> ignore
        @web.call(data, "set", [k, v_value]) |> ignore
        @web.undef()
      }),
    ),
    (
      "removeItem",
      v((k : V) => {
        if truthy(blocked) {
          abort(
            string(@host.invoke(@web.global("Error"), [v("Storage denied")])),
          )
        }
        @web.call(data, "delete", [k]) |> ignore
        @web.undef()
      }),
    ),
  ])
  let fn_value : V = v((text : V) => {
    @bridges.lesson_correction_draft_storage_json(
      text,
      obj([("localStorage", storage)]),
    )
  })
  let call : V = v((operation : V, arg_1 : V) => {
    let extra : V = @host.default_value(arg_1, () => obj([]))
    @web.call(@web.global("JSON"), "parse", [
      @host.invoke(fn_value, [
        @web.call(@web.global("JSON"), "stringify", [
          @host.merge([
            obj([
              ("operation", operation),
              ("workspace", v("/books/a")),
              ("lesson_id", v("lesson")),
              ("context", @host.invoke(context, [])),
              ("fields", @host.invoke(fields, [])),
              ("current", v(true)),
              ("pristine", v(true)),
              ("rehearsal", @host.invoke(rehearsal, [])),
              ("recovery", @values.absent),
              ("retained", obj([("items", @host.sequence([]))])),
            ]),
            extra,
            obj([]),
          ]),
        ]),
      ]),
    ])
  })
  return obj([
    ("call", call),
    ("data", data),
    (
      "block",
      v((v_value : V) => {
        ({
          blocked = v_value
          blocked
        })
        |> ignore
        @web.undef()
      }),
    ),
    ("writes", v(() => { return writes })),
  ])
}

///|
/// explicit save and reload resume exact authoring, with fresh ownership and no carried authority
fn check_explicit_save_and_reload_resume_exact_authoring_with() -> V {
  let f : V = fixture()
  let saved : V = @web.call(f, "call", [v("save")])
  @web.call(assertion, "equal", [@web.opt(saved, "error"), @web.undef()])
  |> ignore
  @web.call(assertion, "equal", [@web.call(f, "writes", []), v(1)]) |> ignore
  let checked : V = @web.call(f, "call", [v("read")])
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(@web.opt(checked, "recovery"), "draft"), "fields"),
      "title",
    ),
    v("Correction 東京 <&>"),
  ])
  |> ignore
  let ctx : V = @host.invoke(context, [])
  @host.put(@web.opt(ctx, "binding"), "change_id", v("new-change")) |> ignore
  @host.put(@web.opt(ctx, "binding"), "rehearsal_epoch", v("new-epoch"))
  |> ignore
  let resumed : V = @web.call(f, "call", [
    v("resume"),
    obj([
      ("rehearsal", @values.absent),
      ("recovery", @web.opt(checked, "recovery")),
      ("context", ctx),
    ]),
  ])
  @web.call(assertion, "equal", [@web.opt(resumed, "error"), @web.undef()])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(resumed, "fields"),
    @host.invoke(fields, []),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(resumed, "rehearsal"), "guidance"),
    @web.opt(@host.invoke(rehearsal, []), "guidance"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(resumed, "rehearsal"), "cases"), v(1)),
      "id",
    ),
    v("case-2"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(resumed, "rehearsal"), "binding"), "change_id"),
    v("new-change"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(resumed, "rehearsal"), "binding"),
      "rehearsal_epoch",
    ),
    v("new-epoch"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(resumed, "rehearsal"), "preview"),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(resumed, "rehearsal"), "staged"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(resumed, "rehearsal"), "intake"), "preview"),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@web.opt(resumed, "rehearsal"), "intake"), "text"),
    v("CSV not imported yet"),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.call(f, "writes", []), v(1)]) |> ignore
  let raw : V = @host.lookup(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(@web.opt(f, "data"), "values", []),
          ]),
        ),
      ]).cast(),
    ),
    v(0),
  )
  @host.invoke(assertion, [
    v(!truthy(@web.call(raw, "includes", [v("activation_authorized")]))),
  ])
  |> ignore
  @host.invoke(assertion, [
    v(!truthy(@web.call(raw, "includes", [v("first-change")]))),
  ])
  |> ignore
  @host.invoke(assertion, [
    v(!truthy(@web.call(raw, "includes", [v("first-epoch")]))),
  ])
  |> ignore
  @web.undef()
}

///|
/// incomplete case and Unicode remain exact and can be completed later
fn check_incomplete_case_and_unicode_remain_exact_and_can() -> V {
  let f : V = fixture()
  let r : V = @host.invoke(rehearsal, [])
  @host.put(@host.lookup(@web.opt(r, "cases"), v(1)), "revised", v(""))
  |> ignore
  @host.put(@host.lookup(@web.opt(r, "cases"), v(1)), "required", v(""))
  |> ignore
  @host.put(r, "guidance", v("  Draft 東京\n<&>  ")) |> ignore
  let saved : V = @web.call(f, "call", [v("save"), obj([("rehearsal", r)])])
  let resumed : V = @web.call(f, "call", [
    v("resume"),
    obj([
      ("rehearsal", @values.absent),
      ("recovery", @web.opt(saved, "recovery")),
    ]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@web.opt(resumed, "rehearsal"), "cases"), v(1)),
      "revised",
    ),
    v(""),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(resumed, "rehearsal"), "guidance"),
    @web.opt(r, "guidance"),
  ])
  |> ignore
  @web.undef()
}

///|
/// separate Book workspaces and lesson identities have separate slots
fn check_separate_book_workspaces_and_lesson_identities_have_separate() -> V {
  let f : V = fixture()
  @web.call(f, "call", [v("save")]) |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @web.call(f, "call", [v("read"), obj([("workspace", v("/books/b"))])]),
        "recovery",
      ),
      "raw",
    ),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @web.call(f, "call", [v("read"), obj([("lesson_id", v("other"))])]),
        "recovery",
      ),
      "raw",
    ),
    @values.absent,
  ])
  |> ignore
  @web.undef()
}

///|
/// save will not overwrite an unchecked copy; checked explicit replace works
fn check_save_will_not_overwrite_an_unchecked_copy_checked() -> V {
  let f : V = fixture()
  let saved : V = @web.call(f, "call", [v("save")])
  let before : V = @host.lookup(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(@web.opt(f, "data"), "values", []),
          ]),
        ),
      ]).cast(),
    ),
    v(0),
  )
  @web.call(assertion, "match", [
    @web.opt(@web.call(f, "call", [v("save")]), "error"),
    @web.create("RegExp", [v("has not been checked"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @host.lookup(
      @host.sequence(
        @host.spread([
          v(
            @web.call(@web.global("Array"), "from", [
              @web.call(@web.opt(f, "data"), "values", []),
            ]),
          ),
        ]).cast(),
      ),
      v(0),
    ),
    before,
  ])
  |> ignore
  let r : V = @host.invoke(rehearsal, [])
  @host.put(r, "rationale", v("new rationale")) |> ignore
  let next : V = @web.call(f, "call", [
    v("save"),
    obj([("recovery", @web.opt(saved, "recovery")), ("rehearsal", r)]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(@web.opt(next, "recovery"), "draft"), "rehearsal"),
      "rationale",
    ),
    v("new rationale"),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.call(f, "writes", []), v(2)]) |> ignore
  @web.undef()
}

///|
/// another tab save invalidates old resume, replace, and forget; bytes and live draft stay intact
fn check_another_tab_save_invalidates_old_resume_replace_and() -> V {
  let f : V = fixture()
  let saved : V = @web.call(f, "call", [v("save")])
  let r : V = @host.invoke(rehearsal, [])
  @host.put(r, "guidance", v("another tab")) |> ignore
  let newer : V = @web.call(f, "call", [
    v("save"),
    obj([("recovery", @web.opt(saved, "recovery")), ("rehearsal", r)]),
  ])
  for
    operation in @host.entries(
      @host.sequence([v("save"), v("resume"), v("forget")]),
    ) {
    @web.call(assertion, "match", [
      @web.opt(
        @web.call(f, "call", [
          operation,
          obj([
            ("recovery", @web.opt(saved, "recovery")),
            (
              "rehearsal",
              if truthy(v(same(operation, v("resume")))) {
                @values.absent
              } else {
                @host.invoke(rehearsal, [])
              },
            ),
          ]),
        ]),
        "error",
      ),
      @web.create("RegExp", [v("changed"), v("")]),
    ])
    |> ignore
  }
  @web.call(assertion, "equal", [
    @host.lookup(
      @host.sequence(
        @host.spread([
          v(
            @web.call(@web.global("Array"), "from", [
              @web.call(@web.opt(f, "data"), "values", []),
            ]),
          ),
        ]).cast(),
      ),
      v(0),
    ),
    @web.opt(@web.opt(newer, "recovery"), "raw"),
  ])
  |> ignore
  @web.undef()
}

///|
/// repeat checked save is idempotent and remove preserves the caller draft
fn check_repeat_checked_save_is_idempotent_and_remove_preserves() -> V {
  let f : V = fixture()
  let saved : V = @web.call(f, "call", [v("save")])
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(
        @web.call(f, "call", [
          v("save"),
          obj([("recovery", @web.opt(saved, "recovery"))]),
        ]),
        "recovery",
      ),
      "raw",
    ),
    @web.opt(@web.opt(saved, "recovery"), "raw"),
  ])
  |> ignore
  let before : V = @host.invoke(rehearsal, [])
  let result : V = @web.call(f, "call", [
    v("forget"),
    obj([("recovery", @web.opt(saved, "recovery")), ("rehearsal", before)]),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(result, "recovery"), "raw"),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [before, @host.invoke(rehearsal, [])])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(@web.opt(f, "data"), "size"), v(0)])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(f, "call", [
        v("forget"),
        obj([("recovery", @web.opt(saved, "recovery"))]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("changed"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// active or independently edited fresh revisions cannot be clobbered by resume
fn check_active_or_independently_edited_fresh_revisions_cannot_be() -> V {
  let f : V = fixture()
  let saved : V = @web.call(f, "call", [v("save")])
  for
    extra in @host.entries(
      @host.sequence([
        obj([("rehearsal", @host.invoke(rehearsal, []))]),
        obj([("rehearsal", @values.absent), ("pristine", v(false))]),
      ]),
    ) {
    @web.call(assertion, "match", [
      @web.opt(
        @web.call(f, "call", [
          v("resume"),
          @host.merge([
            obj([("recovery", @web.opt(saved, "recovery"))]),
            extra,
            obj([]),
          ]),
        ]),
        "error",
      ),
      @web.create("RegExp", [v("current edits were not replaced"), v("")]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// changed accepted record, current selection, history or review prevents restored learning
fn check_changed_accepted_record_current_selection_history_or_review() -> V {
  for
    key in @host.entries(
      @host.sequence([
        v("record"),
        v("original"),
        v("current"),
        v("head"),
        v("accepted_reviews"),
        v("reviews"),
      ]),
    ) {
    let f : V = fixture()
    let saved : V = @web.call(f, "call", [v("save")])
    let ctx : V = @host.invoke(context, [])
    @host.put(@web.opt(ctx, "binding"), string(key), v("changed")) |> ignore
    let result : V = @web.call(f, "call", [
      v("resume"),
      obj([
        ("context", ctx),
        ("rehearsal", @values.absent),
        ("recovery", @web.opt(saved, "recovery")),
      ]),
    ])
    @web.call(assertion, "match", [
      @web.opt(result, "error"),
      @web.create("RegExp", [v("changed"), v("")]),
    ])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(result, "rehearsal"), @web.undef()])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(@web.opt(f, "data"), "size"), v(1)])
    |> ignore
  }
  @web.undef()
}

///|
/// unaccepted and stale rehearsals never save
fn check_unaccepted_and_stale_rehearsals_never_save() -> V {
  let f : V = fixture()
  let ctx : V = @host.invoke(context, [])
  @host.put(ctx, "eligible", v(false)) |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(f, "call", [v("save"), obj([("context", ctx)])]),
      "error",
    ),
    @web.create("RegExp", [v("named-human"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(f, "call", [v("save"), obj([("current", v(false))])]),
      "error",
    ),
    @web.create("RegExp", [v("current contrasting"), v("")]),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(@web.opt(f, "data"), "size"), v(0)])
  |> ignore
  @web.undef()
}

///|
/// malformed, unknown-version, extra authority and oversized saved drafts are kept but not resumed
fn check_malformed_unknown_version_extra_authority_and_oversized_saved() -> V {
  for
    mutate in @host.entries(
      @host.sequence([
        v(() => v("{")),
        v((d : V) => {
          @web.call(@web.global("JSON"), "stringify", [
            @host.merge([obj([]), d, obj([("schema", v("v9"))])]),
          ])
        }),
        v((d : V) => {
          @web.call(@web.global("JSON"), "stringify", [
            @host.merge([obj([]), d, obj([("accepted", v(true))])]),
          ])
        }),
        v((d : V) => {
          @host.put(
            @web.opt(d, "rehearsal"),
            "preview",
            obj([("ready", v(true))]),
          )
          |> ignore
          return @web.call(@web.global("JSON"), "stringify", [d])
        }),
        v((d : V) => {
          @host.put(
            @host.lookup(@web.opt(@web.opt(d, "rehearsal"), "cases"), v(0)),
            "input",
            @web.call(v("x"), "repeat", [v(8193)]),
          )
          |> ignore
          return @web.call(@web.global("JSON"), "stringify", [d])
        }),
        v(() => @web.call(v("x"), "repeat", [v(524289)])),
      ]),
    ) {
    let f : V = fixture()
    let saved : V = @web.call(f, "call", [v("save")])
    let key : V = @host.lookup(
      @host.sequence(
        @host.spread([
          v(
            @web.call(@web.global("Array"), "from", [
              @web.call(@web.opt(f, "data"), "keys", []),
            ]),
          ),
        ]).cast(),
      ),
      v(0),
    )
    let raw : V = @host.invoke(mutate, [
      @host.invoke(clone, [@web.opt(@web.opt(saved, "recovery"), "draft")]),
    ])
    @web.call(@web.opt(f, "data"), "set", [key, raw]) |> ignore
    let checked : V = @web.call(f, "call", [v("read")])
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(checked, "recovery"), "draft"),
      @values.absent,
    ])
    |> ignore
    @host.invoke(assertion, [@web.opt(@web.opt(checked, "recovery"), "problem")])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(
        @web.call(f, "call", [
          v("resume"),
          obj([
            ("rehearsal", @values.absent),
            ("recovery", @web.opt(checked, "recovery")),
          ]),
        ]),
        "rehearsal",
      ),
      @web.undef(),
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.call(@web.opt(f, "data"), "get", [key]),
      raw,
    ])
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(
        @web.opt(
          @web.call(f, "call", [
            v("forget"),
            obj([("recovery", @web.opt(checked, "recovery"))]),
          ]),
          "recovery",
        ),
        "raw",
      ),
      @values.absent,
    ])
    |> ignore
  }
  @web.undef()
}

///|
/// mismatched workspace envelope cannot be resumed from a copied storage slot
fn check_mismatched_workspace_envelope_cannot_be_resumed_from_a() -> V {
  let f : V = fixture()
  let saved : V = @web.call(f, "call", [v("save")])
  let key : V = @host.lookup(
    @host.sequence(
      @host.spread([
        v(
          @web.call(@web.global("Array"), "from", [
            @web.call(@web.opt(f, "data"), "keys", []),
          ]),
        ),
      ]).cast(),
    ),
    v(0),
  )
  let d : V = @host.invoke(clone, [
    @web.opt(@web.opt(saved, "recovery"), "draft"),
  ])
  @host.put(d, "workspace", v("/books/other")) |> ignore
  @web.call(@web.opt(f, "data"), "set", [
    key,
    @web.call(@web.global("JSON"), "stringify", [d]),
  ])
  |> ignore
  let checked : V = @web.call(f, "call", [v("read")])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(checked, "recovery"), "draft"),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@web.opt(checked, "recovery"), "problem"),
    @web.create("RegExp", [v("another Book"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// storage refusal and quota failures never claim save or alter text
fn check_storage_refusal_and_quota_failures_never_claim_save() -> V {
  let f : V = fixture()
  @web.call(f, "block", [v(true)]) |> ignore
  for
    op in @host.entries(
      @host.sequence([v("save"), v("read"), v("resume"), v("forget")]),
    ) {
    @host.invoke(assertion, [@web.opt(@web.call(f, "call", [op]), "error")])
    |> ignore
  }
  @web.call(assertion, "equal", [@web.opt(@web.opt(f, "data"), "size"), v(0)])
  |> ignore
  @web.call(assertion, "equal", [@web.call(f, "writes", []), v(0)]) |> ignore
  @web.undef()
}

///|
/// retained example provenance and immutable baseline are rechecked against current evidence
fn check_retained_example_provenance_and_immutable_baseline_are_rechecked() -> V {
  let f : V = fixture()
  let r : V = @host.invoke(rehearsal, [])
  @host.put(
    @host.lookup(@web.opt(r, "cases"), v(0)),
    "retained_from",
    obj([
      ("lesson", obj([("record_digest", v("exact"))])),
      ("source_kind", v("single_example")),
    ]),
  )
  |> ignore
  let saved : V = @web.call(f, "call", [v("save"), obj([("rehearsal", r)])])
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(f, "call", [
        v("resume"),
        obj([
          ("recovery", @web.opt(saved, "recovery")),
          ("rehearsal", @values.absent),
        ]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("retained example"), v("")]),
  ])
  |> ignore
  let original : V = @host.invoke(clone, [
    @host.lookup(@web.opt(r, "cases"), v(0)),
  ])
  @web.call(@web.global("Reflect"), "deleteProperty", [original, v("revised")])
  |> ignore
  let ok : V = @web.call(f, "call", [
    v("resume"),
    obj([
      ("recovery", @web.opt(saved, "recovery")),
      ("rehearsal", @values.absent),
      ("retained", obj([("items", @host.sequence([original]))])),
    ]),
  ])
  @web.call(assertion, "equal", [@web.opt(ok, "error"), @web.undef()]) |> ignore
  @host.put(original, "original", v("tampered")) |> ignore
  @web.call(assertion, "match", [
    @web.opt(
      @web.call(f, "call", [
        v("resume"),
        obj([
          ("recovery", @web.opt(saved, "recovery")),
          ("rehearsal", @values.absent),
          ("retained", obj([("items", @host.sequence([original]))])),
        ]),
      ]),
      "error",
    ),
    @web.create("RegExp", [v("retained example"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
/// invalid and oversize open data rejects atomically with no silent truncation
fn check_invalid_and_oversize_open_data_rejects_atomically_with() -> V {
  for
    mutate in @host.entries(
      @host.sequence([
        v((r : V) => {
          @host.put(r, "guidance", @web.call(v("x"), "repeat", [v(8193)]))
        }),
        v((r : V) => {
          @host.put(
            @host.lookup(@web.opt(r, "cases"), v(0)),
            "name",
            @web.call(v("x"), "repeat", [v(257)]),
          )
        }),
        v((r : V) => {
          @host.put(
            @host.lookup(@web.opt(r, "cases"), v(0)),
            "kind",
            v("accepted"),
          )
        }),
        v((r : V) => @web.call(@web.opt(r, "cases"), "pop", [])),
        v((r : V) => {
          @host.put(
            @web.opt(r, "intake"),
            "text",
            @web.call(v("x"), "repeat", [v(131073)]),
          )
        }),
      ]),
    ) {
    let f : V = fixture()
    let r : V = @host.invoke(rehearsal, [])
    @host.invoke(mutate, [r]) |> ignore
    @host.invoke(assertion, [
      @web.opt(
        @web.call(f, "call", [v("save"), obj([("rehearsal", r)])]),
        "error",
      ),
    ])
    |> ignore
    @web.call(assertion, "equal", [@web.opt(@web.opt(f, "data"), "size"), v(0)])
    |> ignore
  }
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "explicit save and reload resume exact authoring, with fresh ownership and no carried authority",
    ),
    v(check_explicit_save_and_reload_resume_exact_authoring_with),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("incomplete case and Unicode remain exact and can be completed later"),
    v(check_incomplete_case_and_unicode_remain_exact_and_can),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("separate Book workspaces and lesson identities have separate slots"),
    v(check_separate_book_workspaces_and_lesson_identities_have_separate),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "save will not overwrite an unchecked copy; checked explicit replace works",
    ),
    v(check_save_will_not_overwrite_an_unchecked_copy_checked),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "another tab save invalidates old resume, replace, and forget; bytes and live draft stay intact",
    ),
    v(check_another_tab_save_invalidates_old_resume_replace_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("repeat checked save is idempotent and remove preserves the caller draft"),
    v(check_repeat_checked_save_is_idempotent_and_remove_preserves),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "active or independently edited fresh revisions cannot be clobbered by resume",
    ),
    v(check_active_or_independently_edited_fresh_revisions_cannot_be),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "changed accepted record, current selection, history or review prevents restored learning",
    ),
    v(check_changed_accepted_record_current_selection_history_or_review),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("unaccepted and stale rehearsals never save"),
    v(check_unaccepted_and_stale_rehearsals_never_save),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "malformed, unknown-version, extra authority and oversized saved drafts are kept but not resumed",
    ),
    v(check_malformed_unknown_version_extra_authority_and_oversized_saved),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "mismatched workspace envelope cannot be resumed from a copied storage slot",
    ),
    v(check_mismatched_workspace_envelope_cannot_be_resumed_from_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v("storage refusal and quota failures never claim save or alter text"),
    v(check_storage_refusal_and_quota_failures_never_claim_save),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "retained example provenance and immutable baseline are rechecked against current evidence",
    ),
    v(check_retained_example_provenance_and_immutable_baseline_are_rechecked),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "invalid and oversize open data rejects atomically with no silent truncation",
    ),
    v(check_invalid_and_oversize_open_data_rejects_atomically_with),
  ])
  |> ignore
}
