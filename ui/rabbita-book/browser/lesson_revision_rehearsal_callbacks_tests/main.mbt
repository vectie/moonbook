///|
using @values {type V, v, truthy, number, string, obj}

///|
using @host {same}

///|
let fs : V = @testkit.require_module("fs")

///|
let vm : V = @testkit.require_module("vm")

///|
let crypto : V = @testkit.require_module("crypto")

///|
let test_value : V = @testkit.require_module("node:test")

///|
let assertion : V = @testkit.require_module("node:assert/strict")

///|
let bundle : V = @web.opt(
  @web.opt(@web.global("process"), "env"),
  "BOOK_BUNDLE",
)

///|
let code : V = @web.call(fs, "readFileSync", [bundle, v("utf8")])

///|
let realm : V = create_realm()

///|
fn create_realm() -> V {
  let jsdom = @testkit.require_module("../ui/rabbita-book/node_modules/jsdom")
  let doc : V = @web.get(jsdom, "JSDOM").new(["<!doctype html>"])
  @web.get(doc, "window")
}

///|
fn input_target(value : V) -> V {
  let node = @web.call(@web.get(realm, "document"), "createElement", [
    v("textarea"),
  ])
  node.set_with_string("value", value)
  node
}

///|
let execution : V = obj([])

///|
fn resolve_module(name : String) -> V {
  if name != "node:module" {
    abort("Unexpected whitebox import " + name)
  }
  let load = (key : String) => {
    if key != "#test-dom" {
      abort("Unexpected fixture import " + key)
    }
    let harness = @testkit.require_module(
      "../ui/rabbita-book/test-dom-harness.mjs",
    )
    obj([
      (
        "renderWithDOM",
        v((mount : V, normalize : V) => {
          @web.call(harness, "renderWithDOM", [
            mount,
            normalize,
            @web.get(execution, "context"),
          ])
        }),
      ),
    ])
  }
  obj([("createRequire", v((_ : V) => v(load)))])
}

///|
let c : V = prepare()

///|
fn prepare() -> V {
  let context = @web.call(vm, "createContext", [
    obj([
      ("require", v(resolve_module)),
      ("setTimeout", @web.global("setTimeout")),
      ("clearTimeout", @web.global("clearTimeout")),
      ("queueMicrotask", @web.global("queueMicrotask")),
      ("MouseEvent", @web.get(realm, "MouseEvent")),
      ("Element", @web.get(realm, "Element")),
      ("HTMLInputElement", @web.get(realm, "HTMLInputElement")),
      ("HTMLSelectElement", @web.get(realm, "HTMLSelectElement")),
      ("exports", obj([])),
      (
        "process",
        obj([
          (
            "cwd",
            v(() => {
              @web.call(@testkit.require_module("node:path"), "resolve", [
                @web.get(@testkit.file_meta(), "dirname"),
                v("../ui/rabbita-book"),
              ])
            }),
          ),
          (
            "argv",
            @host.sequence([
              v("node"),
              v("review"),
              @web.call(@web.global("JSON"), "stringify", [
                obj([("file_and_index", @host.sequence([]))]),
              ]),
            ]),
          ),
          ("stdout", obj([("write", v(() => @web.undef()))])),
          ("stderr", obj([("write", v(() => @web.undef()))])),
          ("exit", v((code : V) => (abort("exit " + string(code)) : V))),
        ]),
      ),
      ("console", @web.global("console")),
      ("TextEncoder", @web.global("TextEncoder")),
      ("TextDecoder", @web.global("TextDecoder")),
      ("URL", @web.global("URL")),
      ("URLSearchParams", @web.global("URLSearchParams")),
      ("Uint8Array", @web.global("Uint8Array")),
      ("ArrayBuffer", @web.global("ArrayBuffer")),
      ("crypto", @web.opt(crypto, "webcrypto")),
    ]),
  ])
  execution.set_with_string("context", context)
  @web.invoke(vm, "runInContext", [
    code,
    context,
    obj([("filename", bundle), ("timeout", v(5000))]),
  ])
  context
}

///|
let fn_value : V = v((suffix : V) => {
  let keys : V = @web.call(
    @web.call(@web.global("Object"), "keys", [c]),
    "filter",
    [
      v((k : V) => {
        v(
          !string(k).contains("7browser8fixtures") &&
          string(k).has_suffix(string(suffix)),
        )
      }),
    ],
  )
  if truthy(@web.opt(keys, "length")) {
    @web.call(assertion, "equal", [@web.opt(keys, "length"), v(1), suffix])
    |> ignore
    return @host.lookup(c, @host.lookup(keys, v(0)))
  }
  let lexical : V = @host.sequence(
    @host.spread([
      v(
        @web.call(@web.global("Array"), "from", [
          @web.create("Set", [
            @web.call(
              @web.call(
                @host.sequence(
                  @host.spread([
                    v(
                      @web.call(@web.global("Array"), "from", [
                        @web.call(code, "matchAll", [
                          @web.create("RegExp", [
                            v("(?:const|function)\\s+([A-Za-z_$][\\w$]*)"),
                            v("g"),
                          ]),
                        ]),
                      ]),
                    ),
                  ]).cast(),
                ),
                "map",
                [v((m : V) => @host.lookup(m, v(1)))],
              ),
              "filter",
              [
                v((k : V) => {
                  v(
                    !string(k).contains("7browser8fixtures") &&
                    string(k).has_suffix(string(suffix)),
                  )
                }),
              ],
            ),
          ]),
        ]),
      ),
    ]).cast(),
  )
  @web.call(assertion, "equal", [@web.opt(lexical, "length"), v(1), suffix])
  |> ignore
  return @web.call(vm, "runInContext", [@host.lookup(lexical, v(0)), c])
})

