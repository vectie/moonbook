///|
/// A local record of a reading, never a source or a publication.
#derive(ToJson, FromJson)
priv struct QuestionSnapshot {
  schema : String
  question : String
  page : Int32
  captured_at : String
  answer : String
  decisions : Array[Json]
  excerpts : Array[Json]
  revisions : Map[String, String]
}

///|
fn question_path(root : String, id : String) -> String {
  root + "/.moonbook/questions/" + id + ".json"
}

///|
async fn remember_question(
  root : String,
  result : QueryResult,
  page : Int32,
  additional~ : (String, String)? = None,
) -> (String, QuestionSnapshot) {
  let parent = root + "/.moonbook"
  let dir = parent + "/questions"
  for path in [parent, dir] {
    @fs.mkdir(path, permission=0o700, allow_exist=true)
    guard @fs.realpath(path) == path else {
      fail("Questions must stay in this Book")
    }
  }
  write_if_missing(dir + "/.gitignore", "*\n")
  let revisions : Map[String, String] = Map([])
  let paths = result.citations.copy()
  if additional is Some((path, _)) && !paths.contains(path) {
    paths.push(path)
  }
  for item in result.decisions {
    if item is { "capture": String(_), "affected": Array(rows), .. } {
      for row in rows {
        if row is String(path) && !paths.contains(path) {
          paths.push(path)
        }
      }
    }
    for key in ["edition", "prior"] {
      let path = review_operator_text(item, key)
      if path != "" && !paths.contains(path) {
        paths.push(path)
      }
    }
  }
  for path in paths {
    revisions[path] = executable_sha256(query_page_text(root, path)) catch {
      _ => "unavailable"
    }
  }
  let snapshot : QuestionSnapshot = {
    schema: "moonbook.question.v1",
    question: result.question,
    page,
    captured_at: @async.now().to_string(),
    answer: result.answer +
    (if additional is Some((path, quote)) {
      "\n\nSelected for investigation · " + path + "\n" + quote
    } else {
      ""
    }),
    decisions: result.decisions,
    excerpts: result.excerpts.map(e => ToJson::to_json(e)),
    revisions,
  }
  let text = ToJson::to_json(snapshot).stringify(indent=2)
  let id = review_operator_digest(text)
  let file = question_path(root, id)
  if !@fs.exists(file) {
    replace_local_text(file, text)
  } else {
    ignore(read_question(root, id))
  }
  (id, snapshot)
}

///|
async fn read_question(root : String, id : String) -> QuestionSnapshot {
  guard executable_source_digest_is_valid("sha256:" + id) else {
    raise ReviewOperatorFailure::Rejected(400, "Select a saved question ID")
  }
  let file = question_path(root, id)
  guard @fs.exists(file) && @fs.realpath(file) == file else {
    raise ReviewOperatorFailure::Rejected(
      404, "Snapshot unavailable in this Book",
    )
  }
  let text = @fsx.read_file(file)
  guard review_operator_digest(text) == id else {
    raise ReviewOperatorFailure::Rejected(409, "Saved snapshot changed")
  }
  let snapshot : QuestionSnapshot = @json.from_json(@json.parse(text))
  guard snapshot.schema == "moonbook.question.v1" else {
    fail("Unsupported snapshot")
  }
  snapshot
}

///|
async fn changed_evidence(
  root : String,
  snapshot : QuestionSnapshot,
  paths : Array[String],
) -> Array[String] {
  let changed = []
  for page in paths {
    let current = executable_sha256(query_page_text(root, page)) catch {
      _ => ""
    }
    if current == "" || snapshot.revisions.get(page) != Some(current) {
      changed.push(page)
    }
  }
  changed
}

///|
async fn question_dispatch(root : String, body : Json) -> Json {
  let id = review_operator_text(body, "id")
  match review_operator_text(body, "operation") {
    "history" =>
      decision_history(
        root,
        parse_review_blocks(review_operator_page(root, "reviews/approved.md")),
        review_operator_text(body, "review_id"),
      )
    "list" => {
      let dir = root + "/.moonbook/questions"
      let items : Array[Json] = []
      if @fs.exists(dir) && @fs.realpath(dir) == dir {
        for file in @fsx.list_directory(dir) {
          let name = moonbook_wiki_path(file).basename().to_owned()
          if name.strip_suffix(".json") is Some(key) {
            let snapshot = read_question(root, key.to_owned()) catch {
              _ => continue
            }
            items.push({
              "id": key.to_owned(),
              "question": snapshot.question,
              "captured_at": snapshot.captured_at,
            })
          }
        }
        items.sort_by((a, b) => {
          review_operator_text(b, "captured_at").compare(
            review_operator_text(a, "captured_at"),
          )
        })
      }
      { "items": items }
    }
    "save" => {
      let question = review_operator_text(body, "question")
      let page = review_operator_text(body, "page")
      let index = if page == "" {
        0
      } else if decimal_in_range(page, 9L) {
        parse_decimal_int(page)
      } else {
        fail("Invalid page")
      }
      let window = query_wiki_page(root, question, index)
      let brief = review_operator_text(body, "brief")
      if (brief != "" && query_window_context_brief(window) != brief) ||
        (
          body is { "decisions": Array(rows), .. } &&
          rows != window.result.decisions
        ) {
        raise ReviewOperatorFailure::Rejected(
          409, "Search changed. Read the current results before saving.",
        )
      }
      let (key, snapshot) = remember_question(root, window.result, index)
      { "id": key, "snapshot": snapshot, "saved": true }
    }
    "recheck" => revisit_reading(root, id)
    "dismiss" | "investigate" | "follow" as action =>
      follow_candidate(root, body, action)
    "scenario" => decision_scenario(root, body, false)
    "outcome" => decision_scenario(root, body, true)
    "events" =>
      {
        "events": read_decision_events(
          root,
          selected_answer(root, body).review_id,
        ),
      }
    "propose" => propose_answer(root, id, read_question(root, id), body)
    _ =>
      raise ReviewOperatorFailure::Rejected(
        400, "Unsupported question operation",
      )
  }
}
