///|
fn answer_line(text : String) -> String {
  text
  .replace_all(old="\n", new=" ")
  .replace_all(old="\r", new=" ")
  .trim()
  .to_owned()
}

///|
fn proposal_field(body : Json, key : String) -> String raise {
  let value = answer_line(review_operator_text(body, key))
  guard value != "" && value.length() <= 1024 && !value.contains("`") else {
    raise ReviewOperatorFailure::Rejected(
      400,
      "Enter " + key + " as plain text (1–1024 characters, no backticks)",
    )
  }
  value
}

///|
fn question_proposal(
  id : String,
  title : String,
  citations : Array[String],
  conclusion : String,
  scope : String,
  uncertainty : String,
  check : String,
  proof~ : String = "",
) -> (String, String) {
  let fields = "- Capture: `" +
    id +
    "`\n" +
    "- Citations: " +
    citations.map(p => "`" + p + "`").join(", ") +
    "\n" +
    "- Candidate insight: " +
    conclusion +
    "\n" +
    "- Applies when: " +
    scope +
    "\n" +
    "- Uncertainty: " +
    uncertainty +
    "\n" +
    "- Next check: " +
    check +
    "\n" +
    (if proof == "" { "" } else { "- Decision record: `" + proof + "`\n" })
  let review = "query-review-" + review_operator_digest(title + "\n" + fields)
  (
    review,
    "### Query review | " +
    title +
    "\n\n- Review ID: `" +
    review +
    "`\n- Status: `pending`\n" +
    fields,
  )
}

///|
async fn propose_answer(
  root : String,
  id : String,
  snapshot : QuestionSnapshot,
  body : Json,
) -> Json {
  guard body is { "citations": Array(rows), .. } && !rows.is_empty() else {
    raise ReviewOperatorFailure::Rejected(
      400, "Select captured evidence for this answer",
    )
  }
  let citations = []
  for row in rows {
    guard row is String(page) &&
      snapshot.revisions.contains(page) &&
      !page.contains("`") &&
      !page.contains(", ") &&
      answer_line(page) == page else {
      raise ReviewOperatorFailure::Rejected(
        400, "Select a cited page from this snapshot",
      )
    }
    if !citations.contains(page) {
      citations.push(page)
    }
  }
  citations.sort()
  let history = parse_review_blocks(
    review_operator_page(root, "reviews/approved.md"),
  )
  let previous = review_operator_text(body, "previous")
  let relation = review_operator_text(body, "relationship")
  let relationship = if relation == "" && previous == "" {
    "new"
  } else {
    relation
  }
  let title = if review_operator_text(body, "public_question") == "" {
    answer_line(snapshot.question)
  } else {
    proposal_field(body, "public_question")
  }
  let decision = if previous == "" {
    "decision-" + review_operator_digest(decision_title(title))
  } else {
    history
    .filter(b => b.review_id == previous)
    .get(0)
    .map(decision_family)
    .unwrap_or("")
  }
  let passages = select_decision_passages(root, snapshot, citations, body)
  let selected_claims = claim_decisions(
    root,
    query_terms(title),
    citations,
    parse_review_blocks(review_operator_page(root, "reviews/pending.md")) +
    history,
  )
  let record : DecisionRecord = {
    schema: "moonbook.decision.v1",
    decision,
    previous,
    relationship,
    passages,
    claims: decision_claims(selected_claims),
  }
  let (review, block) = question_proposal(
    id,
    title,
    citations,
    proposal_field(body, "conclusion"),
    proposal_field(body, "scope"),
    proposal_field(body, "uncertainty"),
    proposal_field(body, "next_check"),
    proof=decision_json(record),
  )
  let pending = review_operator_page(root, "reviews/pending.md")
  for page in [pending, review_operator_page(root, "reviews/approved.md")] {
    if parse_review_blocks(page).any(b => b.review_id == review) {
      return { "review_id": review, "replayed": true }
    }
  }
  validate_question_review(root, build_review_block(block))
  let expected = review_operator_text(body, "expected_digest")
  if expected == "" {
    return {
      "expected_digest": review,
      "preview": block[:block
      .find("\n- Decision record:")
      .unwrap_or(block.length())].to_owned() +
      "\n\n" +
      record_preview(record),
      "id": id,
    }
  }
  guard expected == review && pending.contains("## Items") else {
    raise ReviewOperatorFailure::Rejected(
      409, "Preview this proposal again before submitting",
    )
  }
  replace_local_text(
    root + "/wiki/reviews/pending.md",
    append_section_block(pending, "## Items", block),
  )
  { "review_id": review, "queued": true }
}