///|
let json : V = v((x : V) => {
  @web.call(@web.global("JSON"), "parse", [
    @host.invoke(@host.invoke(fn_value, [v("json4Json17stringify_2einner")]), [
      x,
      v(false),
      v(0),
      @web.undef(),
    ]),
  ])
})

///|
let step : V = @host.invoke(fn_value, [v("snapshot__test__step")])

///|
let rehearse : V = v((m : V, k : V, arg_2 : V, arg_3 : V, arg_4 : V) => {
  let f : V = @host.default_value(arg_2, () => v(""))
  let v_value : V = @host.default_value(arg_3, () => v(""))
  let id : V = @host.default_value(arg_4, () => v(""))
  @host.invoke(
    @host.invoke(fn_value, [v("revision__rehearsal__test__step_2einner")]),
    [m, k, f, v_value, id],
  )
})

///|
let ready : V = @host.invoke(fn_value, [v("revision__rehearsal__test__ready")])

///|
let draft : V = v((m : V) => {
  @host.invoke(json, [
    @web.opt(
      @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "change"),
      "revision_rehearsal",
    ),
  ])
})

///|
let payload : V = v((m : V) => {
  let r : V = @host.invoke(
    @host.invoke(fn_value, [v("lesson__history__payload")]),
    [@web.opt(@web.opt(m, "outcome_lessons"), "history")],
  )
  @web.call(assertion, "equal", [@web.opt(r, "$tag"), v(1)]) |> ignore
  return @host.invoke(json, [@web.opt(r, "_0")])
})

///|
let map : V = v((m : V, key : V) => {
  @web.opt(
    @web.call(@web.opt(m, "entries"), "find", [
      v((e : V) => v(same(@web.opt(e, "key"), key))),
    ]),
    "value",
  )
})

///|
fn children(node : V) -> Array[V] {
  let items = @web.opt(@web.opt(node, "_2"), "_0")
  if !@web.exists(items) {
    return []
  }
  let buf = @web.get(items, "buf")
  let count : Int32 = items.get_with_string("len")
  Array::makei(count, i => buf.get_with_index(i))
}

///|
fn walk_tree(n : V) -> V {
  let nodes = []
  fn walk(node : V) -> Unit {
    nodes.push(node)
    for child in children(node) {
      walk(child)
    }
  }
  walk(n)
  @values.array(nodes)
}

///|
let walk : V = v(walk_tree)

///|
fn text_tree(n : V) -> String {
  if truthy(@web.opt(n, "_1")) {
    children(n).map(text_tree).join("")
  } else {
    @web.field(n, "_0")
  }
}

///|
let text : V = v(text_tree)

///|
let csv_text : V = v(() => {
  @host.invoke(@host.invoke(fn_value, [v("case__csv__test__text")]), [])
})

///|
let csv_preview : V = v(() => {
  @host.invoke(@host.invoke(fn_value, [v("case__csv__test__preview")]), [])
})

///|
let csv_input : V = v((m : V) => {
  @web.call(controls(m), "input", [v("CSV case set · exact pasted text")])
})

///|
fn controls(model : V) -> V {
  let messages : V = @host.sequence([])
  let tree : V = @host.invoke(
    @host.invoke(fn_value, [v("lesson__revision__rehearsal__view")]),
    [v((message : V) => obj([("message", message)])), model],
  )
  let nodes : V = @host.invoke(walk, [tree])
  let invoke : V = v((node : V, kind : V, arg_2 : V) => {
    let event : V = @host.default_value(arg_2, () => {
      (@web.get(realm, "MouseEvent").new(["click"]) : V)
    })
    @host.invoke(
      @host.invoke(map, [@web.opt(@web.opt(node, "_1"), "handlers"), kind]),
      [
        event,
        obj([
          ("self", @values.absent),
          (
            "method_table",
            obj([
              (
                "method_0",
                v((__value : V, cmd : V) => {
                  @web.call(messages, "push", [@web.opt(cmd, "message")])
                }),
              ),
            ]),
          ),
        ]),
      ],
    )
    |> ignore
    @web.call(assertion, "equal", [@web.opt(messages, "length"), v(1)])
    |> ignore
    return @web.call(messages, "shift", [])
  })
  return obj([
    ("nodes", nodes),
    (
      "button",
      v((label : V) => {
        let node : V = @web.call(nodes, "find", [
          v((n : V) => {
            @host.then_value(v(same(@web.opt(n, "_0"), v("button"))), () => {
              @web.call(@host.invoke(text, [n]), "startsWith", [label])
            })
          }),
        ])
        @host.invoke(assertion, [node, label]) |> ignore
        return v(() => @host.invoke(invoke, [node, v("click")]))
      }),
    ),
    (
      "input",
      v((label : V) => {
        let node : V = @web.call(nodes, "find", [
          v((n : V) => {
            @host.then_value(v(same(@web.opt(n, "_0"), v("textarea"))), () => {
              v(
                same(
                  @host.invoke(map, [
                    @web.opt(@web.opt(n, "_1"), "attrs"),
                    v("aria-label"),
                  ]),
                  label,
                ),
              )
            })
          }),
        ])
        @host.invoke(assertion, [node, label]) |> ignore
        return v((value : V) => {
          @host.invoke(invoke, [
            node,
            v("input"),
            obj([
              ("target", input_target(value)),
              ("currentTarget", input_target(value)),
            ]),
          ])
        })
      }),
    ),
  ])
}

