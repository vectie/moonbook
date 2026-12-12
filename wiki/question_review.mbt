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
    "\n"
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
  let (review, block) = question_proposal(
    id,
    answer_line(snapshot.question),
    citations,
    proposal_field(body, "conclusion"),
    proposal_field(body, "scope"),
    proposal_field(body, "uncertainty"),
    proposal_field(body, "next_check"),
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
    return { "expected_digest": review, "preview": block, "id": id }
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
  let (key, _) = question_proposal(
    id,
    answer_line(snapshot.question),
    citations,
    find_review_field(block.block, "- Candidate insight: ").unwrap_or(""),
    find_review_field(block.block, "- Applies when: ").unwrap_or(""),
    find_review_field(block.block, "- Uncertainty: ").unwrap_or(""),
    find_review_field(block.block, "- Next check: ").unwrap_or(""),
  )
  guard block.review_id == key &&
    block.title == answer_line(snapshot.question) &&
    !citations.is_empty() &&
    changed_evidence(root, snapshot, citations).is_empty() else {
    raise ReviewOperatorFailure::Rejected(
      409, "Proposal or evidence changed. Recheck the saved question before approval.",
    )
  }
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
  for review in reviews {
    guard review.kind == "Query review" &&
      review_status(review.block) == "approved" &&
      review.title.to_lower() == answer_line(question).to_lower() &&
      find_review_field(review.block, "- Capture: `") is Some(id) else {
      continue
    }
    let citations = review_citations(review.block)
    let stale = try {
      validate_question_review(root, review)
      false
    } catch {
      _ => true
    }
    let label = if stale {
      "Recheck changed decisions or unavailable evidence"
    } else {
      "Reviewed answer"
    }
    let summary = label +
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
      "affected": citations,
      "edition": "",
      "prior": "",
    })
    if answers.length() >= 5 {
      break
    }
  }
  answers
}
