///|
using @values {type V, v, truthy, number, string, obj}

///|
using @host {same}

///|
async fn await_value(promise : V) -> V {
  @web.wait(() => promise)
}

///|
let expected_contract : V = v("moonbook.repository-coursebook.v1")

///|
let expected_evidence_contract : V = v(
  "moonbook.repository-coursebook-evidence.v1",
)

///|
let state : V = obj([
  ("book", @values.absent),
  ("evidence", @values.absent),
  ("page", @values.absent),
  ("pageById", @web.create("Map", [])),
  ("groupById", @web.create("Map", [])),
  ("sourceById", @web.create("Map", [])),
  ("petPending", v(false)),
  ("advancedVisible", v(false)),
  ("locale", v("en")),
  ("localization", @values.absent),
])

///|
let locale_storage_key : V = v("lunanexa.locale")

///|
let query_node : V = v((selector : V, arg_1 : V) => {
  let root : V = @host.default_value(arg_1, () => @web.global("document"))
  @web.call(root, "querySelector", [selector])
})

///|
let query_all : V = v((selector : V, arg_1 : V) => {
  let root : V = @host.default_value(arg_1, () => @web.global("document"))
  @host.sequence(
    @host.spread([
      v(
        @web.call(@web.global("Array"), "from", [
          @web.call(root, "querySelectorAll", [selector]),
        ]),
      ),
    ]).cast(),
  )
})

///|
let clear : V = v((node : V) => {
  while truthy(@web.opt(node, "firstChild")) {
    @web.call(@web.opt(node, "firstChild"), "remove", []) |> ignore
  }
  @web.undef()
})

///|
let text : V = v((value : V) => {
  @host.invoke(@web.global("String"), [@host.coalesce(value, () => v(""))])
})

///|
let array : V = v((value : V) => {
  if truthy(@web.call(@web.global("Array"), "isArray", [value])) {
    value
  } else {
    @host.sequence([])
  }
})

///|
let element : V = v((tag : V, arg_1 : V) => {
  let options : V = @host.default_value(arg_1, () => obj([]))
  let node : V = @web.call(@web.global("document"), "createElement", [tag])
  if truthy(@web.opt(options, "className")) {
    @host.put(node, "className", @web.opt(options, "className")) |> ignore
  }
  if truthy(v(!same(@web.opt(options, "text"), @web.undef()))) {
    @host.put(
      node,
      "textContent",
      @host.invoke(text, [@web.opt(options, "text")]),
    )
    |> ignore
  }
  if truthy(@web.opt(options, "attrs")) {
    for
      element_1079 in @host.entries(
        @web.call(@web.global("Object"), "entries", [@web.opt(options, "attrs")]),
      ) {
      let group_1079 : V = element_1079
      let name : V = @web.opt(group_1079, "0")
      let value : V = @web.opt(group_1079, "1")
      if truthy(
          @host.then_value(v(!same(value, @web.undef())), () => {
            v(!same(value, @values.absent))
          }),
        ) {
        @web.call(node, "setAttribute", [name, @host.invoke(text, [value])])
        |> ignore
      }
    }
  }
  return node
})

///|
fn slug(value : V) -> V {
  let normalized : V = @web.call(
    @web.call(
      @web.call(
        @web.call(@host.invoke(text, [value]), "normalize", [v("NFKC")]),
        "toLowerCase",
        [],
      ),
      "replace",
      [@web.create("RegExp", [v("[^\\p{L}\\p{N}]+"), v("gu")]), v("-")],
    ),
    "replace",
    [@web.create("RegExp", [v("^-+|-+$"), v("g")]), v("")],
  )
  return @host.fallback(normalized, () => v("section"))
}

///|
fn bounded_id(value : V) -> V {
  return @web.call(
    @web.create("RegExp", [v("^[a-z0-9][a-z0-9-]{0,79}$"), v("")]),
    "test",
    [@host.invoke(text, [value])],
  )
}

///|
fn safe_image_path(value : V) -> V {
  return @host.then_value(
    @host.then_value(
      @web.call(
        @web.create("RegExp", [
          v("^\\.\\/images\\/[A-Za-z0-9][A-Za-z0-9._/-]*$"),
          v(""),
        ]),
        "test",
        [@host.invoke(text, [value])],
      ),
      () => {
        v(
          !truthy(@web.call(@host.invoke(text, [value]), "includes", [v("..")])),
        )
      },
    ),
    () => {
      v(!truthy(@web.call(@host.invoke(text, [value]), "includes", [v("//")])))
    },
  )
}

///|
fn assert_book(book : V) -> V {
  if truthy(
      @host.fallback(v(!truthy(book)), () => {
        v(!same(@web.opt(book, "contract_version"), expected_contract))
      }),
    ) {
    abort(string(v("Unsupported coursebook contract.")))
  }
  if truthy(
      @host.fallback(v(!truthy(@web.opt(book, "project"))), () => {
        v(
          !truthy(
            @web.call(
              @host.invoke(text, [@web.opt(@web.opt(book, "project"), "name")]),
              "trim",
              [],
            ),
          ),
        )
      }),
    ) {
    abort(string(v("Project metadata is incomplete.")))
  }
  if truthy(
      @host.fallback(
        v(
          !truthy(
            @web.opt(
              @host.invoke(array, [@web.opt(book, "navigation")]),
              "length",
            ),
          ),
        ),
        () => {
          v(
            !truthy(
              @web.opt(@host.invoke(array, [@web.opt(book, "pages")]), "length"),
            ),
          )
        },
      ),
    ) {
    abort(string(v("The coursebook has no navigation or pages.")))
  }
  let page_ids : V = @web.create("Set", [])
  for page in @host.entries(@web.opt(book, "pages")) {
    if truthy(
        @host.fallback(v(!truthy(bounded_id(@web.opt(page, "id")))), () => {
          @web.call(page_ids, "has", [@web.opt(page, "id")])
        }),
      ) {
      abort(string(v("Page ids must be unique lowercase slugs.")))
    }
    if truthy(
        @host.fallback(
          v(
            !truthy(
              @web.call(@host.invoke(text, [@web.opt(page, "title")]), "trim", []),
            ),
          ),
          () => v(!truthy(@host.invoke(array, [@web.opt(page, "blocks")]))),
        ),
      ) {
      abort(
        string(v("Page " + string(@web.opt(page, "id")) + " is incomplete.")),
      )
    }
    if truthy(
        @host.then_value(v(!same(@web.opt(page, "visibility"), @web.undef())), () => {
          v(!same(@web.opt(page, "visibility"), v("advanced")))
        }),
      ) {
      abort(
        string(
          v(
            "Page " +
            string(@web.opt(page, "id")) +
            " has an unsupported visibility.",
          ),
        ),
      )
    }
    for block in @host.entries(@web.opt(page, "blocks")) {
      if truthy(
          @host.then_value(
            v(!same(@web.opt(block, "visibility"), @web.undef())),
            () => v(!same(@web.opt(block, "visibility"), v("advanced"))),
          ),
        ) {
        abort(
          string(
            v(
              "Page " +
              string(@web.opt(page, "id")) +
              " has a block with unsupported visibility.",
            ),
          ),
        )
      }
      if truthy(
          @host.then_value(v(same(@web.opt(block, "kind"), v("image"))), () => {
            @host.fallback(
              v(!truthy(safe_image_path(@web.opt(block, "src")))),
              () => {
                v(
                  !truthy(
                    @web.call(
                      @host.invoke(text, [@web.opt(block, "alt")]),
                      "trim",
                      [],
                    ),
                  ),
                )
              },
            )
          }),
        ) {
        abort(
          string(
            v("Page " + string(@web.opt(page, "id")) + " has an unsafe image."),
          ),
        )
      }
    }
    @web.call(page_ids, "add", [@web.opt(page, "id")]) |> ignore
  }
  let nav_ids : V = @host.sequence([])
  let group_ids : V = @web.create("Set", [])
  for group in @host.entries(@web.opt(book, "navigation")) {
    if truthy(
        @host.fallback(v(!truthy(bounded_id(@web.opt(group, "id")))), () => {
          @web.call(group_ids, "has", [@web.opt(group, "id")])
        }),
      ) {
      abort(string(v("Navigation group ids must be unique lowercase slugs.")))
    }
    if truthy(
        @host.then_value(
          v(!same(@web.opt(group, "visibility"), @web.undef())),
          () => v(!same(@web.opt(group, "visibility"), v("advanced"))),
        ),
      ) {
      abort(
        string(
          v(
            "Navigation group " +
            string(@web.opt(group, "id")) +
            " has an unsupported visibility.",
          ),
        ),
      )
    }
    @web.call(group_ids, "add", [@web.opt(group, "id")]) |> ignore
    for id in @host.entries(@host.invoke(array, [@web.opt(group, "page_ids")])) {
      if truthy(v(!truthy(@web.call(page_ids, "has", [id])))) {
        abort(
          string(v("Navigation references missing page " + string(id) + ".")),
        )
      }
      @web.call(nav_ids, "push", [id]) |> ignore
    }
  }
  if truthy(
      @host.fallback(
        v(!same(@web.opt(nav_ids, "length"), @web.opt(page_ids, "size"))),
        () => {
          v(
            !same(
              @web.opt(@web.create("Set", [nav_ids]), "size"),
              @web.opt(page_ids, "size"),
            ),
          )
        },
      ),
    ) {
    abort(string(v("Every page must appear exactly once in navigation.")))
  }
  @web.undef()
}