///|
/// actual compiled stage callback keeps exact report and duplicate callback cannot mutate it
fn check_actual_compiled_stage_callback_keeps_exact_report_and() -> V {
  let mut m : V = @host.invoke(rehearse, [@host.invoke(ready, []), v("compare")])
  let before : V = @host.invoke(draft, [m])
  let old : V = @web.call(controls(m), "button", [v("Stage exact")])
  ({
    m = @host.invoke(step, [m, @host.invoke(old, [])])
    m
  })
  |> ignore
  let p : V = @host.invoke(payload, [m])
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(
      @web.call(@web.call(@web.opt(p, "reason"), "split", [v("\n")]), "slice", [
        v(1),
      ]),
      "join",
      [v("\n")],
    ),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(p, "lesson"), "guidance"),
    @web.opt(before, "guidance"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(report, "operator_rationale"),
    @web.opt(before, "rationale"),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(report, "cases"), "map", [
      v((x : V) => @web.opt(x, "input")),
    ]),
    @web.call(@web.opt(before, "cases"), "map", [
      v((x : V) => @web.opt(x, "input")),
    ]),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(report, "model_executed"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(report, "activation_authorized"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(m, "outcome_lessons"), "pending"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.invoke(payload, [@host.invoke(step, [m, @host.invoke(old, [])])]),
    p,
  ])
  |> ignore
  @web.undef()
}

///|
/// actual detached input and stage callbacks reject a newer edit within the rehearsal
fn check_actual_detached_input_and_stage_callbacks_reject_a() -> V {
  let mut m : V = @host.invoke(rehearse, [@host.invoke(ready, []), v("compare")])
  let stale : V = controls(m)
  let old_input : V = @web.call(stale, "input", [
    v("Guidance to rehearse · exact text staged"),
  ])
  let old_stage : V = @web.call(stale, "button", [v("Stage exact")])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "input", [
          v("Guidance to rehearse · exact text staged"),
        ]),
        [v("New current guidance")],
      ),
    ])
    m
  })
  |> ignore
  let before : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(old_input, [v("Late old guidance")]),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), before])
  |> ignore
  ({
    m = @host.invoke(step, [m, @host.invoke(old_stage, [])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), before])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(@host.invoke(fn_value, [v("lesson__history__payload")]), [
        @web.opt(@web.opt(m, "outcome_lessons"), "history"),
      ]),
      "$tag",
    ),
    v(0),
  ])
  |> ignore
  @web.undef()
}

///|
/// discard and restart within the same revision reject input callbacks from the prior rehearsal instance
fn check_discard_and_restart_within_the_same_revision_reject() -> V {
  let mut m : V = @host.invoke(
    @host.invoke(fn_value, [v("history__test__change")]),
    [
      @host.invoke(
        @host.invoke(fn_value, [v("history__test__model_2einner")]),
        [v(false)],
      ),
      v("revise"),
    ],
  )
  ({
    m = @host.invoke(rehearse, [m, v("begin")])
    m
  })
  |> ignore
  let old_input : V = @web.call(controls(m), "input", [
    v("Guidance to rehearse · exact text staged"),
  ])
  let old_change : V = @web.opt(
    @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "change"),
    "selection_id",
  )
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Discard local rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Start contrasting-case rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "change"),
      "selection_id",
    ),
    old_change,
  ])
  |> ignore
  let expected : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(old_input, [v("DETACHED OLD REHEARSAL GUIDANCE")]),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), expected])
  |> ignore
  @web.undef()
}

///|
/// discard callback from old rehearsal cannot remove a restarted same-revision rehearsal
fn check_discard_callback_from_old_rehearsal_cannot_remove_a() -> V {
  let mut m : V = @host.invoke(
    @host.invoke(fn_value, [v("history__test__change")]),
    [
      @host.invoke(
        @host.invoke(fn_value, [v("history__test__model_2einner")]),
        [v(false)],
      ),
      v("revise"),
    ],
  )
  ({
    m = @host.invoke(rehearse, [m, v("begin")])
    m
  })
  |> ignore
  let old_discard : V = @web.call(controls(m), "button", [
    v("Discard local rehearsal"),
  ])
  ({
    m = @host.invoke(step, [m, @host.invoke(old_discard, [])])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Start contrasting-case rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let expected : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [m, @host.invoke(old_discard, [])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), expected])
  |> ignore
  @web.undef()
}