///|
async fn validate_question_review(root : String, block : ReviewBlock) -> Unit {
  guard find_review_field(block.block, "- Capture: `") is Some(id) else {
    return
  }
  let snapshot = read_question(root, id)
  let citations = review_citations(block.block)
  let hits = snapshot.excerpts.map(item => {
    review_operator_text(item, "citation")
  })
  let current = claim_decisions(
    root,
    query_terms(snapshot.question),
    hits,
    parse_review_blocks(review_operator_page(root, "reviews/pending.md")) +
    parse_review_blocks(review_operator_page(root, "reviews/approved.md")),
  )
  let original = snapshot.decisions.filter(row => {
    review_operator_text(row, "capture") == ""
  })
  if current != original {
    raise ReviewOperatorFailure::Rejected(
      409, "The decision context changed. Save a fresh reading before proposing or approving this answer.",
    )
  }
  if decision_record(block) is Some(record) {
    let history = parse_review_blocks(
      review_operator_page(root, "reviews/approved.md"),
    )
    guard decision_lineage(
        history,
        block.title,
        record.previous,
        record.relationship,
      ) ==
      record.decision &&
      record.passages.map(pin => pin.page) == citations &&
      record.passages.all(pin => {
        snapshot.revisions.get(pin.page) == Some(pin.revision)
      }) &&
      decision_issue(
        root,
        block,
        record,
        parse_review_blocks(review_operator_page(root, "reviews/pending.md")) +
        history,
      ) ==
      "" else {
      raise ReviewOperatorFailure::Rejected(
        409, "Recheck the selected evidence and current answer.",
      )
    }
  }
  guard valid_proposal_key(block) &&
    (
      decision_record(block) is Some(_) ||
      block.title == answer_line(snapshot.question)
    ) &&
    !citations.is_empty() &&
    changed_evidence(root, snapshot, citations).is_empty() else {
    raise ReviewOperatorFailure::Rejected(
      409, "Proposal or evidence changed. Recheck the saved question before approval.",
    )
  }
}

///|
fn valid_proposal_key(block : ReviewBlock) -> Bool {
  guard find_review_field(block.block, "- Capture: `") is Some(id) else {
    return false
  }
  let (key, _) = question_proposal(
    id,
    block.title,
    review_citations(block.block),
    find_review_field(block.block, "- Candidate insight: ").unwrap_or(""),
    find_review_field(block.block, "- Applies when: ").unwrap_or(""),
    find_review_field(block.block, "- Uncertainty: ").unwrap_or(""),
    find_review_field(block.block, "- Next check: ").unwrap_or(""),
    proof=find_review_field(block.block, "- Decision record: `").unwrap_or(""),
  )
  block.review_id == key
}

///|
fn reviewed_answer_text(block : ReviewBlock) -> String {
  let lines = []
  for
    prefix in [
      "- Candidate insight: ", "- Applies when: ", "- Uncertainty: ", "- Next check: ",
    ] {
    if find_review_field(block.block, prefix) is Some(value) {
      lines.push(
        if prefix == "- Candidate insight: " {
          value
        } else {
          prefix + value
        },
      )
    }
  }
  lines.join("\n")
}

///|
async fn answer_context(
  root : String,
  question : String,
  reviews : Array[ReviewBlock],
) -> Array[Json] {
  let answers : Array[Json] = []
  let replaced = replaced_answers(reviews)
  let records = parse_review_blocks(
      review_operator_page(root, "reviews/pending.md"),
    ) +
    reviews
  let families : Set[String] = Set([])
  for review in reviews {
    if approved_answer(review) &&
      decision_title(review.title) == decision_title(question) {
      families.insert(decision_family(review))
    }
  }
  for review in reviews {
    guard !replaced.contains(review.review_id) &&
      review.kind == "Query review" &&
      review_status(review.block) == "approved" &&
      families.contains(decision_family(review)) &&
      find_review_field(review.block, "- Capture: `") is Some(id) else {
      continue
    }
    let citations = review_citations(review.block)
    let record = decision_record(review)
    let issue = match record {
      Some(data) => decision_issue(root, review, data, records)
      None =>
        try {
          ignore(read_question(root, id))
          try {
            validate_question_review(root, review)
            ""
          } catch {
            _ => "Legacy evidence changed"
          }
        } catch {
          _ => "Legacy private capture unavailable"
        }
    }
    let stale = issue != ""
    let label = if stale {
      "Recheck changed evidence · " + issue
    } else {
      "Reviewed answer"
    }
    let summary = label +
      (if record is Some(data) { " · " + decision_label(data) } else { "" }) +
      "\n" +
      reviewed_answer_text(review) +
      "\nEvidence · " +
      citations.join(", ")
    answers.push({
      "summary": summary,
      "status": if stale {
        "recheck"
      } else {
        "approved"
      },
      "review_id": review.review_id,
      "capture": id,
      "decision": decision_family(review),
      "public_question": review.title,
      "previous": record.map(r => r.previous).unwrap_or(""),
      "relationship": record.map(r => r.relationship).unwrap_or("legacy"),
      "scope": find_review_field(review.block, "- Applies when: ").unwrap_or(""),
      "next_check": find_review_field(review.block, "- Next check: ").unwrap_or(
        "",
      ),
      "issue": issue,
      "affected": citations,
      "edition": "",
      "prior": "",
    })
    if answers.length() >= 5 {
      break
    }
  }
  if answers.length() > 1 {
    for answer in answers {
      if answer is Object(fields) {
        fields["summary"] = Json::string(
          "Which conditions apply? Confirm the scope before using this answer.\n" +
          review_operator_text(answer, "summary"),
        )
      }
    }
  }
  answers
}
