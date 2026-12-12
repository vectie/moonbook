///|
async fn pilot_book(root : String) -> String {
  ignore(init_workspace(root))
  let file = root + "/raw/May.md"
  @fsx.write_to_file(
    file,
    "# Harbor pilot\n\nEight teams tested Harbor. Two mentors covered four teams each.\nNo extra mentoring shifts were available.\n",
    create=0o644,
  )
  ignore(ingest_source(root, file))
  "wiki/sources/harbor-pilot.md"
}

///|
async fn decide_pilot(
  root : String,
  citations : Array[String],
  previous~ : String = "",
  relationship~ : String = "",
  answer~ : String = "Keep Harbor at eight.",
  scope~ : String = "Two mentors",
  title~ : String = "Harbor pilot",
  public_question~ : String = "",
) -> String {
  let saved = question_dispatch(root, { "operation": "save", "question": title })
  let id = review_operator_text(saved, "id")
  let body : Json = {
    "operation": "propose",
    "public_question": public_question,
    "id": id,
    "citations": citations,
    "conclusion": answer,
    "scope": scope,
    "uncertainty": "Actual attendance",
    "next_check": "Look for a signed third mentor assignment.",
    "previous": previous,
    "relationship": relationship,
  }
  let preview = question_dispatch(root, body)
  guard body is Object(fields) else { fail("payload") }
  fields["expected_digest"] = Json::string(
    review_operator_text(preview, "expected_digest"),
  )
  let result = question_dispatch(root, body)
  let review = review_operator_text(result, "review_id")
  ignore(approve_review(root, review, reason="Private note 681"))
  assert_true(question_dispatch(root, body) is { "replayed": True, .. })
  review
}

///|
async test "reviewed evidence survives private capture removal, with no circular overview change" {
  let root = @fs.realpath(@fs.tmpdir(prefix="portable-"))
  defer @fs.rmdir(root, recursive=true)
  let page = pilot_book(root)
  let id = decide_pilot(root, [page, "wiki/synthesis/overview.md"])
  @fs.rmdir(root + "/.moonbook/questions", recursive=true)
  let result = query_wiki(root, "Harbor pilot?")
  assert_true(result.decisions is [{ "status": String("approved"), .. }])
  assert_false(result.answer.contains("Private note"))
  let history = question_dispatch(root, {
    "operation": "history",
    "review_id": id,
  }).stringify()
  assert_true(history.contains("Eight teams tested Harbor"))
  assert_false(history.contains("Private note"))
  let path = root + "/" + page
  let content = @fsx.read_file(path)
  @fsx.write_to_file(
    path,
    content.replace_all(old="Eight teams", new="Ten teams"),
    create=0o644,
  )
  assert_true(
    query_wiki(root, "Harbor pilot").answer.contains("Changed passage"),
  )
  @fs.remove(path)
  assert_true(
    query_wiki(root, "Harbor pilot").answer.contains("Source unavailable"),
  )
}

///|
async test "versions keep earlier evidence without keeping obsolete guidance in memory" {
  let root = @fs.realpath(@fs.tmpdir(prefix="versions-"))
  defer @fs.rmdir(root, recursive=true)
  let page = pilot_book(root)
  let may = decide_pilot(root, [page])
  let june = decide_pilot(
    root,
    [page],
    previous=may,
    relationship="revise",
    answer="Try twelve.",
    scope="Three mentors",
  )
  let latest = query_wiki(root, "Harbor pilot?")
  assert_true(
    latest.decisions
    is [{ "status": String("approved"), "relationship": String("revise"), .. }],
  )
  let overview = review_operator_page(root, "synthesis/overview.md")
  assert_false(overview.contains("Keep Harbor at eight"))
  assert_true(overview.contains("Try twelve."))
  let memory = @fsx.read_file(root + "/keeper/MEMORY.md")
  assert_false(memory.contains(may))
  assert_eq(keeper_entries(memory).length(), 1)
  assert_true(
    memory.contains("Three mentors") && memory.contains("signed third"),
  )
  let h = question_dispatch(root, { "operation": "history", "review_id": june })
  assert_true(
    h
    is {
      "versions": Array(
        [{ "superseded": False, .. }, { "superseded": True, .. }],
      ),
      ..
    },
  )
  let limited = decide_pilot(
    root,
    [page],
    previous=june,
    relationship="coexist",
    scope="Weekends",
  )
  assert_eq(query_wiki(root, "Harbor pilot").decisions.length(), 2)
  assert_true(
    query_wiki(root, "Harbor pilot").answer.contains("Which conditions apply?"),
  )
  ignore(
    decide_pilot(
      root,
      [page],
      previous=limited,
      relationship="unresolved",
      scope="Shift unknown",
    ),
  )
  assert_true(
    query_wiki(root, "Harbor pilot").answer.contains("Relationship unresolved"),
  )
}

