///|
/// Private observations have no authority over a reviewed decision.
async fn selected_answer(root : String, body : Json) -> ReviewBlock {
  let id = review_operator_text(body, "review_id")
  let reviews = parse_review_blocks(
    review_operator_page(root, "reviews/approved.md"),
  )
  guard reviews.filter(r => r.review_id == id && approved_answer(r)) is [review] else {
    raise ReviewOperatorFailure::Rejected(404, "Select one reviewed answer")
  }
  review
}

///|
async fn read_decision_events(root : String, review : String) -> Array[Json] {
  let dir = root + "/.moonbook/decisions/" + review_operator_digest(review)
  let events : Array[Json] = []
  if !@fs.exists(dir) {
    return events
  }
  guard @fs.realpath(dir) == dir else { fail("Select local decision history") }
  for path in @fsx.list_directory(dir) {
    if !path.has_suffix(".json") {
      continue
    }
    guard @fs.realpath(path) == path else { fail("Invalid decision entry") }
    let item = @json.parse(@fsx.read_file(path))
    guard review_operator_text(item, "review_id") == review else {
      fail("Mismatched decision entry")
    }
    events.push(item)
  }
  events.sort_by((a, b) => {
    review_operator_text(b, "time").compare(review_operator_text(a, "time"))
  })
  events
}

///|
async fn save_decision_event(
  root : String,
  review : String,
  event : Json,
) -> Unit {
  let parent = root + "/.moonbook"
  let store = parent + "/decisions"
  let dir = store + "/" + review_operator_digest(review)
  for path in [parent, store, dir] {
    @fs.mkdir(path, permission=0o700, allow_exist=true)
    guard @fs.realpath(path) == path else {
      fail("Decision observations must stay local")
    }
  }
  write_if_missing(store + "/.gitignore", "*\n")
  let path = dir + "/" + review_operator_digest(event.stringify()) + ".json"
  if @fs.exists(path) {
    return
  }
  if event is Object(fields) {
    fields["time"] = Json::string(@async.now().to_string())
  }
  replace_local_text(path, event.stringify(indent=2))
}

///|
fn scenario_number(body : Json, key : String) -> Int32 raise {
  let text = review_operator_text(body, key)
  guard decimal_in_range(text, 1000000L) else {
    raise ReviewOperatorFailure::Rejected(
      400,
      "Use a whole number between 0 and 1000000 for " + key,
    )
  }
  parse_decimal_int(text)
}

///|
async fn decision_scenario(root : String, body : Json, save : Bool) -> Json {
  let review = selected_answer(root, body)
  let a = scenario_number(body, "base")
  let b = scenario_number(body, "alternative")
  let rate = scenario_number(body, "rate")
  let other = if review_operator_text(body, "alternative_rate") == "" {
    rate
  } else {
    scenario_number(body, "alternative_rate")
  }
  let before = a.to_int64() * rate.to_int64()
  let after = b.to_int64() * other.to_int64()
  let plan : Json = {
    "review_id": review.review_id,
    "assumption": proposal_field(body, "assumption"),
    "base": a,
    "rate": rate,
    "alternative": b,
    "alternative_rate": other,
    "before": before.to_string(),
    "after": after.to_string(),
    "difference": (after - before).to_string(),
    "evidence": review_citations(review.block),
  }
  if !save {
    return { "scenario": plan, "saved": false }
  }
  let actual = scenario_number(body, "observed")
  let count = scenario_number(body, "observed_count")
  let event : Json = {
    "action": "outcome",
    "review_id": review.review_id,
    "scenario": plan,
    "observed": actual,
    "observed_count": count,
    "observation": proposal_field(body, "observation"),
    "difference": (actual.to_int64() - after).to_string(),
  }
  let token = review_operator_digest(event.stringify())
  let expected = review_operator_text(body, "expected_digest")
  if expected == "" {
    return { "preview": event, "expected_digest": token }
  }
  guard expected == token else {
    raise ReviewOperatorFailure::Rejected(
      409, "Preview the changed observation again",
    )
  }
  save_decision_event(root, review.review_id, event)
  {
    "saved": true,
    "outcomes": observed_outcomes(read_decision_events(root, review.review_id)),
  }
}

///|
fn observed_outcomes(events : Array[Json]) -> Array[Json] {
  events.filter(event => review_operator_text(event, "action") == "outcome")
}

///|
async fn related_passages(
  root : String,
  review : ReviewBlock,
) -> Array[PassageUse] {
  guard decision_record(review) is Some(data) else { return [] }
  read_passages(root)
  .current()
  .filter(entry => {
    data.passages.any(pin => {
      pin.page == entry.source.page &&
      entry.source.excerpt != "" &&
      (
        pin.quote.contains(entry.source.excerpt) ||
        entry.source.excerpt.contains(pin.quote)
      )
    })
  })
}
