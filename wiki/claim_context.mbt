///|
fn claim_reference(register : String, header : String) -> String {
  if header == "" {
    return ""
  }
  if find_claim_field(register, header, "- Decision source: `") is Some(page) {
    return page
  }
  let mut active = false
  for line in register.split("\n") {
    if line.has_prefix("### ") {
      active = line == header
    }
    if active &&
      line.has_prefix("  - [") &&
      line.has_suffix(")") &&
      line.find("](../sources/") is Some(i) {
      return "wiki/" + line[i + 5:line.length() - 1].to_owned()
    }
  }
  ""
}

///|
/// Preserve lexical ranking. Attach an independent view of review decisions,
/// including evidence outside the result window. Never copy private reasons.
async fn claim_context(
  root : String,
  question : String,
  terms : Array[String],
  hits : Array[String],
) -> Array[Json] {
  let pending = review_operator_page(root, "reviews/pending.md")
  let resolved = review_operator_page(root, "reviews/approved.md")
  let history = parse_review_blocks(resolved)
  let output = answer_context(root, question, history)
  let reviews = (parse_review_blocks(pending) + history).filter(r => {
      r.kind == "Claim review"
    },
  )
  if reviews.is_empty() {
    return output
  }
  let register = review_operator_page(root, "synthesis/claims.md")
  let uses = read_passages(root).dependencies() catch { _ => [] }
  // Index each confirmed use under the statements that cite its source.
  // This also connects an April instruction to an October challenge.
  let uses_by_header : Map[String, Array[String]] = Map([])
  let sources = claim_source_index(register)
  for use_ in uses {
    let quoted = parse_structured_claim(use_.source.excerpt)
    for heading in sources.get(use_.source.page).unwrap_or([]) {
      let header = "### " + heading
      if quoted is Some(candidate) && candidate.header() != header {
        continue
      }
      let linked = uses_by_header.get(header).unwrap_or([])
      if !linked.contains(use_.target.page) {
        linked.push(use_.target.page)
      }
      uses_by_header[header] = linked
    }
  }
  for review in reviews {
    let status = review_status(review.block)
    let edition = find_review_field(review.block, "- Edition: `").unwrap_or("")
    let prior = find_review_field(review.block, "- Replaces on approval: `").unwrap_or(
      "",
    )
    let old = find_review_field(review.block, "- Prior edition: `").unwrap_or(
      "",
    )
    if edition == "" {
      continue
    }
    for claim in claim_summaries_from_review_block(review.block) {
      let affected : Array[String] = []
      for header in [claim.header(), prior] {
        for page in uses_by_header.get(header).unwrap_or([]) {
          if !affected.contains(page) {
            affected.push(page)
          }
        }
      }
      let statement = claim.subject + " · " + claim.predicate
      if !terms.any(t => statement.to_lower().contains(t)) &&
        !hits.contains(edition) &&
        !hits.contains(old) &&
        !affected.any(page => hits.contains(page)) {
        continue
      }
      let current = if live_claim(register, claim.header()) {
        claim.header()
      } else if prior != "" && live_claim(register, prior) {
        prior
      } else {
        ""
      }
      let label = if current == "" {
        "No active claim established"
      } else {
        let verified = find_claim_field(register, current, "- Status: `") ==
          Some("approved")
        (if verified { "Reviewed" } else { "Recorded, unreviewed" }) +
        " · " +
        current[4:].to_owned().replace_all(old=" :: ", new=" · ")
      }
      let source = claim_reference(register, current)
      let summary = (if status == "pending" {
          "Check before relying on this instruction"
        } else {
          "Decision history"
        }) +
        "\n" +
        label +
        (if source == "" { "" } else { " (" + source + ")" }) +
        "\n" +
        (if status == "pending" { "Awaiting review" } else { status }) +
        " · " +
        statement +
        " (" +
        edition +
        ")" +
        (if old != "" && old != source {
          "\nPrevious edition · " + old
        } else {
          ""
        }) +
        (if affected.is_empty() {
          ""
        } else {
          "\nCheck linked pages · " + affected.join(", ")
        })
      output.push({
        "summary": summary,
        "status": status,
        "review_id": review.review_id,
        "edition": edition,
        "prior": old,
        "affected": affected,
      })
      if output.length() == 20 {
        return output
      }
    }
  }
  output
}

///|
fn claim_context_answer(decisions : Array[Json], answer : String) -> String {
  if decisions.is_empty() {
    return answer
  }
  let lines = decisions.map(d => {
    review_operator_text(d, "summary") +
    "\nReview · " +
    review_operator_text(d, "review_id")
  })
  "## Evidence and decisions\n\n" + lines.join("\n\n") + "\n\n" + answer
}