///|
async test "recheck finds a new passage outside ranking and scopes dismissals to its exact context" {
  let root = @fs.realpath(@fs.tmpdir(prefix="match-"))
  defer @fs.rmdir(root, recursive=true)
  let page = pilot_book(root)
  let review = decide_pilot(root, [page])
  let saved = question_dispatch(root, {
    "operation": "save",
    "question": "Harbor pilot",
  })
  let id = review_operator_text(saved, "id")
  let request : Json = { "operation": "recheck", "id": id }
  let source = "wiki/sources/june.md"
  let line = "Signed third mentor assignment for Harbor."
  for
    (name, content) in [
      ("june", line),
      ("duplicate", line),
      ("other", "Signed third mentor assignment for Hill."),
      ("draft", "Draft third mentor assignment for Harbor."),
      ("exception", "Third mentor assignment cancelled for Harbor."),
      ("coach", "Additional coach assigned to Harbor."),
    ] {
    @fsx.write_to_file(
      root + "/wiki/sources/" + name + ".md",
      "# Staffing\n\n" + content + "\n",
      create=0o644,
    )
  }
  for i in 0..<4 {
    @fsx.write_to_file(
      root + "/wiki/concepts/rank-" + i.to_string() + ".md",
      "# Harbor pilot\n\nHarbor pilot Harbor pilot Harbor pilot\n",
      create=0o644,
    )
  }
  assert_false(query_wiki(root, "Harbor pilot").citations.contains(source))
  let baseline = watch_baseline(root)
  let response = question_dispatch(root, request)
  guard response is { "candidates": Array(rows), .. } else {
    fail("candidates")
  }
  assert_eq(rows.length(), 4)
  assert_true(
    rows.any(r => review_operator_text(r, "kind") == "Provisional wording"),
  )
  assert_true(
    rows.any(r => {
      review_operator_text(r, "kind") == "Possible exception or reversal"
    }),
  )
  guard rows.filter(r => review_operator_text(r, "quote") == line) is [match_] else {
    fail("duplicate match")
  }
  let key = review_operator_text(match_, "candidate")
  let chosen = question_dispatch(root, {
    "operation": "follow",
    "review_id": review,
    "candidate": key,
  })
  let fresh = read_question(root, review_operator_text(chosen, "id"))
  assert_true(
    fresh.answer.contains(line) &&
    fresh.revisions.contains(review_operator_text(match_, "page")),
  )
  ignore(
    question_dispatch(root, {
      "operation": "investigate",
      "review_id": review,
      "candidate": key,
    }),
  )
  ignore(
    question_dispatch(root, {
      "operation": "dismiss",
      "review_id": review,
      "candidate": key,
    }),
  )
  assert_true(
    question_dispatch(root, request) is { "candidates": Array([_, _, _]), .. },
  )
  assert_true(list_pending_reviews(root).is_empty())
  assert_eq(watch_baseline(root), baseline)
  @fsx.write_to_file(
    root + "/" + source,
    "# Staffing\n\nSigned third mentor assignment for Harbor from June.\n",
    create=0o644,
  )
  assert_true(
    question_dispatch(root, request)
    is { "candidates": Array([_, _, _, _]), .. },
  )
}

