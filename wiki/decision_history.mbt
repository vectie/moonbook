///|
fn decision_title(title : String) -> String {
  let mut normalized = answer_line(title).to_lower()
  while normalized.has_suffix("?") ||
        normalized.has_suffix("!") ||
        normalized.has_suffix("？") ||
        normalized.has_suffix("！") ||
        normalized.has_suffix("。") ||
        normalized.has_suffix(".") {
    normalized = normalized[:normalized.length() - 1].trim().to_owned()
  }
  normalized
}

///|
fn approved_answer(block : ReviewBlock) -> Bool {
  block.kind == "Query review" &&
  review_status(block.block) == "approved" &&
  find_review_field(block.block, "- Capture: `") is Some(_)
}

///|
fn decision_family(block : ReviewBlock) -> String {
  match decision_record(block) {
    Some(record) => record.decision
    None => "decision-" + review_operator_digest(decision_title(block.title))
  }
}

///|
fn replaced_answers(history : Array[ReviewBlock]) -> Set[String] {
  let replaced : Set[String] = Set([])
  for item in history {
    if approved_answer(item) &&
      decision_record(item) is Some(record) &&
      record.relationship == "revise" &&
      valid_proposal_key(item) {
      replaced.insert(record.previous)
    }
  }
  replaced
}

///|
fn decision_lineage(
  history : Array[ReviewBlock],
  title : String,
  previous : String,
  relationship : String,
) -> String raise {
  let replaced = replaced_answers(history)
  if previous == "" {
    guard relationship == "new" &&
      !history.any(item => {
        approved_answer(item) &&
        decision_title(item.title) == decision_title(title) &&
        !replaced.contains(item.review_id)
      }) else {
      raise ReviewOperatorFailure::Rejected(
        409, "An answer already exists. Select its review and choose revise, coexist or unresolved.",
      )
    }
    return "decision-" + review_operator_digest(decision_title(title))
  }
  guard ["revise", "coexist", "unresolved"].contains(relationship) &&
    !replaced.contains(previous) else {
    raise ReviewOperatorFailure::Rejected(
      409, "Select a current answer and its relationship.",
    )
  }
  for item in history {
    if item.review_id == previous && approved_answer(item) {
      return decision_family(item)
    }
  }
  raise ReviewOperatorFailure::Rejected(
    409, "The selected answer is unavailable.",
  )
}

///|
fn decision_label(record : DecisionRecord) -> String {
  match record.relationship {
    "coexist" => "Applies alongside the prior answer"
    "revise" => "Revises the prior answer"
    "unresolved" => "Relationship unresolved · compare conditions before use"
    _ => "First reviewed version"
  }
}

///|
async fn decision_history(
  root : String,
  history : Array[ReviewBlock],
  review_id : String,
) -> Json {
  guard history.filter(b => approved_answer(b) && b.review_id == review_id)
    is [selected] else {
    raise ReviewOperatorFailure::Rejected(404, "Select a reviewed answer")
  }
  let family = decision_family(selected)
  let replaced = replaced_answers(history)
  let versions : Array[Json] = []
  for item in history {
    if !approved_answer(item) || decision_family(item) != family {
      continue
    }
    let record = decision_record(item)
    versions.push({
      "review_id": item.review_id,
      "question": item.title,
      "outcomes": observed_outcomes(read_decision_events(root, item.review_id)),
      "answer": reviewed_answer_text(item),
      "citations": review_citations(item.block),
      "superseded": replaced.contains(item.review_id),
      "previous": record.map(r => r.previous).unwrap_or(""),
      "relationship": record.map(r => r.relationship).unwrap_or("legacy"),
      "evidence": record
      .map(record_preview)
      .unwrap_or("Legacy review · no portable evidence record"),
      "resolution": find_review_field(item.block, "- Resolution: ")
      .unwrap_or("")
      .replace_all(old="`", new=""),
    })
  }
  { "decision": family, "versions": versions }
}

///|
/// Retire exactly the generated overview entry. Keep manual content, the
/// approved Markdown record and previous private captures intact.
fn remove_prior_answer(text : String, prior : String) -> String {
  let marker = "- Review ID: `" + prior + "`"
  let lines = text.split("\n").map(line => line.to_owned()).to_array()
  let mut start = -1
  for i, line in lines {
    if line.has_prefix("## ") || line.has_prefix("### ") {
      start = if line.has_prefix("### Reviewed answer | ") { i } else { -1 }
    }
    if start >= 0 && line == marker {
      return lines[:start].to_owned().join("\n") +
        "\n" +
        lines[i + 1:].to_owned().join("\n")
    }
  }
  text
}