///|
/// compiled rendered controls stay disabled and controller refuses retained callbacks during save
fn check_compiled_rendered_controls_stay_disabled_and_controller_refuses() -> V {
  let mut m : V = @host.invoke(rehearse, [
    @host.invoke(rehearse, [@host.invoke(ready, []), v("compare")]),
    v("stage"),
  ])
  let retained : V = @web.call(controls(m), "button", [
    v("Discard local rehearsal"),
  ])
  let outer : V = (
    @host.invoke(fn_value, [v("Msg13OutcomeLesson")]).new(
      (
        [
          (
            @host.invoke(fn_value, [v("OutcomeLessonMsg19SubmitHistoryChange")]).new(
              ([] : FixedArray[V]),
            ) : V),
        ] : FixedArray[V]),
    ) : V)
  ({
    m = @host.invoke(step, [m, outer])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(m, "outcome_lessons"), "pending"),
    v(true),
  ])
  |> ignore
  let expected : V = @host.invoke(draft, [m])
  @host.invoke(assertion, [
    @web.call(
      @web.call(@web.opt(controls(m), "nodes"), "filter", [
        v((n : V) => {
          @web.call(@host.sequence([v("button"), v("textarea")]), "includes", [
            @web.opt(n, "_0"),
          ])
        }),
      ]),
      "every",
      [
        v((n : V) => {
          v(
            same(
              @web.opt(
                @host.invoke(map, [
                  @web.opt(@web.opt(n, "_1"), "props"),
                  v("disabled"),
                ]),
                "_0",
              ),
              v(true),
            ),
          )
        }),
      ],
    ),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [m, @host.invoke(retained, [])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), expected])
  |> ignore
  @web.undef()
}

///|
/// actual old workbench input cannot modify a separately reopened ordinary revision
fn check_actual_old_workbench_input_cannot_modify_a_separately() -> V {
  let mut m : V = @host.invoke(ready, [])
  let old_input : V = @web.call(controls(m), "input", [
    v("Guidance to rehearse · exact text staged"),
  ])
  let old_id : V = @web.opt(
    @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "change"),
    "selection_id",
  )
  ({
    m = @host.invoke(step, [
      m,
      (
        @host.invoke(fn_value, [v("Msg13OutcomeLesson")]).new(
          (
            [
              (
                @host.invoke(fn_value, [
                  v("OutcomeLessonMsg20DiscardHistoryChange"),
                ]).new(([] : FixedArray[V])) : V),
            ] : FixedArray[V]),
        ) : V),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(@host.invoke(fn_value, [v("history__test__change")]), [
      m,
      v("revise"),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "notEqual", [
    @web.opt(
      @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "change"),
      "selection_id",
    ),
    old_id,
  ])
  |> ignore
  ({
    m = @host.invoke(rehearse, [m, v("begin")])
    m
  })
  |> ignore
  let expected : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [m, @host.invoke(old_input, [v("Wrong revision")])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), expected])
  |> ignore
  @web.undef()
}

///|
/// retained-example actual rendered click starts attributed baseline and only fresh output is editable
fn check_retained_example_actual_rendered_click_starts_attributed_baseline() -> V {
  let mut m : V = @host.invoke(
    @host.invoke(fn_value, [v("retained__case__test__model")]),
    [],
  )
  let before : V = @web.call(@web.global("JSON"), "stringify", [
    @web.opt(
      @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "data"),
      "current",
    ),
  ])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Reuse retained example")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let remembered : V = @host.lookup(
    @web.opt(@host.invoke(draft, [m]), "cases"),
    v(0),
  )
  @web.call(assertion, "equal", [@web.opt(remembered, "revised"), v("")])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(remembered, "original"),
    v("  Source: known 東京\n exact  "),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(remembered, "retained_from"), "source_kind"),
    v("single_example"),
  ])
  |> ignore
  let ui : V = controls(m)
  let input : V = @web.call(@web.opt(ui, "nodes"), "find", [
    v((n : V) => {
      @host.then_value(v(same(@web.opt(n, "_0"), v("textarea"))), () => {
        v(
          same(
            @host.invoke(map, [
              @web.opt(@web.opt(n, "_1"), "attrs"),
              v("aria-label"),
            ]),
            v("Supplied output using original guidance · case-1"),
          ),
        )
      })
    }),
  ])
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(map, [
        @web.opt(@web.opt(input, "_1"), "props"),
        v("disabled"),
      ]),
      "_0",
    ),
    v(true),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(ui, "input", [
          v("Supplied output using original guidance · case-1"),
        ]),
        [v("Detached forged baseline")],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.lookup(@web.opt(@host.invoke(draft, [m]), "cases"), v(0)),
    remembered,
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "input", [
          v("Supplied output using revised guidance · case-1"),
        ]),
        [v("Source: known fresh")],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@host.invoke(draft, [m]), "cases"), v(0)),
      "revised",
    ),
    v("Source: known fresh"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [
      @web.opt(
        @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "data"),
        "current",
      ),
    ]),
    before,
  ])
  |> ignore
  @web.undef()
}