///|
async test "scenario is read only and the actual outcome binds both assumptions and the original version" {
  let root = @fs.realpath(@fs.tmpdir(prefix="whatif-"))
  defer @fs.rmdir(root, recursive=true)
  let page = pilot_book(root)
  let review = decide_pilot(root, [page])
  let baseline = watch_baseline(root)
  let body : Json = {
    "operation": "scenario",
    "review_id": review,
    "assumption": "Teams per mentor",
    "base": "3",
    "alternative": "2",
    "rate": "4",
  }
  assert_true(
    question_dispatch(root, body)
    is {
      "saved": False,
      "scenario": {
        "before": String("12"),
        "after": String("8"),
        "difference": String("-4"),
        ..
      },
      ..
    },
  )
  assert_false(@fs.exists(root + "/.moonbook/decisions"))
  guard body is Object(fields) else { fail("body") }
  fields["operation"] = "outcome"
  fields["observed"] = "6"
  fields["observed_count"] = "2"
  fields["observation"] = "Week 1 · two staffed shifts"
  let preview = question_dispatch(root, body)
  fields["expected_digest"] = Json::string(
    review_operator_text(preview, "expected_digest"),
  )
  fields["observed"] = "8"
  let rejected = try {
    ignore(question_dispatch(root, body))
    false
  } catch {
    _ => true
  }
  assert_true(rejected)
  fields["observed"] = "6"
  ignore(question_dispatch(root, body))
  ignore(question_dispatch(root, body))
  assert_true(
    read_decision_events(root, review) is [{ "difference": String("-2"), .. }],
  )
  assert_eq(watch_baseline(root), baseline)
  assert_true(
    query_wiki(root, "Harbor pilot").answer.contains("Keep Harbor at eight"),
  )
}

///|
async test "a private query can use a different public title and related titles require selection" {
  let root = @fs.realpath(@fs.tmpdir(prefix="public-"))
  defer @fs.rmdir(root, recursive=true)
  let page = pilot_book(root)
  let key = decide_pilot(
    root,
    [page],
    title="Harbor pilot secret-cohort",
    public_question="Harbor staffing",
  )
  for
    path in [
      "wiki/reviews/approved.md", "wiki/synthesis/overview.md", "keeper/MEMORY.md",
    ] {
    assert_false(@fsx.read_file(root + "/" + path).contains("secret-cohort"))
  }
  let reading = question_dispatch(root, {
    "operation": "save",
    "question": "Can Harbor expand?",
  })
  let compared = question_dispatch(root, {
    "operation": "recheck",
    "id": review_operator_text(reading, "id"),
  })
  guard compared
    is { "current_decisions": Array([]), "related": Array([item]), .. } else {
    fail("no suggestion")
  }
  assert_eq(review_operator_text(item, "review_id"), key)
  assert_true(
    query_wiki(root, "Harbor staffing！").decisions
    is [{ "status": String("approved"), .. }],
  )
}

///|
async test "a private observation can be previewed separately for an existing passage use" {
  let root = @fs.realpath(@fs.tmpdir(prefix="linked-"))
  defer @fs.rmdir(root, recursive=true)
  let page = pilot_book(root)
  let review = decide_pilot(root, [page])
  let target = "wiki/concepts/instruction.md"
  @fsx.write_to_file(
    root + "/" + target,
    "# Instruction\n\nPlan for eight.\n",
    create=0o644,
  )
  ignore(
    passage_test_commit(root, {
      "operation": "cite",
      "source": page,
      "target": target,
      "excerpt": "Eight teams tested Harbor.",
      "sentence": "Plan for eight.",
      "scope": "trial",
      "kind": "assertion",
      "relation": "supports",
      "owner": "local",
    }),
  )
  let reading = question_dispatch(root, {
    "operation": "save",
    "question": "Harbor pilot",
  })
  let checked = question_dispatch(root, {
    "operation": "recheck",
    "id": review_operator_text(reading, "id"),
  })
  guard checked is { "linked_uses": Object(links), .. } &&
    links.get(review) is Some(Array([entry])) else {
    fail("missing link")
  }
  let preview = passage_test_request(root, {
    "operation": "outcome",
    "id": review_operator_text(entry, "id"),
    "reason": "Two mentors present.",
  })
  assert_true(preview is { "expected_digest": String(_), .. })
  assert_eq(read_passages(root).events.length(), 1)
}