///|
fn assert_localization(localization : V, book : V) -> V {
  if truthy(v(!truthy(localization))) {
    return @web.undef()
  }
  if truthy(
      @host.fallback(
        v(
          !same(
            @web.opt(localization, "contract_version"),
            v("moonbook.repository-coursebook-locale.v1"),
          ),
        ),
        () => v(!same(@web.opt(localization, "locale"), v("zh-CN"))),
      ),
    ) {
    abort(string(v("Unsupported coursebook localization contract.")))
  }
  let page_by_id : V = @web.create("Map", [
    @web.call(@web.opt(book, "pages"), "map", [
      v((page : V) => @host.sequence([@web.opt(page, "id"), page])),
    ]),
  ])
  let localized_ids : V = @web.call(@web.global("Object"), "keys", [
    @host.fallback(@web.opt(localization, "pages"), () => obj([])),
  ])
  if truthy(
      v(
        !same(
          @web.opt(localized_ids, "length"),
          @web.opt(@web.opt(book, "pages"), "length"),
        ),
      ),
    ) {
    abort(string(v("Localization must cover every coursebook page.")))
  }
  for
    element_4253 in @host.entries(
      @web.call(@web.global("Object"), "entries", [
        @host.fallback(@web.opt(localization, "pages"), () => obj([])),
      ]),
    ) {
    let group_4253 : V = element_4253
    let id : V = @web.opt(group_4253, "0")
    let overlay : V = @web.opt(group_4253, "1")
    let page : V = @web.call(page_by_id, "get", [id])
    if truthy(v(!truthy(page))) {
      abort(
        string(v("Localization references missing page " + string(id) + ".")),
      )
    }
    if truthy(
        @host.then_value(@web.opt(overlay, "blocks"), () => {
          v(
            !same(
              @web.opt(@web.opt(overlay, "blocks"), "length"),
              @web.opt(@web.opt(page, "blocks"), "length"),
            ),
          )
        }),
      ) {
      abort(
        string(
          v("Localization block count differs for page " + string(id) + "."),
        ),
      )
    }
    for index = v(0)
        truthy(
         v(
           number(index) <
           number(
             @web.opt(
               @host.fallback(@web.opt(overlay, "blocks"), () => {
                 @host.sequence([])
               }),
               "length",
             ),
           ),
         ),
       )
        index = v(number(index) + 1.0) {
      if truthy(
          @host.then_value(
            @web.opt(@host.lookup(@web.opt(overlay, "blocks"), index), "kind"),
            () => {
              v(
                !same(
                  @web.opt(
                    @host.lookup(@web.opt(overlay, "blocks"), index),
                    "kind",
                  ),
                  @web.opt(
                    @host.lookup(@web.opt(page, "blocks"), index),
                    "kind",
                  ),
                ),
              )
            },
          ),
        ) {
        abort(
          string(
            v("Localization block kind differs for page " + string(id) + "."),
          ),
        )
      }
      if truthy(
          @web.call(
            @web.opt(
              @web.opt(@web.global("Object"), "prototype"),
              "hasOwnProperty",
            ),
            "call",
            [
              @host.fallback(@host.lookup(@web.opt(overlay, "blocks"), index), () => {
                obj([])
              }),
              v("code"),
            ],
          ),
        ) {
        abort(
          string(
            v("Localization may not replace code on page " + string(id) + "."),
          ),
        )
      }
    }
  }
  @web.undef()
}

///|
fn preferred_locale() -> V {
  let selected = @web.attempt(() => {
    @web.call(@web.global("localStorage"), "getItem", [locale_storage_key])
  })
  if same(selected, v("zh-CN")) {
    v("zh-CN")
  } else {
    v("en")
  }
}

///|
fn persist_locale(locale : V) -> V {
  @web.attempt(() => {
    @web.call(@web.global("localStorage"), "setItem", [
      locale_storage_key, locale,
    ])
  })
  |> ignore
  @web.undef()
}

///|
fn t(key : V, fallback : V) -> V {
  return if truthy(v(same(@web.opt(state, "locale"), v("zh-CN")))) {
    @host.invoke(text, [
      @host.coalesce(
        @host.lookup(@web.opt(@web.opt(state, "localization"), "ui"), key),
        () => fallback,
      ),
    ])
  } else {
    fallback
  }
}

///|
fn merge_localized(base : V, overlay : V) -> V {
  if truthy(
      @host.fallback(v(same(overlay, @web.undef())), () => {
        v(same(overlay, @values.absent))
      }),
    ) {
    return base
  }
  if truthy(
      @host.then_value(@web.call(@web.global("Array"), "isArray", [base]), () => {
        @web.call(@web.global("Array"), "isArray", [overlay])
      }),
    ) {
    return @web.call(base, "map", [
      v((item : V, index : V) => {
        merge_localized(item, @host.lookup(overlay, index))
      }),
    ])
  }
  if truthy(
      @host.then_value(
        @host.then_value(
          @host.then_value(
            @host.then_value(base, () => {
              v(same(v(@host.type_name(base)), v("object")))
            }),
            () => v(!truthy(@web.call(@web.global("Array"), "isArray", [base]))),
          ),
          () => v(same(v(@host.type_name(overlay)), v("object"))),
        ),
        () => v(!truthy(@web.call(@web.global("Array"), "isArray", [overlay]))),
      ),
    ) {
    let result : V = @host.merge([obj([]), base, obj([])])
    for
      element_5833 in @host.entries(
        @web.call(@web.global("Object"), "entries", [overlay]),
      ) {
      let group_5833 : V = element_5833
      let key : V = @web.opt(group_5833, "0")
      let value : V = @web.opt(group_5833, "1")
      @host.put(
        result,
        string(key),
        merge_localized(@host.lookup(base, key), value),
      )
      |> ignore
    }
    return result
  }
  return overlay
}

///|
fn page_data(page_or_id : V) -> V {
  let page : V = if truthy(v(same(v(@host.type_name(page_or_id)), v("string")))) {
    @web.call(@web.opt(state, "pageById"), "get", [page_or_id])
  } else {
    page_or_id
  }
  if truthy(
      @host.fallback(v(!truthy(page)), () => {
        v(!same(@web.opt(state, "locale"), v("zh-CN")))
      }),
    ) {
    return page
  }
  return merge_localized(
    page,
    @host.lookup(
      @web.opt(@web.opt(state, "localization"), "pages"),
      @web.opt(page, "id"),
    ),
  )
}

///|
fn group_label(group : V) -> V {
  if truthy(v(!same(@web.opt(state, "locale"), v("zh-CN")))) {
    return @host.fallback(@web.opt(group, "label"), () => v("Coursebook"))
  }
  return @host.invoke(text, [
    @host.fallback(
      @host.fallback(
        @host.lookup(
          @web.opt(@web.opt(state, "localization"), "navigation"),
          @web.opt(group, "id"),
        ),
        () => @web.opt(group, "label"),
      ),
      () => v("Coursebook"),
    ),
  ])
}

///|
fn load_json(path : V, required : V) -> V {
  v(
    @web.promise(() => {
      let response : V = await_value(
        @host.invoke(@web.global("fetch"), [
          path,
          obj([
            ("headers", obj([("Accept", v("application/json"))])),
            ("cache", v("no-store")),
          ]),
        ]),
      )
      if truthy(v(!truthy(@web.opt(response, "ok")))) {
        if truthy(
            @host.then_value(v(!truthy(required)), () => {
              v(same(@web.opt(response, "status"), v(404)))
            }),
          ) {
          return @values.absent
        }
        fail(string(v("Unable to load " + string(path) + ".")))
      }
      return @web.call(response, "json", [])
    }),
  )
}

///|
fn load_coursebook() -> V {
  v(
    @web.promise(() => {
      let group_6796 : V = await_value(
        @web.call(@web.global("Promise"), "all", [
          @host.sequence([
            load_json(v("./coursebook.json"), v(true)),
            load_json(v("./coursebook-evidence.json"), v(false)),
            load_json(v("./coursebook.zh-CN.json"), v(false)),
          ]),
        ]),
      )
      let book : V = @web.opt(group_6796, "0")
      let evidence : V = @web.opt(group_6796, "1")
      let localization : V = @web.opt(group_6796, "2")
      @web.checked(() => assert_book(book)) |> ignore
      @web.checked(() => assert_localization(localization, book)) |> ignore
      if truthy(
          @host.then_value(evidence, () => {
            v(
              !same(
                @web.opt(evidence, "contract_version"),
                expected_evidence_contract,
              ),
            )
          }),
        ) {
        fail(string(v("Unsupported coursebook evidence contract.")))
      }
      @host.put(state, "book", book) |> ignore
      @host.put(state, "evidence", evidence) |> ignore
      @host.put(state, "localization", localization) |> ignore
      @host.put(
        state,
        "locale",
        if truthy(
            @host.then_value(localization, () => {
              v(same(preferred_locale(), v("zh-CN")))
            }),
          ) {
          v("zh-CN")
        } else {
          v("en")
        },
      )
      |> ignore
      @host.put(
        state,
        "pageById",
        @web.create("Map", [
          @web.call(@web.opt(book, "pages"), "map", [
            v((page : V) => @host.sequence([@web.opt(page, "id"), page])),
          ]),
        ]),
      )
      |> ignore
      @host.put(
        state,
        "groupById",
        @web.create("Map", [
          @web.call(@web.opt(book, "navigation"), "map", [
            v((group : V) => @host.sequence([@web.opt(group, "id"), group])),
          ]),
        ]),
      )
      |> ignore
      @host.put(
        state,
        "sourceById",
        @web.create("Map", [
          @web.call(
            @host.invoke(array, [@web.opt(evidence, "sources")]),
            "map",
            [
              v((source : V) => @host.sequence([@web.opt(source, "id"), source])),
            ],
          ),
        ]),
      )
      |> ignore
      @web.undef()
    }),
  )
}

///|
fn page_href(page_id : V, arg_1 : V) -> V {
  let section_id : V = @host.default_value(arg_1, () => v(""))
  let url : V = @web.create("URL", [
    @web.opt(@web.opt(@web.global("window"), "location"), "href"),
  ])
  @web.call(@web.opt(url, "searchParams"), "set", [v("page"), page_id])
  |> ignore
  if truthy(@web.opt(state, "advancedVisible")) {
    @web.call(@web.opt(url, "searchParams"), "set", [v("view"), v("advanced")])
    |> ignore
  } else {
    @web.call(@web.opt(url, "searchParams"), "delete", [v("view")]) |> ignore
  }
  @host.put(
    url,
    "hash",
    if truthy(section_id) {
      v(
        "#" +
        string(@host.invoke(@web.global("encodeURIComponent"), [section_id])),
      )
    } else {
      v("")
    },
  )
  |> ignore
  return v(
    string(@web.opt(url, "pathname")) +
    string(@web.opt(url, "search")) +
    string(@web.opt(url, "hash")),
  )
}

///|
fn requested_page_id() -> V {
  let url : V = @web.create("URL", [
    @web.opt(@web.opt(@web.global("window"), "location"), "href"),
  ])
  let candidate : V = @web.call(@web.opt(url, "searchParams"), "get", [
    v("page"),
  ])
  let page : V = @web.call(@web.opt(state, "pageById"), "get", [candidate])
  @host.put(
    state,
    "advancedVisible",
    @host.fallback(
      v(
        same(
          @web.call(@web.opt(url, "searchParams"), "get", [v("view")]),
          v("advanced"),
        ),
      ),
      () => v(same(@web.opt(page, "visibility"), v("advanced"))),
    ),
  )
  |> ignore
  return if truthy(page) {
    @web.opt(page, "id")
  } else {
    @host.fallback(
      @web.opt(@host.lookup(@host.invoke(standard_pages, []), v(0)), "id"),
      () => {
        @web.opt(
          @host.lookup(@web.opt(@web.opt(state, "book"), "pages"), v(0)),
          "id",
        )
      },
    )
  }
}

///|
let is_advanced : V = v((value : V) => {
  v(same(@web.opt(value, "visibility"), v("advanced")))
})

///|
let page_is_visible : V = v((page : V) => {
  @host.then_value(@host.invoke(@web.global("Boolean"), [page]), () => {
    @host.fallback(@web.opt(state, "advancedVisible"), () => {
      v(!truthy(@host.invoke(is_advanced, [page])))
    })
  })
})

