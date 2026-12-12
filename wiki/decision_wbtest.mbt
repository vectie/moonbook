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
) -> String {
  let saved = question_dispatch(root, { "operation": "save", "question": title })
  let id = review_operator_text(saved, "id")
  let body : Json = {
    "operation": "propose",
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