///|
/// retained-example detached callbacks cannot cross discard/restart ownership and pending save
fn check_retained_example_detached_callbacks_cannot_cross_discard_restart() -> V {
  let mut m : V = @host.invoke(
    @host.invoke(fn_value, [v("retained__case__test__model")]),
    [],
  )
  let old : V = @web.call(controls(m), "button", [v("Reuse retained example")])
  ({
    m = @host.invoke(step, [m, @host.invoke(old, [])])
    m
  })
  |> ignore
  let first : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [m, @host.invoke(old, [])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), first]) |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Discard local rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let empty : V = @host.invoke(draft, [m])
  @web.call(assertion, "equal", [empty, @values.absent]) |> ignore
  ({
    m = @host.invoke(step, [m, @host.invoke(old, [])])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [@host.invoke(draft, [m]), @values.absent])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Reuse retained example")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@host.invoke(draft, [m]), "cases"), v(0)),
      "revised",
    ),
    v(""),
  ])
  |> ignore
  ({
    m = @host.invoke(
      @host.invoke(fn_value, [v("retained__case__test__ready")]),
      [],
    )
    m
  })
  |> ignore
  let reuse : V = @web.call(controls(m), "button", [v("Reuse retained example")])
  ({
    m = @host.invoke(rehearse, [
      @host.invoke(rehearse, [m, v("compare")]),
      v("stage"),
    ])
    m
  })
  |> ignore
  let p : V = @host.invoke(payload, [m])
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(
      @web.call(@web.call(@web.opt(p, "reason"), "split", [v("\n")]), "slice", [
        v(1),
      ]),
      "join",
      [v("\n")],
    ),
  ])
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@host.lookup(@web.opt(report, "cases"), v(0)), "retained_from"),
      "source_kind",
    ),
    v("single_example"),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      (
        @host.invoke(fn_value, [v("Msg13OutcomeLesson")]).new(
          (
            [
              (
                @host.invoke(fn_value, [
                  v("OutcomeLessonMsg19SubmitHistoryChange"),
                ]).new(([] : FixedArray[V])) : V),
            ] : FixedArray[V]),
        ) : V),
    ])
    m
  })
  |> ignore
  let expected : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [m, @host.invoke(reuse, [])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), expected])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(m, "outcome_lessons"), "pending"),
    v(true),
  ])
  |> ignore
  @web.undef()
}

///|
/// CSV actual paste, preview, import, edit, compare and stage callbacks use normal payload lane
fn check_csv_actual_paste_preview_import_edit_compare_and() -> V {
  let mut m : V = @host.invoke(
    @host.invoke(fn_value, [v("history__test__change")]),
    [
      @host.invoke(
        @host.invoke(fn_value, [v("history__test__model_2einner")]),
        [v(false)],
      ),
      v("revise"),
    ],
  )
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Start contrasting-case rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let initial : V = @web.call(@web.global("JSON"), "stringify", [
    @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "data"),
  ])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(@host.invoke(csv_input, [m]), [@host.invoke(csv_text, [])]),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@host.invoke(draft, [m]), "cases"), v(0)),
      "input",
    ),
    v(""),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Preview exact CSV cases")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @web.opt(@web.opt(@host.invoke(draft, [m]), "intake"), "preview"),
      "ready",
    ),
    v(true),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@host.invoke(draft, [m]), "cases"), v(0)),
      "input",
    ),
    v(""),
  ])
  |> ignore
  let import_once : V = @web.call(controls(m), "button", [
    v("Import exact previewed cases"),
  ])
  ({
    m = @host.invoke(step, [m, @host.invoke(import_once, [])])
    m
  })
  |> ignore
  let imported : V = @host.invoke(draft, [m])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(imported, "cases"), "length"),
    v(2),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(imported, "cases"), v(1)), "required"),
    v("Source:\nuncertainty"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(m, "outcome_lessons"), "pending"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.invoke(draft, [@host.invoke(step, [m, @host.invoke(import_once, [])])]),
    imported,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.call(@web.global("JSON"), "stringify", [
      @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "data"),
    ]),
    initial,
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "input", [v("Case name · case-1")]),
        [v("Renamed imported example")],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Compare supplied outputs")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(@web.call(controls(m), "button", [v("Stage exact")]), []),
    ])
    m
  })
  |> ignore
  let p : V = @host.invoke(payload, [m])
  let report : V = @web.call(@web.global("JSON"), "parse", [
    @web.call(
      @web.call(@web.call(@web.opt(p, "reason"), "split", [v("\n")]), "slice", [
        v(1),
      ]),
      "join",
      [v("\n")],
    ),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@host.lookup(@web.opt(report, "cases"), v(0)), "name"),
    v("Renamed imported example"),
  ])
  |> ignore
  @web.call(assertion, "equal", [@web.opt(report, "model_executed"), v(false)])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(report, "activation_authorized"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(p, "contract_version"),
    v("moonbook.outcome-lesson-revision.v1"),
  ])
  |> ignore
  @web.undef()
}

