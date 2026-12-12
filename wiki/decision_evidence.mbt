///|
/// A private capture is needed to approve. After approval only selected
/// evidence and public claim references are needed to check a decision.
#derive(ToJson, FromJson)
priv struct DecisionPassage {
  page : String
  revision : String
  quote : String
  context : String
}

///|
#derive(ToJson, FromJson)
priv struct DecisionRecord {
  schema : String
  decision : String
  previous : String
  relationship : String
  passages : Array[DecisionPassage]
  claims : Array[String]
}

///|
fn decision_record(block : ReviewBlock) -> DecisionRecord? {
  guard find_review_field(block.block, "- Decision record: `") is Some(raw) else {
    return None
  }
  let record : DecisionRecord = @json.from_json(@json.parse(raw)) catch {
    _ => return None
  }
  if record.schema == "moonbook.decision.v1" {
    Some(record)
  } else {
    None
  }
}

///|
/// Ignore only generated answer entries when choosing evidence from the
/// overview. Imported summaries duplicate the extract and must not win.
fn evidence_body(page : String, text : String) -> String {
  let body = text[passage_body_start(text):].to_owned()
  if page.has_prefix("wiki/sources/") &&
    body.find("\n## Extract\n\n```text\n") is Some(at) {
    let rest = body[at + "\n## Extract\n\n```text\n".length():]
    if rest.rev_find("\n```") is Some(end) {
      return rest[:end].to_owned()
    }
    return rest.to_owned()
  }
  if page != "wiki/synthesis/overview.md" {
    return body
  }
  let lines = []
  let mut generated = false
  for line in body.split("\n") {
    if line.has_prefix("## ") {
      generated = line == "## Approved Insights"
    }
    if !generated {
      lines.push(line.to_owned())
    }
  }
  lines.join("\n")
}

///|
fn evidence_context(body : String, quote : String) -> String? {
  guard !quote.trim().is_empty() &&
    body.find(quote) is Some(at) &&
    body.rev_find(quote) == Some(at) else {
    return None
  }
  let left = body[:at].rev_find("\n\n").map(i => i + 2).unwrap_or(0)
  let end = at + quote.length()
  let right = body[end:].find("\n\n").map(i => end + i).unwrap_or(body.length())
  Some(executable_sha256(body[left:right].trim().to_owned()))
}

///|
fn decision_quote(body : String, terms : Array[String]) -> String {
  let mut best = -1
  let mut selected = ""
  for raw in body.split("\n") {
    let line = raw.trim().to_owned()
    if line == "" ||
      line.has_prefix("#") ||
      line.has_prefix("```") ||
      line.has_prefix("- Source page:") ||
      line == "_None yet._" ||
      line.length() > 2048 {
      continue
    }
    let lower = line.to_lower()
    let score = terms.filter(t => lower.contains(t)).length()
    if score > best && evidence_context(body, line) is Some(_) {
      selected = line
      best = score
    }
  }
  selected
}

///|
async fn select_decision_passages(
  root : String,
  snapshot : QuestionSnapshot,
  citations : Array[String],
  body : Json,
) -> Array[DecisionPassage] {
  let passages = []
  for page in citations {
    let text = query_page_text(root, page)
    let content = evidence_body(page, text)
    let requested = if body is { "quotes": Object(fields), .. } &&
      fields.get(page) is Some(String(value)) {
      value
    } else {
      ""
    }
    let quote = if requested == "" {
      decision_quote(content, query_terms(snapshot.question))
    } else {
      requested
    }
    guard quote.length() <= 2048 &&
      evidence_context(content, quote) is Some(context) else {
      raise ReviewOperatorFailure::Rejected(
        400,
        "Choose a unique, exact passage of up to 2048 characters in " +
        page +
        ". For a generated answer cite the original source.",
      )
    }
    passages.push({ page, revision: snapshot.revisions[page], quote, context, })
  }
  passages
}

///|
fn decision_claims(rows : Array[Json]) -> Array[String] {
  let refs = []
  for row in rows {
    if review_operator_text(row, "capture") != "" {
      continue
    }
    refs.push(
      review_operator_text(row, "review_id") +
      " " +
      review_operator_text(row, "status") +
      " " +
      review_operator_digest(review_operator_text(row, "public_summary")),
    )
  }
  refs.sort()
  refs
}

///|
fn decision_json(record : DecisionRecord) -> String {
  ToJson::to_json(record).stringify().replace_all(old="`", new="\\u0060")
}

///|
fn record_preview(record : DecisionRecord) -> String {
  let parts = [
    "Decision · " + record.decision,
    "Relationship · " +
    record.relationship +
    (if record.previous == "" { "" } else { " · " + record.previous }),
  ]
  for pin in record.passages {
    parts.push(pin.page + "\n" + pin.quote + "\n" + pin.revision)
  }
  for claim in record.claims {
    parts.push("Claim · " + claim)
  }
  parts.join("\n\n")
}

///|
async fn decision_issue(
  root : String,
  review : ReviewBlock,
  record : DecisionRecord,
  history : Array[ReviewBlock],
) -> String {
  if !valid_proposal_key(review) {
    return "Review text changed"
  }
  for pin in record.passages {
    let current = query_page_text(root, pin.page) catch {
      _ => return "Source unavailable · " + pin.page
    }
    if executable_sha256(current) == pin.revision {
      continue
    }
    let content = evidence_body(pin.page, current)
    if !content.contains(pin.quote) {
      return "Changed passage · " + pin.page
    }
    if evidence_context(content, pin.quote) != Some(pin.context) {
      return "Changed or ambiguous context · " + pin.page
    }
  }
  let claims = claim_decisions(
    root,
    query_terms(review.title),
    review_citations(review.block),
    history,
  )
  if decision_claims(claims) != record.claims {
    return "Changed claim decision"
  }
  ""
}