///|
let block_is_visible : V = v((block : V) => {
  @host.fallback(@web.opt(state, "advancedVisible"), () => {
    v(!truthy(@host.invoke(is_advanced, [block])))
  })
})

///|
let standard_pages : V = v(() => {
  @web.call(@web.opt(@web.opt(state, "book"), "pages"), "filter", [
    v((page : V) => v(!truthy(@host.invoke(is_advanced, [page])))),
  ])
})

///|
let visible_groups : V = v(() => {
  @web.call(@web.opt(@web.opt(state, "book"), "navigation"), "filter", [
    v((group : V) => {
      @host.then_value(
        @host.fallback(@web.opt(state, "advancedVisible"), () => {
          v(!truthy(@host.invoke(is_advanced, [group])))
        }),
        () => {
          @web.call(
            @host.invoke(array, [@web.opt(group, "page_ids")]),
            "some",
            [
              v((id : V) => {
                @host.invoke(page_is_visible, [
                  @web.call(@web.opt(state, "pageById"), "get", [id]),
                ])
              }),
            ],
          )
        },
      )
    }),
  ])
})

///|
fn current_group(page : V) -> V {
  return @host.fallback(
    @web.call(@web.opt(state, "groupById"), "get", [@web.opt(page, "group_id")]),
    () => {
      @web.call(@web.opt(@web.opt(state, "book"), "navigation"), "find", [
        v((group : V) => {
          @web.call(
            @host.invoke(array, [@web.opt(group, "page_ids")]),
            "includes",
            [@web.opt(page, "id")],
          )
        }),
      ])
    },
  )
}

///|
fn make_page_link(page_id : V, label : V, arg_2 : V) -> V {
  let class_name : V = @host.default_value(arg_2, () => v(""))
  let link : V = @host.invoke(element, [
    v("a"),
    obj([
      ("className", class_name),
      ("text", label),
      ("attrs", obj([("href", page_href(page_id, @web.undef()))])),
    ]),
  ])
  @web.call(link, "addEventListener", [
    v("click"),
    v((event : V) => {
      if truthy(
          @host.fallback(
            @host.fallback(
              @host.fallback(
                @host.fallback(v(!same(@web.opt(event, "button"), v(0))), () => {
                  @web.opt(event, "metaKey")
                }),
                () => @web.opt(event, "ctrlKey"),
              ),
              () => @web.opt(event, "shiftKey"),
            ),
            () => @web.opt(event, "altKey"),
          ),
        ) {
        return @web.undef()
      }
      @web.call(event, "preventDefault", []) |> ignore
      navigate(page_id, @web.undef()) |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  return link
}

///|
fn render_chrome() -> V {
  let project : V = @web.opt(@web.opt(state, "book"), "project")
  @host.put(
    @web.opt(@web.global("document"), "documentElement"),
    "lang",
    @web.opt(state, "locale"),
  )
  |> ignore
  @host.put(
    @web.global("document"),
    "title",
    v(
      string(@web.opt(project, "name")) +
      " · " +
      string(t(v("coursebook"), v("Coursebook"))),
    ),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-project-mark]")]),
    "textContent",
    @web.call(
      @web.call(
        @host.invoke(text, [
          @host.fallback(@web.opt(project, "short_name"), () => {
            @web.call(@web.opt(project, "name"), "slice", [v(0), v(2)])
          }),
        ]),
        "slice",
        [v(0), v(3)],
      ),
      "toUpperCase",
      [],
    ),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-project-name]")]),
    "textContent",
    @web.opt(project, "name"),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-guide-label]")]),
    "textContent",
    t(v("learning_guide"), v("Learning guide")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-skip-label]")]),
    "textContent",
    t(v("skip_to_content"), v("Skip to content")),
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-brand-home]")]),
    "setAttribute",
    [v("aria-label"), t(v("coursebook_home"), v("Coursebook home"))],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-product-nav]")]),
    "setAttribute",
    [v("aria-label"), t(v("coursebook_sections"), v("Coursebook sections"))],
  )
  |> ignore
  @web.call(@host.invoke(query_node, [v("[data-sidebar]")]), "setAttribute", [
    v("aria-label"),
    t(v("coursebook_navigation"), v("Coursebook navigation")),
  ])
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-pet-name]")]),
    "textContent",
    @web.call(
      t(v("pet_name"), v(string(@web.opt(project, "name")) + " guide")),
      "replace",
      [v("{project}"), @web.opt(project, "name")],
    ),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-locale-select]")]),
    "value",
    @web.opt(state, "locale"),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-language-label]")]),
    "textContent",
    t(v("language"), v("Language")),
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-locale-select]")]),
    "setAttribute",
    [v("aria-label"), t(v("language"), v("Language"))],
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-search-label]")]),
    "textContent",
    t(v("search"), v("Search")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-ask-label]")]),
    "textContent",
    t(v("ask_guide"), v("Ask guide")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-menu-label]")]),
    "textContent",
    t(v("menu"), v("Menu")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-toc-label]")]),
    "textContent",
    t(v("on_this_page"), v("On this page")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-search-kicker]")]),
    "textContent",
    t(v("coursebook_search"), v("Coursebook search")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-search-title]")]),
    "textContent",
    t(v("search_title"), v("Find a feature, flow, command, or error")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-close-search]")]),
    "textContent",
    t(v("close"), v("Close")),
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-close-search]")]),
    "setAttribute",
    [v("aria-label"), t(v("close_search"), v("Close search"))],
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-search-field-label]")]),
    "textContent",
    t(v("search_coursebook"), v("Search the coursebook")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-search-input]")]),
    "placeholder",
    t(v("search_placeholder"), v("Try “node enrollment” or an error code")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-source-summary]")]),
    "textContent",
    t(v("sources_freshness"), v("Sources and freshness")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-pet-subtitle]")]),
    "textContent",
    t(v("pet_subtitle"), v("Read-only coursebook assistant")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-close-pet-label]")]),
    "textContent",
    t(v("close"), v("Close")),
  )
  |> ignore
  @web.call(@host.invoke(query_node, [v("[data-close-pet]")]), "setAttribute", [
    v("aria-label"),
    t(v("close_assistant"), v("Close assistant")),
  ])
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-pet-boundary]")]),
    "textContent",
    t(
      v("pet_boundary"),
      v("Answers from this published coursebook · No commands are executed"),
    ),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-pet-question-label]")]),
    "textContent",
    t(
      v("pet_question_label"),
      v("Ask about features, architecture, usage, or debugging"),
    ),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-pet-input]")]),
    "placeholder",
    t(v("pet_placeholder"), v("How does a request reach a model runtime?")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-pet-submit-label]")]),
    "textContent",
    t(v("ask"), v("Ask")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-loading-label]")]),
    "textContent",
    t(v("loading"), v("Loading the coursebook…")),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-error-title]")]),
    "textContent",
    t(v("load_error"), v("The coursebook could not be loaded.")),
  )
  |> ignore
  let advanced_meta : V = @host.invoke(query_node, [v("[data-advanced-meta]")])
  @host.put(
    advanced_meta,
    "hidden",
    v(!truthy(@web.opt(state, "advancedVisible"))),
  )
  |> ignore
  let freshness : V = @host.invoke(query_node, [v("[data-freshness]")])
  @host.put(
    freshness,
    "textContent",
    @host.invoke(text, [
      @host.fallback(@web.opt(project, "freshness"), () => v("draft")),
    ]),
  )
  |> ignore
  @host.put(
    @web.opt(freshness, "dataset"),
    "tone",
    @host.invoke(text, [
      @host.fallback(@web.opt(project, "freshness"), () => v("draft")),
    ]),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-revision]")]),
    "textContent",
    if truthy(@web.opt(project, "revision")) {
      v(
        string(t(v("revision"), v("Revision"))) +
        " " +
        string(@web.opt(project, "revision")),
      )
    } else {
      t(v("revision_unavailable"), v("Revision unavailable"))
    },
  )
  |> ignore
  let advanced_toggle : V = @host.invoke(query_node, [
    v("[data-toggle-advanced]"),
  ])
  let has_advanced : V = @web.call(
    @web.opt(@web.opt(state, "book"), "pages"),
    "some",
    [is_advanced],
  )
  @host.put(advanced_toggle, "hidden", v(!truthy(has_advanced))) |> ignore
  @host.put(
    advanced_toggle,
    "textContent",
    if truthy(@web.opt(state, "advancedVisible")) {
      t(v("hide_technical_notes"), v("Hide technical notes"))
    } else {
      t(v("show_technical_notes"), v("Show technical notes"))
    },
  )
  |> ignore
  @web.call(advanced_toggle, "setAttribute", [
    v("aria-pressed"),
    if truthy(@web.opt(state, "advancedVisible")) {
      v("true")
    } else {
      v("false")
    },
  ])
  |> ignore
  let product_nav : V = @host.invoke(query_node, [v("[data-product-nav]")])
  let sidebar : V = @host.invoke(query_node, [v("[data-sidebar-nav]")])
  @host.invoke(clear, [product_nav]) |> ignore
  @host.invoke(clear, [sidebar]) |> ignore
  for group in @host.entries(@host.invoke(visible_groups, [])) {
    let page_ids : V = @web.call(
      @host.invoke(array, [@web.opt(group, "page_ids")]),
      "filter",
      [
        v((id : V) => {
          @host.invoke(page_is_visible, [
            @web.call(@web.opt(state, "pageById"), "get", [id]),
          ])
        }),
      ],
    )
    let first_id : V = @host.lookup(page_ids, v(0))
    let top_link : V = make_page_link(
      first_id,
      group_label(group),
      @web.undef(),
    )
    @host.put(@web.opt(top_link, "dataset"), "groupId", @web.opt(group, "id"))
    |> ignore
    @web.call(product_nav, "append", [top_link]) |> ignore
    let section : V = @host.invoke(element, [
      v("section"),
      obj([("className", v("sidebar-group"))]),
    ])
    @web.call(section, "append", [
      @host.invoke(element, [v("h2"), obj([("text", group_label(group))])]),
    ])
    |> ignore
    for page_id in @host.entries(page_ids) {
      let page : V = page_data(page_id)
      let link : V = make_page_link(
        page_id,
        @web.opt(page, "title"),
        @web.undef(),
      )
      @host.put(@web.opt(link, "dataset"), "pageId", page_id) |> ignore
      @web.call(section, "append", [link]) |> ignore
    }
    @web.call(sidebar, "append", [section]) |> ignore
  }
  render_pet_suggestions() |> ignore
  @web.undef()
}

///|
fn append_list(parent : V, items : V) -> V {
  let list : V = @host.invoke(element, [v("ul")])
  for item in @host.entries(@host.invoke(array, [items])) {
    @web.call(list, "append", [
      @host.invoke(element, [v("li"), obj([("text", item)])]),
    ])
    |> ignore
  }
  @web.call(parent, "append", [list]) |> ignore
  @web.undef()
}