///|
/// CSV actual invalid and oversized edits disarm the previously rendered import callback
fn check_csv_actual_invalid_and_oversized_edits_disarm_the() -> V {
  for
    replacement in @host.entries(
      @host.sequence([
        v("kind,name\nuseful,broken"),
        @web.call(v("x"), "repeat", [v(131073)]),
      ]),
    ) {
    let mut m : V = @host.invoke(csv_preview, [])
    let old_import : V = @web.call(controls(m), "button", [
      v("Import exact previewed cases"),
    ])
    let before : V = @web.opt(@host.invoke(draft, [m]), "cases")
    ({
      m = @host.invoke(step, [
        m,
        @host.invoke(@host.invoke(csv_input, [m]), [replacement]),
      ])
      m
    })
    |> ignore
    @web.call(assertion, "equal", [
      @web.opt(@web.opt(@host.invoke(draft, [m]), "intake"), "preview"),
      @values.absent,
    ])
    |> ignore
    let edited : V = @host.invoke(draft, [m])
    ({
      m = @host.invoke(step, [m, @host.invoke(old_import, [])])
      m
    })
    |> ignore
    @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), edited])
    |> ignore
    @web.call(assertion, "deepEqual", [
      @web.opt(@host.invoke(draft, [m]), "cases"),
      before,
    ])
    |> ignore
    if truthy(v(number(@web.opt(replacement, "length")) > number(v(131072)))) {
      @web.call(assertion, "equal", [
        @web.opt(@web.opt(@host.invoke(draft, [m]), "intake"), "text"),
        @host.invoke(csv_text, []),
      ])
      |> ignore
      @web.call(assertion, "match", [
        @web.opt(@web.opt(@host.invoke(draft, [m]), "intake"), "input_error"),
        @web.create("RegExp", [v("nothing was truncated"), v("")]),
      ])
      |> ignore
    } else {
      ({
        m = @host.invoke(step, [
          m,
          @host.invoke(
            @web.call(controls(m), "button", [v("Preview exact CSV cases")]),
            [],
          ),
        ])
        m
      })
      |> ignore
      @web.call(assertion, "equal", [
        @web.opt(
          @web.opt(@web.opt(@host.invoke(draft, [m]), "intake"), "preview"),
          "ready",
        ),
        v(false),
      ])
      |> ignore
      let button : V = @web.call(@web.opt(controls(m), "nodes"), "find", [
        v((n : V) => {
          @host.then_value(v(same(@web.opt(n, "_0"), v("button"))), () => {
            @web.call(@host.invoke(text, [n]), "startsWith", [v("Import exact")])
          })
        }),
      ])
      @web.call(assertion, "equal", [
        @web.opt(
          @host.invoke(map, [
            @web.opt(@web.opt(button, "_1"), "props"),
            v("disabled"),
          ]),
          "_0",
        ),
        v(true),
      ])
      |> ignore
    }
  }
  @web.undef()
}

///|
/// CSV actual retained and manual case contents survive append import without granting retained status
fn check_csv_actual_retained_and_manual_case_contents_survive() -> V {
  let mut m : V = @host.invoke(
    @host.invoke(fn_value, [v("retained__case__test__ready")]),
    [],
  )
  let before : V = @web.opt(@host.invoke(draft, [m]), "cases")
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(@host.invoke(csv_input, [m]), [@host.invoke(csv_text, [])]),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Preview exact CSV cases")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(
      @web.opt(
        @web.opt(@web.opt(@host.invoke(draft, [m]), "intake"), "preview"),
        "plan",
      ),
      "map",
      [v((p : V) => @web.opt(p, "operation"))],
    ),
    @host.sequence([v("append"), v("append")]),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Import exact previewed cases")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.call(@web.opt(@host.invoke(draft, [m]), "cases"), "slice", [v(0), v(2)]),
    before,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@host.invoke(draft, [m]), "cases"), "length"),
    v(4),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@host.invoke(draft, [m]), "cases"), v(2)),
      "retained_from",
    ),
    @web.undef(),
  ])
  |> ignore
  @web.undef()
}

///|
/// CSV pending refresh disables actual controls and request generation requires repreview after failure
fn check_csv_pending_refresh_disables_actual_controls_and_request() -> V {
  let mut m : V = @host.invoke(csv_preview, [])
  let old_import : V = @web.call(controls(m), "button", [
    v("Import exact previewed cases"),
  ])
  let old_input : V = @host.invoke(csv_input, [m])
  let pending : V = @host.invoke(step, [
    m,
    (
      @host.invoke(fn_value, [v("Msg13OutcomeLesson")]).new(
        (
          [
            (
              @host.invoke(fn_value, [v("OutcomeLessonMsg14RefreshHistory")]).new(
                ([] : FixedArray[V]),
              ) : V),
          ] : FixedArray[V]),
      ) : V),
  ])
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(pending, "outcome_lessons"), "pending"),
    v(true),
  ])
  |> ignore
  @host.invoke(assertion, [
    @web.call(
      @web.call(@web.opt(controls(pending), "nodes"), "filter", [
        v((n : V) => {
          @web.call(@host.sequence([v("button"), v("textarea")]), "includes", [
            @web.opt(n, "_0"),
          ])
        }),
      ]),
      "every",
      [
        v((n : V) => {
          v(
            same(
              @web.opt(
                @host.invoke(map, [
                  @web.opt(@web.opt(n, "_1"), "props"),
                  v("disabled"),
                ]),
                "_0",
              ),
              v(true),
            ),
          )
        }),
      ],
    ),
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.invoke(draft, [
      @host.invoke(step, [pending, @host.invoke(old_import, [])]),
    ]),
    @host.invoke(draft, [pending]),
  ])
  |> ignore
  ({
    m = @host.invoke(
      @host.invoke(fn_value, [v("case__csv__test__failed__refresh")]),
      [m],
    )
    m
  })
  |> ignore
  let before : V = @host.invoke(draft, [m])
  @web.call(assertion, "deepEqual", [
    @host.invoke(draft, [@host.invoke(step, [m, @host.invoke(old_import, [])])]),
    before,
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.invoke(draft, [
      @host.invoke(step, [m, @host.invoke(old_input, [v("detached data")])]),
    ]),
    before,
  ])
  |> ignore
  @web.call(assertion, "deepEqual", [
    @host.invoke(draft, [
      @host.invoke(step, [
        m,
        @host.invoke(
          @web.call(controls(m), "button", [v("Import exact previewed cases")]),
          [],
        ),
      ]),
    ]),
    before,
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Preview exact CSV cases")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Import exact previewed cases")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.lookup(@web.opt(@host.invoke(draft, [m]), "cases"), v(0)),
      "input",
    ),
    v("Known task"),
  ])
  |> ignore
  @web.undef()
}

