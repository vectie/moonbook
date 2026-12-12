///|
/// Lexical suggestions only. Match the subject separately from the check
/// so an assignment for another project cannot satisfy it by wording alone.
fn check_words(text : String) -> Array[String] {
  let words = []
  let cleaned = text
    .to_lower()
    .replace_all(old="-", new=" ")
    .replace_all(old=";", new=" ")
    .replace_all(old="/", new=" ")
  for token in query_terms(cleaned) {
    if [
        "the", "for", "and", "from", "when", "which", "what", "this", "that", "with",
        "are", "can", "does", "have", "how", "any", "will", "was", "our", "has",
        "look", "find", "verify", "check", "new", "into", "pilot", "project", "update",
        "about", "should", "would",
      ].contains(token) {
      continue
    }
    let word = match token {
      "assigned" | "assignments" | "assign" => "assignment"
      "mentors" | "coach" | "coaches" => "mentor"
      "sign" | "signature" | "signatures" => "signed"
      "extra" | "additional" => "additional"
      "teams" => "team"
      "shifts" => "shift"
      "cancelled" | "canceled" | "cancellation" => "cancel"
      _ => token
    }
    if !words.contains(word) {
      words.push(word)
    }
  }
  words
}

///|
fn match_kind(quote : String) -> String {
  let words = check_words(quote)
  if words.any(w => {
      [
        "cancel", "withdrawn", "revoked", "expired", "denied", "no", "not", "without",
      ].contains(w)
    }) {
    "Possible exception or reversal"
  } else if words.any(w => {
      ["draft", "proposed", "pending", "unsigned", "tentative", "planned"].contains(
        w,
      )
    }) {
    "Provisional wording"
  } else {
    "Possible match"
  }
}

///|
priv struct DecisionCheck {
  review_id : String
  prompt : String
  subject : Array[String]
  terms : Array[String]
  quotes : Set[String]
  dismissed : Set[String]
  investigating : Set[String]
}

///|
fn next_check(review : ReviewBlock, events : Array[Json]) -> DecisionCheck {
  let prompt = find_review_field(review.block, "- Next check: ").unwrap_or("")
  let subject = check_words(review.title)
  let terms = check_words(prompt).filter(word => !subject.contains(word))
  let dismissed : Set[String] = Set([])
  let investigating : Set[String] = Set([])
  for event in events {
    if event is { "action": String("dismiss"), "candidate": String(key), .. } {
      dismissed.insert(key)
    }
    if event
      is { "action": String("investigate"), "candidate": String(key), .. } {
      investigating.insert(key)
    }
  }
  let quotes : Set[String] = Set([])
  if decision_record(review) is Some(data) {
    for pin in data.passages {
      quotes.insert(answer_line(pin.quote).to_lower())
    }
  }
  {
    review_id: review.review_id,
    prompt,
    subject,
    terms,
    quotes,
    dismissed,
    investigating,
  }
}

///|
/// Read each source once even when several conditions apply.
async fn recheck_passages(
  root : String,
  targets : Array[DecisionCheck],
  seen : Map[String, String],
) -> Array[Json] {
  let matches : Array[Json] = []
  let checks = targets.filter(check => {
    !check.terms.is_empty() && !check.subject.is_empty()
  })
  if checks.is_empty() {
    return matches
  }
  for path in collect_markdown_pages(root + "/wiki/sources") {
    let page = relative_to_root(path, root)
    let text = query_page_text(root, page)
    let body = evidence_body(page, text)
    let title = detect_page_title(path, text)
    let headline = check_words(title)
    let revision = executable_sha256(text)
    let change = match seen.get(page) {
      Some(digest) if digest == revision => "seen"
      Some(_) => "changed"
      None => "uncaptured"
    }
    for raw in body.split("\n") {
      let quote = raw.trim().to_owned()
      if quote == "" || quote.has_prefix("#") || quote.length() > 2048 {
        continue
      }
      let words = check_words(quote)
      for check in checks {
        if check.quotes.contains(quote.to_lower()) ||
          !check.subject.any(w => words.contains(w) || headline.contains(w)) {
          continue
        }
        let hits = check.terms.filter(w => words.contains(w))
        if hits.is_empty() || (hits.length() < 2 && check.terms.length() > 1) {
          continue
        }
        let context = evidence_context(body, quote).unwrap_or(
          executable_sha256(body),
        )
        let key = review_operator_digest(
          ToJson::to_json([check.review_id, quote, context]).stringify(),
        )
        check.quotes.insert(quote.to_lower())
        if check.dismissed.contains(key) {
          continue
        }
        let state = if check.investigating.contains(key) {
          "investigating"
        } else {
          "open"
        }
        matches.push({
          "candidate": key,
          "review_id": check.review_id,
          "page": page,
          "revision": revision,
          "quote": quote,
          "check": check.prompt,
          "matched": hits,
          "kind": match_kind(quote),
          "state": state,
          "change": change,
        })
      }
    }
  }
  matches
}