///|
fn render_block(block : V, used_heading_ids : V) -> V {
  let kind : V = @host.invoke(text, [@web.opt(block, "kind")])
  if truthy(v(same(kind, v("heading")))) {
    let level : V = if truthy(
        v(
          same(
            @host.invoke(@web.global("Number"), [@web.opt(block, "level")]),
            v(3),
          ),
        ),
      ) {
      v(3)
    } else {
      v(2)
    }
    let node : V = @host.invoke(element, [
      v("h" + string(level)),
      obj([("text", @web.opt(block, "text"))]),
    ])
    let mut id : V = if truthy(bounded_id(@web.opt(block, "id"))) {
      @web.opt(block, "id")
    } else {
      slug(@web.opt(block, "text"))
    }
    let mut suffix : V = v(2)
    let base : V = id
    while truthy(@web.call(used_heading_ids, "has", [id])) {
      ({
        id = v(
          string(base) +
          "-" +
          string(
            {
              let prior = suffix
              ({
                suffix = @host.combine(suffix, v(1))
                suffix
              })
              |> ignore
              prior
            },
          ),
        )
        id
      })
      |> ignore
    }
    @web.call(used_heading_ids, "add", [id]) |> ignore
    @host.put(node, "id", id) |> ignore
    return node
  }
  if truthy(v(same(kind, v("paragraph")))) {
    return @host.invoke(element, [
      v("p"),
      obj([("text", @web.opt(block, "text"))]),
    ])
  }
  if truthy(v(same(kind, v("image")))) {
    if truthy(v(!truthy(safe_image_path(@web.opt(block, "src"))))) {
      return @values.absent
    }
    let figure : V = @host.invoke(element, [
      v("figure"),
      obj([("className", v("coursebook-image"))]),
    ])
    @web.call(figure, "append", [
      @host.invoke(element, [
        v("img"),
        obj([
          (
            "attrs",
            obj([
              ("src", @web.opt(block, "src")),
              ("alt", @host.fallback(@web.opt(block, "alt"), () => v(""))),
              ("loading", v("lazy")),
              ("decoding", v("async")),
            ]),
          ),
        ]),
      ]),
    ])
    |> ignore
    if truthy(@web.opt(block, "caption")) {
      @web.call(figure, "append", [
        @host.invoke(element, [
          v("figcaption"),
          obj([("text", @web.opt(block, "caption"))]),
        ]),
      ])
      |> ignore
    }
    return figure
  }
  if truthy(v(same(kind, v("bullets")))) {
    let list : V = @host.invoke(element, [v("ul")])
    for item in @host.entries(@host.invoke(array, [@web.opt(block, "items")])) {
      @web.call(list, "append", [
        @host.invoke(element, [v("li"), obj([("text", item)])]),
      ])
      |> ignore
    }
    return list
  }
  if truthy(v(same(kind, v("steps")))) {
    let list : V = @host.invoke(element, [
      v("ol"),
      obj([("className", v("step-list"))]),
    ])
    for item in @host.entries(@host.invoke(array, [@web.opt(block, "items")])) {
      let body : V = @host.invoke(element, [v("div")])
      @web.call(body, "append", [
        @host.invoke(element, [
          v("strong"),
          obj([("text", @web.opt(item, "title"))]),
        ]),
        @host.invoke(element, [v("p"), obj([("text", @web.opt(item, "text"))])]),
      ])
      |> ignore
      let row : V = @host.invoke(element, [v("li")])
      @web.call(row, "append", [body]) |> ignore
      @web.call(list, "append", [row]) |> ignore
    }
    return list
  }
  if truthy(v(same(kind, v("callout")))) {
    let node : V = @host.invoke(element, [
      v("aside"),
      obj([
        ("className", v("callout")),
        (
          "attrs",
          obj([
            (
              "data-tone",
              @host.fallback(@web.opt(block, "tone"), () => v("info")),
            ),
          ]),
        ),
      ]),
    ])
    @web.call(node, "append", [
      @host.invoke(element, [
        v("strong"),
        obj([("text", @web.opt(block, "title"))]),
      ]),
      @host.invoke(element, [v("p"), obj([("text", @web.opt(block, "text"))])]),
    ])
    |> ignore
    return node
  }
  if truthy(v(same(kind, v("code")))) {
    let node : V = @host.invoke(element, [
      v("section"),
      obj([("className", v("code-block"))]),
    ])
    let header : V = @host.invoke(element, [v("header")])
    @web.call(header, "append", [
      @host.invoke(element, [
        v("span"),
        obj([
          (
            "text",
            @host.fallback(
              @host.fallback(@web.opt(block, "label"), () => {
                @web.opt(block, "language")
              }),
              () => t(v("code"), v("Code")),
            ),
          ),
        ]),
      ]),
    ])
    |> ignore
    let copy : V = @host.invoke(element, [
      v("button"),
      obj([
        ("text", t(v("copy"), v("Copy"))),
        ("attrs", obj([("type", v("button"))])),
      ]),
    ])
    @web.call(copy, "addEventListener", [
      v("click"),
      v(() => {
        v(
          @web.promise(() => {
            try {
              @web.wait(() => {
                @web.call(
                  @web.opt(@web.global("navigator"), "clipboard"),
                  "writeText",
                  [@host.invoke(text, [@web.opt(block, "code")])],
                )
              })
              |> ignore
              @host.put(copy, "textContent", t(v("copied"), v("Copied")))
              |> ignore
              show_toast(t(v("copied_to_clipboard"), v("Copied to clipboard")))
              |> ignore
              @web.call(@web.global("window"), "setTimeout", [
                v(() => {
                  @host.put(copy, "textContent", t(v("copy"), v("Copy")))
                  |> ignore
                  @web.undef()
                }),
                v(1400),
              ])
              |> ignore
            } catch {
              _ =>
                show_toast(
                  t(
                    v("copy_unavailable"),
                    v("Copy is unavailable in this browser"),
                  ),
                )
                |> ignore
            }
            @web.undef()
          }),
        )
      }),
    ])
    |> ignore
    @web.call(header, "append", [copy]) |> ignore
    let pre : V = @host.invoke(element, [v("pre")])
    @web.call(pre, "append", [
      @host.invoke(element, [
        v("code"),
        obj([
          ("text", @web.opt(block, "code")),
          (
            "attrs",
            obj([
              (
                "data-language",
                @host.fallback(@web.opt(block, "language"), () => v("text")),
              ),
            ]),
          ),
        ]),
      ]),
    ])
    |> ignore
    @web.call(node, "append", [header, pre]) |> ignore
    return node
  }
  if truthy(v(same(kind, v("table")))) {
    let wrap : V = @host.invoke(element, [
      v("div"),
      obj([
        ("className", v("table-wrap")),
        (
          "attrs",
          obj([
            ("tabindex", v("0")),
            ("role", v("region")),
            (
              "aria-label",
              @host.fallback(@web.opt(block, "label"), () => {
                t(v("data_table"), v("Data table"))
              }),
            ),
          ]),
        ),
      ]),
    ])
    let table : V = @host.invoke(element, [v("table")])
    let head : V = @host.invoke(element, [v("thead")])
    let head_row : V = @host.invoke(element, [v("tr")])
    for
      column in @host.entries(@host.invoke(array, [@web.opt(block, "columns")])) {
      @web.call(head_row, "append", [
        @host.invoke(element, [
          v("th"),
          obj([("text", column), ("attrs", obj([("scope", v("col"))]))]),
        ]),
      ])
      |> ignore
    }
    @web.call(head, "append", [head_row]) |> ignore
    let body : V = @host.invoke(element, [v("tbody")])
    for values in @host.entries(@host.invoke(array, [@web.opt(block, "rows")])) {
      let row : V = @host.invoke(element, [v("tr")])
      for value in @host.entries(@host.invoke(array, [values])) {
        @web.call(row, "append", [
          @host.invoke(element, [v("td"), obj([("text", value)])]),
        ])
        |> ignore
      }
      @web.call(body, "append", [row]) |> ignore
    }
    @web.call(table, "append", [head, body]) |> ignore
    @web.call(wrap, "append", [table]) |> ignore
    return wrap
  }
  if truthy(v(same(kind, v("flow")))) {
    let node : V = @host.invoke(element, [
      v("section"),
      obj([("className", v("flow-block"))]),
    ])
    if truthy(@web.opt(block, "title")) {
      @web.call(node, "append", [
        @host.invoke(element, [
          v("strong"),
          obj([("text", @web.opt(block, "title"))]),
        ]),
      ])
      |> ignore
    }
    let track : V = @host.invoke(element, [
      v("div"),
      obj([("className", v("flow-track"))]),
    ])
    for step in @host.entries(@host.invoke(array, [@web.opt(block, "steps")])) {
      let card : V = @host.invoke(element, [
        v("div"),
        obj([
          ("className", v("flow-step")),
          (
            "attrs",
            obj([
              (
                "data-tone",
                @host.fallback(@web.opt(step, "tone"), () => v("default")),
              ),
            ]),
          ),
        ]),
      ])
      @web.call(card, "append", [
        @host.invoke(element, [
          v("strong"),
          obj([("text", @web.opt(step, "title"))]),
        ]),
        @host.invoke(element, [v("p"), obj([("text", @web.opt(step, "text"))])]),
      ])
      |> ignore
      @web.call(track, "append", [card]) |> ignore
    }
    @web.call(node, "append", [track]) |> ignore
    return node
  }
  if truthy(v(same(kind, v("cards")))) {
    let grid : V = @host.invoke(element, [
      v("div"),
      obj([("className", v("card-grid"))]),
    ])
    for item in @host.entries(@host.invoke(array, [@web.opt(block, "items")])) {
      let mut card : V = @web.undef()
      if truthy(
          @web.call(@web.opt(state, "pageById"), "has", [@web.opt(item, "href")]),
        ) {
        ({
          card = make_page_link(
            @web.opt(item, "href"),
            v(""),
            v("content-card"),
          )
          card
        })
        |> ignore
      } else if truthy(
          @web.call(
            @web.create("RegExp", [v("^https:\\/\\/"), v("")]),
            "test",
            [@host.invoke(text, [@web.opt(item, "href")])],
          ),
        ) {
        ({
          card = @host.invoke(element, [
            v("a"),
            obj([
              ("className", v("content-card")),
              (
                "attrs",
                obj([
                  ("href", @web.opt(item, "href")),
                  ("target", v("_blank")),
                  ("rel", v("noreferrer")),
                ]),
              ),
            ]),
          ])
          card
        })
        |> ignore
      } else {
        ({
          card = @host.invoke(element, [
            v("article"),
            obj([("className", v("content-card"))]),
          ])
          card
        })
        |> ignore
      }
      @web.call(card, "append", [
        @host.invoke(element, [
          v("strong"),
          obj([("text", @web.opt(item, "title"))]),
        ]),
        @host.invoke(element, [v("p"), obj([("text", @web.opt(item, "text"))])]),
      ])
      |> ignore
      @web.call(grid, "append", [card]) |> ignore
    }
    return grid
  }
  if truthy(v(same(kind, v("troubleshooting")))) {
    let node : V = @host.invoke(element, [
      v("section"),
      obj([("className", v("troubleshooting"))]),
    ])
    let header : V = @host.invoke(element, [v("header")])
    @web.call(header, "append", [
      @host.invoke(element, [
        v("small"),
        obj([("text", t(v("symptom"), v("Symptom")))]),
      ]),
      @host.invoke(element, [
        v("strong"),
        obj([("text", @web.opt(block, "symptom"))]),
      ]),
    ])
    |> ignore
    let grid : V = @host.invoke(element, [
      v("div"),
      obj([("className", v("troubleshooting-grid"))]),
    ])
    let sections : V = @host.sequence([
      @host.sequence([
        t(v("likely_causes"), v("Likely causes")),
        @web.opt(block, "likely_causes"),
      ]),
      @host.sequence([
        t(v("safe_checks"), v("Safe checks")),
        @web.opt(block, "checks"),
      ]),
      @host.sequence([
        t(v("resolution"), v("Resolution")),
        @web.opt(block, "resolution"),
      ]),
      @host.sequence([
        t(v("escalate_when"), v("Escalate when")),
        @host.fallback(@web.opt(block, "escalate_when"), () => {
          @host.sequence([
            t(
              v("escalate_default"),
              v("The documented checks do not isolate the failure."),
            ),
          ])
        }),
      ]),
    ])
    for element_19942 in @host.entries(sections) {
      let group_19942 : V = element_19942
      let title : V = @web.opt(group_19942, "0")
      let items : V = @web.opt(group_19942, "1")
      let section : V = @host.invoke(element, [v("section")])
      @web.call(section, "append", [
        @host.invoke(element, [v("h3"), obj([("text", title)])]),
      ])
      |> ignore
      append_list(section, items) |> ignore
      @web.call(grid, "append", [section]) |> ignore
    }
    @web.call(node, "append", [header, grid]) |> ignore
    return node
  }
  if truthy(v(same(kind, v("checkpoint")))) {
    let node : V = @host.invoke(element, [
      v("aside"),
      obj([("className", v("checkpoint"))]),
    ])
    @web.call(node, "append", [
      @host.invoke(element, [
        v("strong"),
        obj([("text", @web.opt(block, "question"))]),
      ]),
    ])
    |> ignore
    let details : V = @host.invoke(element, [v("details")])
    @web.call(details, "append", [
      @host.invoke(element, [
        v("summary"),
        obj([("text", t(v("reveal_answer"), v("Reveal answer")))]),
      ]),
      @host.invoke(element, [v("p"), obj([("text", @web.opt(block, "answer"))])]),
    ])
    |> ignore
    @web.call(node, "append", [details]) |> ignore
    if truthy(
        v(
          number(
            @host.invoke(@web.global("Number"), [
              @web.opt(block, "revisit_after_days"),
            ]),
          ) >
          number(v(0)),
        ),
      ) {
      @web.call(node, "append", [
        @host.invoke(element, [
          v("small"),
          obj([
            (
              "text",
              @web.call(
                t(
                  v("revisit_after"),
                  v(
                    "Revisit after " +
                    string(
                      @host.invoke(@web.global("Number"), [
                        @web.opt(block, "revisit_after_days"),
                      ]),
                    ) +
                    " days.",
                  ),
                ),
                "replace",
                [
                  v("{days}"),
                  @host.invoke(@web.global("String"), [
                    @host.invoke(@web.global("Number"), [
                      @web.opt(block, "revisit_after_days"),
                    ]),
                  ]),
                ],
              ),
            ),
          ]),
        ]),
      ])
      |> ignore
    }
    return node
  }
  return @values.absent
}