///|
/// CSV old input, preview and import callbacks cannot cross discard/restart ownership
fn check_csv_old_input_preview_and_import_callbacks_cannot() -> V {
  let mut m : V = @host.invoke(csv_preview, [])
  let old : V = @host.sequence([
    @host.invoke(@host.invoke(csv_input, [m]), [v("detached data")]),
    @host.invoke(
      @web.call(controls(m), "button", [v("Preview exact CSV cases")]),
      [],
    ),
    @host.invoke(
      @web.call(controls(m), "button", [v("Import exact previewed cases")]),
      [],
    ),
  ])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Discard local rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Start contrasting-case rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let before : V = @host.invoke(draft, [m])
  for action in @host.entries(old) {
    ({
      m = @host.invoke(step, [m, action])
      m
    })
    |> ignore
  }
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), before])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@host.invoke(draft, [m]), "intake"), "text"),
    v(""),
  ])
  |> ignore
  @web.undef()
}

///|
/// correction rendered save and cold resume lead back to ordinary compare and review payload
fn check_correction_rendered_save_and_cold_resume_lead_back() -> V {
  @host.invoke(
    @host.invoke(fn_value, [v("draft__storage__fixture__install")]),
    [],
  )
  |> ignore
  defer @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__restore")]),
      [],
    )
    |> ignore
  let mut m : V = @host.invoke(ready, [])
  let original : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Save correction on this browser")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "notice"),
    @web.create("RegExp", [v("saved on this browser"), v("")]),
  ])
  |> ignore
  ({
    m = @host.invoke(@host.invoke(fn_value, [v("correction__test__fresh")]), [
      @host.invoke(
        @host.invoke(fn_value, [v("history__test__model_2einner")]),
        [v(false)],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Check saved correction")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Resume saved correction")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [
    @web.opt(@host.invoke(draft, [m]), "cases"),
    @web.opt(original, "cases"),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(draft, [m]), "preview"),
    @values.absent,
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@host.invoke(draft, [m]), "staged"),
    v(false),
  ])
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(
      @host.invoke(@host.invoke(fn_value, [v("lesson__history__payload")]), [
        @web.opt(@web.opt(m, "outcome_lessons"), "history"),
      ]),
      "$tag",
    ),
    v(0),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Compare supplied outputs")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(@web.call(controls(m), "button", [v("Stage exact")]), []),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @web.opt(@web.opt(@host.invoke(payload, [m]), "lesson"), "guidance"),
    @web.opt(original, "guidance"),
  ])
  |> ignore
  @web.undef()
}

///|
/// correction detached save and resume callbacks cannot overwrite later edits or restart ownership
fn check_correction_detached_save_and_resume_callbacks_cannot_overwrite() -> V {
  @host.invoke(
    @host.invoke(fn_value, [v("draft__storage__fixture__install")]),
    [],
  )
  |> ignore
  defer @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__restore")]),
      [],
    )
    |> ignore
  let mut m : V = @host.invoke(ready, [])
  let old_save : V = @web.call(controls(m), "button", [
    v("Save correction on this browser"),
  ])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "input", [
          v("Guidance to rehearse · exact text staged"),
        ]),
        [v("New correction")],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [m, @host.invoke(old_save, [])])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__contents")]),
      [],
    ),
    v("[]"),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Save correction on this browser")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(@host.invoke(fn_value, [v("correction__test__fresh")]), [m])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Check saved correction")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let old_resume : V = @web.call(controls(m), "button", [
    v("Resume saved correction"),
  ])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Start contrasting-case rehearsal")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let before : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [m, @host.invoke(old_resume, [])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), before])
  |> ignore
  @web.undef()
}

///|
/// correction repeated rendered save/remove is harmless and close keeps durable browser copy
fn check_correction_repeated_rendered_save_remove_is_harmless_and() -> V {
  @host.invoke(
    @host.invoke(fn_value, [v("draft__storage__fixture__install")]),
    [],
  )
  |> ignore
  defer @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__restore")]),
      [],
    )
    |> ignore
  let mut m : V = @host.invoke(ready, [])
  let once : V = @web.call(controls(m), "button", [
    v("Save correction on this browser"),
  ])
  ({
    m = @host.invoke(step, [m, @host.invoke(once, [])])
    m
  })
  |> ignore
  let raw : V = @host.invoke(
    @host.invoke(fn_value, [v("draft__storage__fixture__contents")]),
    [],
  )
  ({
    m = @host.invoke(step, [m, @host.invoke(once, [])])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__contents")]),
      [],
    ),
    raw,
  ])
  |> ignore
  ({
    m = @host.invoke(@host.invoke(fn_value, [v("correction__test__fresh")]), [m])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__contents")]),
      [],
    ),
    raw,
  ])
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Check saved correction")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Resume saved correction")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let before : V = @host.invoke(draft, [m])
  let remove : V = @web.call(controls(m), "button", [
    v("Remove checked browser copy"),
  ])
  ({
    m = @host.invoke(step, [m, @host.invoke(remove, [])])
    m
  })
  |> ignore
  @web.call(assertion, "equal", [
    @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__contents")]),
      [],
    ),
    v("[]"),
  ])
  |> ignore
  ({
    m = @host.invoke(step, [m, @host.invoke(remove, [])])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), before])
  |> ignore
  @web.undef()
}