///|
/// A partial subject match is an invitation to inspect, never a merge.
fn related_answers(
  question : String,
  history : Array[ReviewBlock],
  current : Array[Json],
) -> Array[Json] {
  let words = check_words(question)
  let replaced = replaced_answers(history)
  let suggestions : Array[Json] = []
  for review in history {
    if !approved_answer(review) ||
      replaced.contains(review.review_id) ||
      current.any(item => {
        review_operator_text(item, "review_id") == review.review_id
      }) {
      continue
    }
    let hits = check_words(review.title).filter(w => {
      w.length() >= 4 && words.contains(w)
    })
    if hits.is_empty() {
      continue
    }
    suggestions.push({
      "review_id": review.review_id,
      "question": review.title,
      "matched": hits,
      "summary": reviewed_answer_text(review),
    })
    if suggestions.length() >= 3 {
      break
    }
  }
  suggestions
}

///|
async fn revisit_reading(root : String, id : String) -> Json {
  let snapshot = read_question(root, id)
  let fresh = query_wiki_page(root, snapshot.question, snapshot.page).result
  let changed = changed_evidence(
    root,
    snapshot,
    snapshot.revisions.keys().to_array(),
  )
  let reviews = parse_review_blocks(
    review_operator_page(root, "reviews/approved.md"),
  )
  let checks : Array[DecisionCheck] = []
  let outcomes : Array[Json] = []
  let links : Map[String, Array[PassageUse]] = Map([])
  for row in fresh.decisions {
    guard row is { "capture": String(_), "review_id": String(key), .. } else {
      continue
    }
    for review in reviews {
      if review.review_id == key && approved_answer(review) {
        let events = read_decision_events(root, key)
        checks.push(next_check(review, events))
        outcomes.append(observed_outcomes(events))
        links[key] = related_passages(root, review)
      }
    }
  }
  let candidates = recheck_passages(root, checks, snapshot.revisions)
  let watch = watch_ledger(root)
  let last = if watch.receipts.is_empty() {
    Json::null()
  } else {
    ToJson::to_json(watch.receipts[watch.receipts.length() - 1].attempt)
  }
  {
    "id": id,
    "snapshot": snapshot,
    "now": fresh.answer,
    "current_decisions": fresh.decisions,
    "changed": changed,
    "decisions_changed": fresh.decisions != snapshot.decisions,
    "candidates": candidates,
    "related": related_answers(snapshot.question, reviews, fresh.decisions),
    "linked_uses": links,
    "attention_required": !changed.is_empty() ||
    !candidates.is_empty() ||
    fresh.decisions != snapshot.decisions,
    "outcomes": outcomes,
    "last_watch": last,
  }
}

///|
async fn follow_candidate(root : String, body : Json, action : String) -> Json {
  let review = selected_answer(root, body)
  let events = read_decision_events(root, review.review_id)
  let key = review_operator_text(body, "candidate")
  let results = recheck_passages(root, [next_check(review, events)], Map([]))
  guard results.filter(item => review_operator_text(item, "candidate") == key)
    is [item] else {
    raise ReviewOperatorFailure::Rejected(
      409, "This match changed or was dismissed. Recheck the reading.",
    )
  }
  if action == "follow" {
    let page = review_operator_text(item, "page")
    let result = query_wiki(root, review.title)
    let quote = review_operator_text(item, "quote")
    let (id, snapshot) = remember_question(
      root,
      result,
      0,
      additional=Some((page, quote)),
    )
    return { "id": id, "snapshot": snapshot, "selected": item, "saved": true }
  }
  let event : Json = {
    "action": action,
    "candidate": key,
    "review_id": review.review_id,
    "page": review_operator_text(item, "page"),
    "quote": review_operator_text(item, "quote"),
  }
  save_decision_event(root, review.review_id, event)
  { "recorded": action, "candidate": key }
}