///|
fn render_toc(headings : V) -> V {
  let toc : V = @host.invoke(query_node, [v("[data-toc]")])
  @host.invoke(clear, [toc]) |> ignore
  for heading in @host.entries(headings) {
    let link : V = @host.invoke(element, [
      v("a"),
      obj([
        ("text", @web.opt(heading, "textContent")),
        (
          "attrs",
          obj([
            (
              "href",
              v(
                "#" +
                string(
                  @host.invoke(@web.global("encodeURIComponent"), [
                    @web.opt(heading, "id"),
                  ]),
                ),
              ),
            ),
            (
              "data-level",
              if truthy(v(same(@web.opt(heading, "tagName"), v("H3")))) {
                v("3")
              } else {
                v("2")
              },
            ),
          ]),
        ),
      ]),
    ])
    @web.call(link, "addEventListener", [
      v("click"),
      v((event : V) => {
        @web.call(event, "preventDefault", []) |> ignore
        @web.call(@web.global("history"), "replaceState", [
          obj([("page", @web.opt(@web.opt(state, "page"), "id"))]),
          v(""),
          page_href(
            @web.opt(@web.opt(state, "page"), "id"),
            @web.opt(heading, "id"),
          ),
        ])
        |> ignore
        @web.call(heading, "scrollIntoView", [
          obj([
            (
              "behavior",
              if truthy(
                  @web.opt(
                    @host.invoke(@web.global("matchMedia"), [
                      v("(prefers-reduced-motion: reduce)"),
                    ]),
                    "matches",
                  ),
                ) {
                v("auto")
              } else {
                v("smooth")
              },
            ),
          ]),
        ])
        |> ignore
        @web.undef()
      }),
    ])
    |> ignore
    @web.call(toc, "append", [link]) |> ignore
  }
  @web.undef()
}

///|
fn render_sources(page : V) -> V {
  let container : V = @host.invoke(query_node, [v("[data-source-list]")])
  @host.invoke(clear, [container]) |> ignore
  let list : V = @host.invoke(element, [
    v("ul"),
    obj([("className", v("source-list"))]),
  ])
  for
    source_id in @host.entries(
      @host.invoke(array, [@web.opt(page, "source_ids")]),
    ) {
    let source : V = @web.call(@web.opt(state, "sourceById"), "get", [source_id])
    let label : V = if truthy(source) {
      v(
        string(@web.opt(source, "id")) +
        " · " +
        string(
          @host.fallback(
            @host.fallback(@web.opt(source, "path"), () => {
              @web.opt(source, "kind")
            }),
            () => v("source"),
          ),
        ),
      )
    } else {
      v(string(source_id) + " · evidence record unavailable")
    }
    @web.call(list, "append", [
      @host.invoke(element, [v("li"), obj([("text", label)])]),
    ])
    |> ignore
  }
  if truthy(v(!truthy(@web.opt(list, "childElementCount")))) {
    @web.call(list, "append", [
      @host.invoke(element, [
        v("li"),
        obj([
          (
            "text",
            t(
              v("no_sources"),
              v("No source references were published for this page."),
            ),
          ),
        ]),
      ]),
    ])
    |> ignore
  }
  let repo : V = @web.opt(@web.opt(state, "evidence"), "repository")
  if truthy(repo) {
    @web.call(list, "append", [
      @host.invoke(element, [
        v("li"),
        obj([
          (
            "text",
            @web.call(
              @web.call(
                @web.call(
                  t(
                    v("inspected_repository"),
                    v(
                      "Inspected " +
                      string(
                        @host.fallback(@web.opt(repo, "revision"), () => {
                          v("unknown revision")
                        }),
                      ) +
                      " · working tree " +
                      string(
                        @host.fallback(@web.opt(repo, "working_tree"), () => {
                          v("unknown")
                        }),
                      ) +
                      " · " +
                      string(
                        @host.fallback(@web.opt(repo, "inspected_at"), () => {
                          v("time unavailable")
                        }),
                      ),
                    ),
                  ),
                  "replace",
                  [
                    v("{revision}"),
                    @host.fallback(@web.opt(repo, "revision"), () => {
                      v("unknown revision")
                    }),
                  ],
                ),
                "replace",
                [
                  v("{working_tree}"),
                  @host.fallback(@web.opt(repo, "working_tree"), () => {
                    v("unknown")
                  }),
                ],
              ),
              "replace",
              [
                v("{time}"),
                @host.fallback(@web.opt(repo, "inspected_at"), () => {
                  v("time unavailable")
                }),
              ],
            ),
          ),
        ]),
      ]),
    ])
    |> ignore
  }
  @web.call(container, "append", [list]) |> ignore
  @web.undef()
}

///|
fn flat_page_order() -> V {
  return @web.call(@host.invoke(visible_groups, []), "flatMap", [
    v((group : V) => {
      @web.call(@host.invoke(array, [@web.opt(group, "page_ids")]), "filter", [
        v((id : V) => {
          @host.invoke(page_is_visible, [
            @web.call(@web.opt(state, "pageById"), "get", [id]),
          ])
        }),
      ])
    }),
  ])
}

///|
fn render_pagination(page : V) -> V {
  let node : V = @host.invoke(query_node, [v("[data-pagination]")])
  @web.call(node, "setAttribute", [
    v("aria-label"),
    t(v("previous_next"), v("Previous and next pages")),
  ])
  |> ignore
  @host.invoke(clear, [node]) |> ignore
  let ids : V = flat_page_order()
  let index : V = @web.call(ids, "indexOf", [@web.opt(page, "id")])
  let links : V = @host.sequence([
    if truthy(v(number(index) > number(v(0)))) {
      @host.sequence([
        @host.lookup(ids, v(number(index) - number(v(1)))),
        t(v("previous"), v("Previous")),
      ])
    } else {
      @values.absent
    },
    if truthy(
        v(
          number(index) <
          number(v(number(@web.opt(ids, "length")) - number(v(1)))),
        ),
      ) {
      @host.sequence([
        @host.lookup(ids, @host.combine(index, v(1))),
        t(v("next"), v("Next")),
      ])
    } else {
      @values.absent
    },
  ])
  for item in @host.entries(links) {
    if truthy(v(!truthy(item))) {
      @web.call(node, "append", [@host.invoke(element, [v("span")])]) |> ignore
      continue
    }
    let target : V = page_data(@host.lookup(item, v(0)))
    let link : V = make_page_link(@web.opt(target, "id"), v(""), @web.undef())
    @web.call(link, "append", [
      @host.invoke(element, [
        v("small"),
        obj([("text", @host.lookup(item, v(1)))]),
      ]),
      @host.invoke(element, [
        v("strong"),
        obj([("text", @web.opt(target, "title"))]),
      ]),
    ])
    |> ignore
    @web.call(node, "append", [link]) |> ignore
  }
  @web.undef()
}