///|
/// correction actual saved text is rendered inertly and quota failure preserves editable examples
fn check_correction_actual_saved_text_is_rendered_inertly_and() -> V {
  @host.invoke(
    @host.invoke(fn_value, [v("draft__storage__fixture__install")]),
    [],
  )
  |> ignore
  defer @host.invoke(
      @host.invoke(fn_value, [v("draft__storage__fixture__restore")]),
      [],
    )
    |> ignore
  let mut m : V = @host.invoke(ready, [])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "input", [
          v("Your reason for the correction · operator reported"),
        ]),
        [v("<script>alert(1)</script>")],
      ),
    ])
    m
  })
  |> ignore
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Save correction on this browser")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  let html : V = @host.invoke(
    @host.invoke(fn_value, [v("history__test__html")]),
    [m],
  )
  @host.invoke(assertion, [@web.call(html, "includes", [v("&lt;script&gt;")])])
  |> ignore
  @host.invoke(assertion, [
    v(!truthy(@web.call(html, "includes", [v("<script>alert(1)</script>")]))),
  ])
  |> ignore
  @host.invoke(@host.invoke(fn_value, [v("draft__storage__fixture__block")]), [
    v(true),
  ])
  |> ignore
  let before : V = @host.invoke(draft, [m])
  ({
    m = @host.invoke(step, [
      m,
      @host.invoke(
        @web.call(controls(m), "button", [v("Replace checked browser copy")]),
        [],
      ),
    ])
    m
  })
  |> ignore
  @web.call(assertion, "deepEqual", [@host.invoke(draft, [m]), before])
  |> ignore
  @web.call(assertion, "match", [
    @web.opt(@web.opt(@web.opt(m, "outcome_lessons"), "history"), "notice"),
    @web.create("RegExp", [v("Browser correction"), v("")]),
  ])
  |> ignore
  @web.undef()
}

///|
fn main {
  @host.invoke(test_value, [
    v(
      "actual compiled stage callback keeps exact report and duplicate callback cannot mutate it",
    ),
    v(check_actual_compiled_stage_callback_keeps_exact_report_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "actual detached input and stage callbacks reject a newer edit within the rehearsal",
    ),
    v(check_actual_detached_input_and_stage_callbacks_reject_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "discard and restart within the same revision reject input callbacks from the prior rehearsal instance",
    ),
    v(check_discard_and_restart_within_the_same_revision_reject),
  ])
  |> ignore
  @web.call(@web.global("console"), "log", [
    @web.call(@web.global("JSON"), "stringify", [
      obj([
        (
          "bundle_sha256",
          @web.call(
            @web.call(
              @web.call(crypto, "createHash", [v("sha256")]),
              "update",
              [code],
            ),
            "digest",
            [v("hex")],
          ),
        ),
        (
          "mode",
          v(
            "Unmodified compiled MoonBit whitebox bundle in memory, actual rendered input/click callbacks and controller; no browser or host I/O",
          ),
        ),
      ]),
    ]),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "discard callback from old rehearsal cannot remove a restarted same-revision rehearsal",
    ),
    v(check_discard_callback_from_old_rehearsal_cannot_remove_a),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "compiled rendered controls stay disabled and controller refuses retained callbacks during save",
    ),
    v(check_compiled_rendered_controls_stay_disabled_and_controller_refuses),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "actual old workbench input cannot modify a separately reopened ordinary revision",
    ),
    v(check_actual_old_workbench_input_cannot_modify_a_separately),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "retained-example actual rendered click starts attributed baseline and only fresh output is editable",
    ),
    v(check_retained_example_actual_rendered_click_starts_attributed_baseline),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "retained-example detached callbacks cannot cross discard/restart ownership and pending save",
    ),
    v(check_retained_example_detached_callbacks_cannot_cross_discard_restart),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "CSV actual paste, preview, import, edit, compare and stage callbacks use normal payload lane",
    ),
    v(check_csv_actual_paste_preview_import_edit_compare_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "CSV actual invalid and oversized edits disarm the previously rendered import callback",
    ),
    v(check_csv_actual_invalid_and_oversized_edits_disarm_the),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "CSV actual retained and manual case contents survive append import without granting retained status",
    ),
    v(check_csv_actual_retained_and_manual_case_contents_survive),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "CSV pending refresh disables actual controls and request generation requires repreview after failure",
    ),
    v(check_csv_pending_refresh_disables_actual_controls_and_request),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "CSV old input, preview and import callbacks cannot cross discard/restart ownership",
    ),
    v(check_csv_old_input_preview_and_import_callbacks_cannot),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "correction rendered save and cold resume lead back to ordinary compare and review payload",
    ),
    v(check_correction_rendered_save_and_cold_resume_lead_back),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "correction detached save and resume callbacks cannot overwrite later edits or restart ownership",
    ),
    v(check_correction_detached_save_and_resume_callbacks_cannot_overwrite),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "correction repeated rendered save/remove is harmless and close keeps durable browser copy",
    ),
    v(check_correction_repeated_rendered_save_remove_is_harmless_and),
  ])
  |> ignore
  @host.invoke(test_value, [
    v(
      "correction actual saved text is rendered inertly and quota failure preserves editable examples",
    ),
    v(check_correction_actual_saved_text_is_rendered_inertly_and),
  ])
  |> ignore
}