///|
fn render_page(page_id : V, arg_1 : V) -> V {
  let focus_main : V = @host.default_value(arg_1, () => v(false))
  let requested : V = @web.call(@web.opt(state, "pageById"), "get", [page_id])
  if truthy(@host.invoke(is_advanced, [requested])) {
    @host.put(state, "advancedVisible", v(true)) |> ignore
  }
  let page : V = page_data(
    if truthy(@host.invoke(page_is_visible, [requested])) {
      requested
    } else {
      @host.fallback(@host.lookup(@host.invoke(standard_pages, []), v(0)), () => {
        @host.lookup(@web.opt(@web.opt(state, "book"), "pages"), v(0))
      })
    },
  )
  @host.put(state, "page", page) |> ignore
  let group : V = current_group(page)
  render_chrome() |> ignore
  @host.put(
    @web.global("document"),
    "title",
    v(
      string(@web.opt(page, "title")) +
      " · " +
      string(@web.opt(@web.opt(@web.opt(state, "book"), "project"), "name")),
    ),
  )
  |> ignore
  let status : V = @host.invoke(query_node, [v("[data-page-status]")])
  @host.put(status, "hidden", v(!truthy(@web.opt(state, "advancedVisible"))))
  |> ignore
  @host.put(
    status,
    "textContent",
    t(
      v(
        "status_" +
        string(
          @host.invoke(text, [
            @host.fallback(@web.opt(page, "status"), () => v("documented")),
          ]),
        ),
      ),
      @host.invoke(text, [
        @host.fallback(@web.opt(page, "status"), () => v("documented")),
      ]),
    ),
  )
  |> ignore
  @host.put(
    @web.opt(status, "dataset"),
    "status",
    @host.invoke(text, [
      @host.fallback(@web.opt(page, "status"), () => v("documented")),
    ]),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-page-effort]")]),
    "textContent",
    if truthy(
        v(
          number(
            @host.invoke(@web.global("Number"), [
              @web.opt(page, "estimated_minutes"),
            ]),
          ) >
          number(v(0)),
        ),
      ) {
      v(
        string(
          @host.invoke(@web.global("Number"), [
            @web.opt(page, "estimated_minutes"),
          ]),
        ) +
        " " +
        string(t(v("minutes"), v("min"))),
      )
    } else {
      v("")
    },
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-page-title]")]),
    "textContent",
    @web.opt(page, "title"),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-page-summary]")]),
    "textContent",
    @web.opt(page, "summary"),
  )
  |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-page-audience]")]),
    "textContent",
    if truthy(@web.opt(page, "audience")) {
      @web.call(
        t(v("for_audience"), v("For " + string(@web.opt(page, "audience")))),
        "replace",
        [v("{audience}"), @web.opt(page, "audience")],
      )
    } else {
      v("")
    },
  )
  |> ignore
  let breadcrumbs : V = @host.invoke(query_node, [v("[data-breadcrumbs]")])
  @web.call(breadcrumbs, "setAttribute", [
    v("aria-label"),
    t(v("breadcrumb"), v("Breadcrumb")),
  ])
  |> ignore
  @host.invoke(clear, [breadcrumbs]) |> ignore
  @web.call(breadcrumbs, "append", [
    make_page_link(
      @web.opt(
        @host.lookup(@web.opt(@web.opt(state, "book"), "pages"), v(0)),
        "id",
      ),
      @web.opt(@web.opt(@web.opt(state, "book"), "project"), "name"),
      @web.undef(),
    ),
  ])
  |> ignore
  @web.call(breadcrumbs, "append", [
    @host.invoke(element, [v("span"), obj([("text", v("›"))])]),
    @host.invoke(element, [v("span"), obj([("text", group_label(group))])]),
  ])
  |> ignore
  let body : V = @host.invoke(query_node, [v("[data-page-body]")])
  @host.invoke(clear, [body]) |> ignore
  let used_heading_ids : V = @web.create("Set", [])
  for
    block in @host.entries(
      @web.call(@host.invoke(array, [@web.opt(page, "blocks")]), "filter", [
        block_is_visible,
      ]),
    ) {
    let rendered : V = render_block(block, used_heading_ids)
    if truthy(rendered) {
      @web.call(body, "append", [rendered]) |> ignore
    }
  }
  let headings : V = @host.invoke(query_all, [v("h2[id], h3[id]"), body])
  render_toc(headings) |> ignore
  @host.put(
    @host.invoke(query_node, [v("[data-source-disclosure]")]),
    "hidden",
    v(!truthy(@web.opt(state, "advancedVisible"))),
  )
  |> ignore
  if truthy(@web.opt(state, "advancedVisible")) {
    render_sources(page) |> ignore
  }
  render_pagination(page) |> ignore
  @web.call(@host.invoke(query_all, [v("[data-page-id]")]), "forEach", [
    v((link : V) => {
      @web.call(link, "setAttribute", [
        v("aria-current"),
        if truthy(
            v(
              same(
                @web.opt(@web.opt(link, "dataset"), "pageId"),
                @web.opt(page, "id"),
              ),
            ),
          ) {
          v("page")
        } else {
          v("false")
        },
      ])
    }),
  ])
  |> ignore
  @web.call(@host.invoke(query_all, [v("[data-group-id]")]), "forEach", [
    v((link : V) => {
      @web.call(link, "setAttribute", [
        v("aria-current"),
        if truthy(
            v(
              same(
                @web.opt(@web.opt(link, "dataset"), "groupId"),
                @web.opt(group, "id"),
              ),
            ),
          ) {
          v("true")
        } else {
          v("false")
        },
      ])
    }),
  ])
  |> ignore
  @host.put(@host.invoke(query_node, [v("[data-loading]")]), "hidden", v(true))
  |> ignore
  @host.put(@host.invoke(query_node, [v("[data-error]")]), "hidden", v(true))
  |> ignore
  @host.put(@host.invoke(query_node, [v("[data-article]")]), "hidden", v(false))
  |> ignore
  close_mobile_nav() |> ignore
  if truthy(focus_main) {
    @web.call(@host.invoke(query_node, [v("#coursebook-main")]), "focus", [
      obj([("preventScroll", v(true))]),
    ])
    |> ignore
  }
  let section : V = @host.invoke(@web.global("decodeURIComponent"), [
    @web.call(
      @web.opt(@web.opt(@web.global("window"), "location"), "hash"),
      "replace",
      [@web.create("RegExp", [v("^#"), v("")]), v("")],
    ),
  ])
  if truthy(section) {
    @web.call(@web.global("window"), "requestAnimationFrame", [
      v(() => {
        @host.optional_method(
          @web.call(@web.global("document"), "getElementById", [section]),
          "scrollIntoView",
          [],
        )
      }),
    ])
    |> ignore
  } else {
    @web.call(@web.global("window"), "scrollTo", [
      obj([("top", v(0)), ("behavior", v("auto"))]),
    ])
    |> ignore
  }
  @web.undef()
}

///|
fn navigate(page_id : V, arg_1 : V) -> V {
  let options : V = @host.default_value(arg_1, () => obj([]))
  if truthy(
      v(!truthy(@web.call(@web.opt(state, "pageById"), "has", [page_id]))),
    ) {
    return @web.undef()
  }
  if truthy(
      @host.invoke(is_advanced, [
        @web.call(@web.opt(state, "pageById"), "get", [page_id]),
      ]),
    ) {
    @host.put(state, "advancedVisible", v(true)) |> ignore
  }
  if truthy(@web.opt(options, "replace")) {
    @web.call(@web.global("history"), "replaceState", [
      obj([("page", page_id)]),
      v(""),
      page_href(
        page_id,
        @host.fallback(@web.opt(options, "sectionId"), () => v("")),
      ),
    ])
    |> ignore
  } else {
    @web.call(@web.global("history"), "pushState", [
      obj([("page", page_id)]),
      v(""),
      page_href(
        page_id,
        @host.fallback(@web.opt(options, "sectionId"), () => v("")),
      ),
    ])
    |> ignore
  }
  render_page(page_id, v(true)) |> ignore
  if truthy(@web.opt(options, "sectionId")) {
    @web.call(@web.global("window"), "requestAnimationFrame", [
      v(() => {
        @host.optional_method(
          @web.call(@web.global("document"), "getElementById", [
            @web.opt(options, "sectionId"),
          ]),
          "scrollIntoView",
          [],
        )
      }),
    ])
    |> ignore
  }
  @web.undef()
}

///|
fn page_search_text(page : V) -> V {
  fn collect(value : V) -> V {
    if truthy(v(same(v(@host.type_name(value)), v("string")))) {
      return value
    }
    if truthy(@web.call(@web.global("Array"), "isArray", [value])) {
      return @web.call(@web.call(value, "map", [v(collect)]), "join", [v(" ")])
    }
    if truthy(
        @host.then_value(value, () => {
          v(same(v(@host.type_name(value)), v("object")))
        }),
      ) {
      return @web.call(
        @web.call(@web.call(@web.global("Object"), "values", [value]), "map", [
          v(collect),
        ]),
        "join",
        [v(" ")],
      )
    }
    return v("")
  }
  return @web.call(
    @host.invoke(v(collect), [
      @host.sequence([
        @web.opt(page, "title"),
        @web.opt(page, "summary"),
        @web.opt(page, "tags"),
        @web.call(@host.invoke(array, [@web.opt(page, "blocks")]), "filter", [
          block_is_visible,
        ]),
      ]),
    ]),
    "toLocaleLowerCase",
    [],
  )
}

///|
fn render_search(query : V) -> V {
  let results : V = @host.invoke(query_node, [v("[data-search-results]")])
  @host.invoke(clear, [results]) |> ignore
  let words : V = @web.call(
    @web.call(
      @web.call(
        @web.call(@host.invoke(text, [query]), "trim", []),
        "toLocaleLowerCase",
        [],
      ),
      "split",
      [@web.create("RegExp", [v("\\s+"), v("u")])],
    ),
    "filter",
    [@web.global("Boolean")],
  )
  let ranked : V = @web.call(
    @web.call(
      @web.call(
        @web.call(
          @web.call(
            @web.call(@web.opt(@web.opt(state, "book"), "pages"), "filter", [
              page_is_visible,
            ]),
            "map",
            [v((page : V) => page_data(page))],
          ),
          "map",
          [
            v((page : V) => {
              let haystack : V = page_search_text(page)
              let score : V = @web.call(words, "reduce", [
                v((total : V, word : V) => {
                  @host.combine(
                    total,
                    if truthy(@web.call(haystack, "includes", [word])) {
                      v(1)
                    } else {
                      v(0)
                    },
                  )
                }),
                v(0),
              ])
              return obj([("page", page), ("score", score)])
            }),
          ],
        ),
        "filter",
        [
          v((item : V) => {
            @host.fallback(v(!truthy(@web.opt(words, "length"))), () => {
              v(number(@web.opt(item, "score")) > number(v(0)))
            })
          }),
        ],
      ),
      "sort",
      [
        v((a : V, b : V) => {
          v(number(@web.opt(b, "score")) - number(@web.opt(a, "score")))
        }),
      ],
    ),
    "slice",
    [v(0), v(20)],
  )
  if truthy(v(!truthy(@web.opt(ranked, "length")))) {
    @web.call(results, "append", [
      @host.invoke(element, [
        v("div"),
        obj([
          ("className", v("search-empty")),
          (
            "text",
            t(
              v("search_empty"),
              v(
                "No matching page. Try a component name, command, error code, or shorter phrase.",
              ),
            ),
          ),
        ]),
      ]),
    ])
    |> ignore
    return @web.undef()
  }
  for element_27866 in @host.entries(ranked) {
    let group_27866 : V = element_27866
    let page : V = @web.opt(group_27866, "page")
    let button : V = @host.invoke(element, [
      v("button"),
      obj([
        ("className", v("search-result")),
        ("attrs", obj([("type", v("button")), ("role", v("option"))])),
      ]),
    ])
    @web.call(button, "append", [
      @host.invoke(element, [
        v("strong"),
        obj([("text", @web.opt(page, "title"))]),
      ]),
      @host.invoke(element, [
        v("small"),
        obj([("text", @web.opt(page, "summary"))]),
      ]),
    ])
    |> ignore
    @web.call(button, "addEventListener", [
      v("click"),
      v(() => {
        @web.call(
          @host.invoke(query_node, [v("[data-search-dialog]")]),
          "close",
          [],
        )
        |> ignore
        navigate(@web.opt(page, "id"), @web.undef()) |> ignore
        @web.undef()
      }),
    ])
    |> ignore
    @web.call(results, "append", [button]) |> ignore
  }
  @web.undef()
}

///|
fn open_search() -> V {
  let dialog : V = @host.invoke(query_node, [v("[data-search-dialog]")])
  if truthy(v(!truthy(@web.opt(dialog, "open")))) {
    @web.call(dialog, "showModal", []) |> ignore
  }
  let input : V = @host.invoke(query_node, [v("[data-search-input]")])
  @host.put(input, "value", v("")) |> ignore
  render_search(v("")) |> ignore
  @web.call(@web.global("window"), "setTimeout", [
    v(() => @web.call(input, "focus", [])),
    v(0),
  ])
  |> ignore
  @web.undef()
}

///|
fn open_mobile_nav() -> V {
  @web.call(
    @web.opt(@web.opt(@web.global("document"), "body"), "classList"),
    "add",
    [v("nav-open")],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-toggle-nav]")]),
    "setAttribute",
    [v("aria-expanded"), v("true")],
  )
  |> ignore
  @host.put(@host.invoke(query_node, [v("[data-scrim]")]), "hidden", v(false))
  |> ignore
  @web.undef()
}

///|
fn toggle_advanced() -> V {
  @host.put(
    state,
    "advancedVisible",
    v(!truthy(@web.opt(state, "advancedVisible"))),
  )
  |> ignore
  let mut page_id : V = @host.fallback(
    @host.fallback(@web.opt(@web.opt(state, "page"), "id"), () => {
      @web.opt(@host.lookup(@host.invoke(standard_pages, []), v(0)), "id")
    }),
    () => {
      @web.opt(
        @host.lookup(@web.opt(@web.opt(state, "book"), "pages"), v(0)),
        "id",
      )
    },
  )
  if truthy(
      @host.then_value(v(!truthy(@web.opt(state, "advancedVisible"))), () => {
        @host.invoke(is_advanced, [
          @web.call(@web.opt(state, "pageById"), "get", [page_id]),
        ])
      }),
    ) {
    ({
      page_id = @host.fallback(
        @web.opt(@host.lookup(@host.invoke(standard_pages, []), v(0)), "id"),
        () => {
          @web.opt(
            @host.lookup(@web.opt(@web.opt(state, "book"), "pages"), v(0)),
            "id",
          )
        },
      )
      page_id
    })
    |> ignore
  }
  let url : V = @web.create("URL", [
    @web.opt(@web.opt(@web.global("window"), "location"), "href"),
  ])
  if truthy(@web.opt(state, "advancedVisible")) {
    @web.call(@web.opt(url, "searchParams"), "set", [v("view"), v("advanced")])
    |> ignore
  } else {
    @web.call(@web.opt(url, "searchParams"), "delete", [v("view")]) |> ignore
  }
  @web.call(@web.opt(url, "searchParams"), "set", [v("page"), page_id])
  |> ignore
  @host.put(url, "hash", v("")) |> ignore
  @web.call(@web.global("history"), "replaceState", [
    obj([("page", page_id)]),
    v(""),
    v(string(@web.opt(url, "pathname")) + string(@web.opt(url, "search"))),
  ])
  |> ignore
  render_page(page_id, v(true)) |> ignore
  @web.undef()
}

///|
fn change_locale(locale : V) -> V {
  let next : V = if truthy(
      @host.then_value(v(same(locale, v("zh-CN"))), () => {
        @web.opt(state, "localization")
      }),
    ) {
    v("zh-CN")
  } else {
    v("en")
  }
  if truthy(v(same(next, @web.opt(state, "locale")))) {
    return @web.undef()
  }
  @host.put(state, "locale", next) |> ignore
  persist_locale(next) |> ignore
  @host.invoke(clear, [@host.invoke(query_node, [v("[data-pet-thread]")])])
  |> ignore
  render_page(
    @host.fallback(@web.opt(@web.opt(state, "page"), "id"), () => {
      requested_page_id()
    }),
    @web.undef(),
  )
  |> ignore
  if truthy(
      @web.opt(@host.invoke(query_node, [v("[data-search-dialog]")]), "open"),
    ) {
    render_search(
      @web.opt(@host.invoke(query_node, [v("[data-search-input]")]), "value"),
    )
    |> ignore
  }
  @web.call(@host.invoke(query_node, [v("[data-locale-select]")]), "focus", [])
  |> ignore
  @web.undef()
}

///|
fn close_mobile_nav() -> V {
  @web.call(
    @web.opt(@web.opt(@web.global("document"), "body"), "classList"),
    "remove",
    [v("nav-open")],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-toggle-nav]")]),
    "setAttribute",
    [v("aria-expanded"), v("false")],
  )
  |> ignore
  if truthy(
      @web.opt(@host.invoke(query_node, [v("[data-pet-panel]")]), "hidden"),
    ) {
    @host.put(@host.invoke(query_node, [v("[data-scrim]")]), "hidden", v(true))
    |> ignore
  }
  @web.undef()
}

///|
fn pet_session_id() -> V {
  let key : V = v("moonbook.coursebook.pet.session.v1")
  @web.checked(() => {
    let current : V = @web.call(@web.global("sessionStorage"), "getItem", [key])
    if truthy(
        @web.call(
          @web.create("RegExp", [v("^[A-Za-z0-9_-]{1,80}$"), v("")]),
          "test",
          [@host.fallback(current, () => v(""))],
        ),
      ) {
      return current
    }
    let generated : V = @web.call(
      v(
        "browser-" +
        string(
          @web.call(
            @web.call(@web.global("crypto"), "randomUUID", []),
            "replaceAll",
            [v("-"), v("")],
          ),
        ),
      ),
      "slice",
      [v(0), v(80)],
    )
    @web.call(@web.global("sessionStorage"), "setItem", [key, generated])
    |> ignore
    generated
  }) catch {
    _ => v("browser")
  }
}

///|
fn add_pet_message(role : V, value : V, arg_2 : V, arg_3 : V) -> V {
  let citations : V = @host.default_value(arg_2, () => @host.sequence([]))
  let confidence : V = @host.default_value(arg_3, () => v(""))
  let node : V = @host.invoke(element, [
    v("div"),
    obj([
      ("className", v("pet-message")),
      ("text", value),
      ("attrs", obj([("data-role", role)])),
    ]),
  ])
  if truthy(@host.then_value(v(same(role, v("assistant"))), () => confidence)) {
    @web.call(node, "append", [
      @host.invoke(element, [
        v("small"),
        obj([
          (
            "text",
            v(
              string(t(v("evidence"), v("Evidence"))) +
              ": " +
              string(t(v("confidence_" + string(confidence)), confidence)),
            ),
          ),
        ]),
      ]),
    ])
    |> ignore
  }
  if truthy(
      @host.then_value(v(same(role, v("assistant"))), () => {
        @web.opt(citations, "length")
      }),
    ) {
    let list : V = @host.invoke(element, [
      v("div"),
      obj([("className", v("pet-citations"))]),
    ])
    for citation in @host.entries(citations) {
      let page : V = page_data(@web.opt(citation, "page_id"))
      if truthy(v(!truthy(page))) {
        continue
      }
      let button : V = @host.invoke(element, [
        v("button"),
        obj([
          ("text", @web.opt(page, "title")),
          ("attrs", obj([("type", v("button"))])),
        ]),
      ])
      @web.call(button, "addEventListener", [
        v("click"),
        v(() => {
          close_pet() |> ignore
          navigate(
            @web.opt(page, "id"),
            obj([
              (
                "sectionId",
                @host.fallback(@web.opt(citation, "section_id"), () => v("")),
              ),
            ]),
          )
          |> ignore
          @web.undef()
        }),
      ])
      |> ignore
      @web.call(list, "append", [button]) |> ignore
    }
    if truthy(@web.opt(list, "childElementCount")) {
      @web.call(node, "append", [list]) |> ignore
    }
  }
  let thread : V = @host.invoke(query_node, [v("[data-pet-thread]")])
  @web.call(thread, "append", [node]) |> ignore
  @host.put(thread, "scrollTop", @web.opt(thread, "scrollHeight")) |> ignore
  @web.undef()
}

///|
fn render_pet_suggestions() -> V {
  let node : V = @host.invoke(query_node, [v("[data-pet-suggestions]")])
  @host.invoke(clear, [node]) |> ignore
  let questions : V = if truthy(v(same(@web.opt(state, "locale"), v("zh-CN")))) {
    @host.invoke(array, [
      @web.opt(@web.opt(state, "localization"), "suggested_questions"),
    ])
  } else {
    @host.invoke(array, [
      @web.opt(@web.opt(state, "book"), "suggested_questions"),
    ])
  }
  for question in @host.entries(@web.call(questions, "slice", [v(0), v(6)])) {
    let button : V = @host.invoke(element, [
      v("button"),
      obj([("text", question), ("attrs", obj([("type", v("button"))]))]),
    ])
    @web.call(button, "addEventListener", [
      v("click"),
      v(() => ask_pet(question)),
    ])
    |> ignore
    @web.call(node, "append", [button]) |> ignore
  }
  @web.undef()
}

///|
fn open_pet() -> V {
  let panel : V = @host.invoke(query_node, [v("[data-pet-panel]")])
  @host.put(panel, "hidden", v(false)) |> ignore
  @web.call(@host.invoke(query_node, [v("[data-open-pet]")]), "setAttribute", [
    v("aria-expanded"),
    v("true"),
  ])
  |> ignore
  @host.put(@host.invoke(query_node, [v("[data-scrim]")]), "hidden", v(false))
  |> ignore
  if truthy(
      v(
        !truthy(
          @web.opt(
            @host.invoke(query_node, [v("[data-pet-thread]")]),
            "childElementCount",
          ),
        ),
      ),
    ) {
    add_pet_message(
      v("assistant"),
      @web.call(
        t(
          v("pet_welcome"),
          v(
            "Ask me about " +
            string(
              @web.opt(@web.opt(@web.opt(state, "book"), "project"), "name"),
            ) +
            ". I answer only from this published coursebook and never run commands.",
          ),
        ),
        "replace",
        [
          v("{project}"),
          @web.opt(@web.opt(@web.opt(state, "book"), "project"), "name"),
        ],
      ),
      @web.undef(),
      @web.undef(),
    )
    |> ignore
  }
  @web.call(@host.invoke(query_node, [v("[data-pet-input]")]), "focus", [])
  |> ignore
  @web.undef()
}

///|
fn close_pet() -> V {
  @host.put(
    @host.invoke(query_node, [v("[data-pet-panel]")]),
    "hidden",
    v(true),
  )
  |> ignore
  @web.call(@host.invoke(query_node, [v("[data-open-pet]")]), "setAttribute", [
    v("aria-expanded"),
    v("false"),
  ])
  |> ignore
  if truthy(
      v(
        !truthy(
          @web.call(
            @web.opt(@web.opt(@web.global("document"), "body"), "classList"),
            "contains",
            [v("nav-open")],
          ),
        ),
      ),
    ) {
    @host.put(@host.invoke(query_node, [v("[data-scrim]")]), "hidden", v(true))
    |> ignore
  }
  @web.undef()
}

///|
fn ask_pet(question : V) -> V {
  v(
    @web.promise(() => {
      let value : V = @web.call(@host.invoke(text, [question]), "trim", [])
      if truthy(
          @host.fallback(v(!truthy(value)), () => @web.opt(state, "petPending")),
        ) {
        return @web.undef()
      }
      @host.put(state, "petPending", v(true)) |> ignore
      @host.put(
        @host.invoke(query_node, [v("[data-pet-input]")]),
        "value",
        v(""),
      )
      |> ignore
      @host.put(
        @host.invoke(query_node, [v("[data-pet-submit]")]),
        "disabled",
        v(true),
      )
      |> ignore
      add_pet_message(v("user"), value, @web.undef(), @web.undef()) |> ignore
      let pending : V = @host.invoke(element, [
        v("div"),
        obj([
          ("className", v("pet-message")),
          (
            "text",
            t(v("pet_reading"), v("Reading the published coursebook…")),
          ),
          (
            "attrs",
            obj([("data-role", v("assistant")), ("data-pending", v("true"))]),
          ),
        ]),
      ])
      @web.call(@host.invoke(query_node, [v("[data-pet-thread]")]), "append", [
        pending,
      ])
      |> ignore
      defer {
        @host.put(state, "petPending", v(false)) |> ignore
        @host.put(
          @host.invoke(query_node, [v("[data-pet-submit]")]),
          "disabled",
          v(false),
        )
        |> ignore
      }
      try {
        let response : V = await_value(
          @host.invoke(@web.global("fetch"), [
            v("./api/coursebook/ask"),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Accept", v("application/json")),
                ]),
              ),
              (
                "body",
                @web.call(@web.global("JSON"), "stringify", [
                  obj([
                    ("question", value),
                    (
                      "page_id",
                      @host.fallback(@web.opt(@web.opt(state, "page"), "id"), () => {
                        v("")
                      }),
                    ),
                    ("session_id", pet_session_id()),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        let payload : V = await_value(
          @web.call(@web.call(response, "json", []), "catch", [v(() => obj([]))]),
        )
        @web.call(pending, "remove", []) |> ignore
        if truthy(
            @host.fallback(v(!truthy(@web.opt(response, "ok"))), () => {
              v(!same(@web.opt(payload, "ok"), v(true)))
            }),
          ) {
          fail(
            string(
              @host.invoke(text, [
                @host.fallback(@web.opt(payload, "error"), () => {
                  v("The guide is unavailable.")
                }),
              ]),
            ),
          )
        }
        add_pet_message(
          v("assistant"),
          @web.opt(payload, "answer"),
          @host.invoke(array, [@web.opt(payload, "citations")]),
          @web.opt(payload, "confidence"),
        )
        |> ignore
        if truthy(@web.opt(payload, "next_step")) {
          add_pet_message(
            v("assistant"),
            @web.opt(payload, "next_step"),
            @web.undef(),
            @web.undef(),
          )
          |> ignore
        }
      } catch {
        _ => {
          @web.call(pending, "remove", []) |> ignore
          add_pet_message(
            v("assistant"),
            t(
              v("pet_offline"),
              v(
                "The guide is offline right now. The coursebook remains fully available through search and navigation.",
              ),
            ),
            @host.sequence([]),
            t(v("unavailable"), v("unavailable")),
          )
          |> ignore
        }
      }
      @web.undef()
    }),
  )
}

///|
fn show_toast(message : V) -> V {
  let toast : V = @host.invoke(query_node, [v("[data-toast]")])
  @host.put(toast, "textContent", message) |> ignore
  @host.put(toast, "hidden", v(false)) |> ignore
  @web.call(@web.global("window"), "clearTimeout", [
    @web.opt(v(show_toast), "timer"),
  ])
  |> ignore
  @host.put(
    v(show_toast),
    "timer",
    @web.call(@web.global("window"), "setTimeout", [
      v(() => {
        @host.put(toast, "hidden", v(true)) |> ignore
        @web.undef()
      }),
      v(1800),
    ]),
  )
  |> ignore
  @web.undef()
}

///|
fn wire_events() -> V {
  @web.call(
    @host.invoke(query_node, [v("[data-open-search]")]),
    "addEventListener",
    [v("click"), v(open_search)],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-locale-select]")]),
    "addEventListener",
    [
      v("change"),
      v((event : V) => {
        change_locale(@web.opt(@web.opt(event, "target"), "value"))
      }),
    ],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-search-input]")]),
    "addEventListener",
    [
      v("input"),
      v((event : V) => {
        render_search(@web.opt(@web.opt(event, "target"), "value"))
      }),
    ],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-open-pet]")]),
    "addEventListener",
    [v("click"), v(open_pet)],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-toggle-advanced]")]),
    "addEventListener",
    [v("click"), v(toggle_advanced)],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-close-pet]")]),
    "addEventListener",
    [v("click"), v(close_pet)],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-toggle-nav]")]),
    "addEventListener",
    [
      v("click"),
      v(() => {
        if truthy(
            @web.call(
              @web.opt(@web.opt(@web.global("document"), "body"), "classList"),
              "contains",
              [v("nav-open")],
            ),
          ) {
          close_mobile_nav()
        } else {
          open_mobile_nav()
        }
      }),
    ],
  )
  |> ignore
  @web.call(@host.invoke(query_node, [v("[data-scrim]")]), "addEventListener", [
    v("click"),
    v(() => {
      close_pet() |> ignore
      close_mobile_nav() |> ignore
      @web.undef()
    }),
  ])
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-pet-form]")]),
    "addEventListener",
    [
      v("submit"),
      v((event : V) => {
        @web.call(event, "preventDefault", []) |> ignore
        ask_pet(
          @web.opt(@host.invoke(query_node, [v("[data-pet-input]")]), "value"),
        )
        |> ignore
        @web.undef()
      }),
    ],
  )
  |> ignore
  @web.call(
    @host.invoke(query_node, [v("[data-pet-input]")]),
    "addEventListener",
    [
      v("keydown"),
      v((event : V) => {
        if truthy(
            @host.then_value(v(same(@web.opt(event, "key"), v("Enter"))), () => {
              v(!truthy(@web.opt(event, "shiftKey")))
            }),
          ) {
          @web.call(event, "preventDefault", []) |> ignore
          @web.call(
            @host.invoke(query_node, [v("[data-pet-form]")]),
            "requestSubmit",
            [],
          )
          |> ignore
        }
        @web.undef()
      }),
    ],
  )
  |> ignore
  @web.call(@web.global("window"), "addEventListener", [
    v("popstate"),
    v(() => render_page(requested_page_id(), @web.undef())),
  ])
  |> ignore
  @web.call(@web.global("window"), "addEventListener", [
    v("keydown"),
    v((event : V) => {
      if truthy(
          @host.then_value(
            @host.fallback(@web.opt(event, "metaKey"), () => {
              @web.opt(event, "ctrlKey")
            }),
            () => {
              v(
                same(
                  @web.call(@web.opt(event, "key"), "toLowerCase", []),
                  v("k"),
                ),
              )
            },
          ),
        ) {
        @web.call(event, "preventDefault", []) |> ignore
        open_search() |> ignore
      } else if truthy(
          @host.then_value(v(same(@web.opt(event, "key"), v("/"))), () => {
            v(
              !truthy(
                @web.call(
                  @host.sequence([v("INPUT"), v("TEXTAREA")]),
                  "includes",
                  [
                    @web.opt(
                      @web.opt(@web.global("document"), "activeElement"),
                      "tagName",
                    ),
                  ],
                ),
              ),
            )
          }),
        ) {
        @web.call(event, "preventDefault", []) |> ignore
        open_search() |> ignore
      } else if truthy(v(same(@web.opt(event, "key"), v("Escape")))) {
        close_pet() |> ignore
        close_mobile_nav() |> ignore
      }
      @web.undef()
    }),
  ])
  |> ignore
  @web.undef()
}

///|
fn start() -> V {
  v(
    @web.promise(() => {
      try {
        await_value(load_coursebook()) |> ignore
        @web.checked(render_chrome) |> ignore
        @web.checked(wire_events) |> ignore
        let page_id : V = requested_page_id()
        @web.call(@web.global("history"), "replaceState", [
          obj([("page", page_id)]),
          v(""),
          page_href(
            page_id,
            @web.call(
              @web.opt(@web.opt(@web.global("window"), "location"), "hash"),
              "replace",
              [@web.create("RegExp", [v("^#"), v("")]), v("")],
            ),
          ),
        ])
        |> ignore
        @web.checked(() => render_page(page_id, @web.undef())) |> ignore
      } catch {
        failure => {
          let error : V = @web.create("Error", [v(failure.to_string())])
          @host.put(
            @host.invoke(query_node, [v("[data-loading]")]),
            "hidden",
            v(true),
          )
          |> ignore
          @host.put(
            @host.invoke(query_node, [v("[data-error]")]),
            "hidden",
            v(false),
          )
          |> ignore
          @host.put(
            @host.invoke(query_node, [v("[data-error-message]")]),
            "textContent",
            if truthy(
                @web.call(
                  @web.get(@web.global("Error"), "prototype"),
                  "isPrototypeOf",
                  [error],
                ),
              ) {
              @web.opt(error, "message")
            } else {
              v("Unknown coursebook error.")
            },
          )
          |> ignore
        }
      }
      @web.undef()
    }),
  )
}

///|
fn main {
  start() |> ignore
}
