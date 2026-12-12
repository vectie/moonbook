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
  output +
  claim_decisions(root, terms, hits, parse_review_blocks(pending) + history)
}

///|
async fn claim_decisions(
  root : String,
  terms : Array[String],
  hits : Array[String],
  records : Array[ReviewBlock],
) -> Array[Json] {
  let output : Array[Json] = []
  let reviews = records.filter(r => r.kind == "Claim review")
  if reviews.is_empty() {
    return output
  }
  let register = review_operator_page(root, "synthesis/claims.md")
  let best = best_subject_score(register, terms)
  let uses = read_passages(root).dependencies() catch { _ => [] }
  // Index each confirmed use under the statements that cite its source.
  // This also connects an April instruction to an October challenge.
  let uses_by_header : Map[String, Array[PassageUse]] = Map([])
  let sources = claim_source_index(register)
  for use_ in uses {
    let quoted = parse_structured_claim(use_.source.excerpt)
    for heading in sources.get(use_.source.page).unwrap_or([]) {
      let header = "### " + heading
      if quoted.map(c => c.header()) != Some(header) {
        continue
      }
      let linked = uses_by_header.get(header).unwrap_or([])
      linked.push(use_)
      uses_by_header[header] = linked
    }
  }
  for review in reviews {
    let status = review_status(review.block)
    let edition = find_review_field(review.block, "- Edition: `").unwrap_or("")
    let prior = comparison_header(review.block)
    let old = find_review_field(review.block, "- Prior edition: `").unwrap_or(
      "",
    )
    if edition == "" {
      continue
    }
    for claim in claim_summaries_from_review_block(review.block) {
      let affected : Array[String] = []
      let instructions : Array[String] = []
      let comparisons : Array[Json] = []
      for header in [claim.header(), prior] {
        for use_ in uses_by_header.get(header).unwrap_or([]) {
          let page = use_.target.page
          if !affected.contains(page) {
            affected.push(page)
          }
          let line = page + " · “" + use_.target.excerpt + "”"
          if !instructions.contains(line) {
            instructions.push(line)
          }
          if use_.source.page != edition {
            comparisons.push({
              "source": use_.source.page,
              "edition": edition,
              "id": use_.id,
              "target": page,
            })
          }
        }
      }
      if best > subject_score(claim.subject, terms) {
        continue
      }
      let statement = claim.subject + " · " + claim.predicate
      let requested = terms.any(t => {
        edition.to_lower().contains(t) || old.to_lower().contains(t)
      })
      if !terms.any(t => statement.to_lower().contains(t)) &&
        !(requested && (hits.contains(edition) || hits.contains(old))) &&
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
      let public_summary = (if status == "pending" {
          "Check before relying on this instruction"
        } else {
          "Decision history"
        }) +
        "\n" +
        label +
        (if source == "" { "" } else { " (" + source + ")" }) +
        (if status == "approved" &&
          current == claim.header() &&
          source == edition {
          ""
        } else {
          "\n" +
          (if status == "pending" { "Awaiting review" } else { status }) +
          " · " +
          statement +
          " (" +
          edition +
          ")"
        }) +
        (if old != "" && old != source {
          "\nPrevious edition · " + old
        } else {
          ""
        }) +
        quantity_context(review, status)
      let summary = public_summary +
        (if affected.is_empty() {
          ""
        } else {
          "\nCheck cited instructions at capture · " + instructions.join("\n")
        })
      output.push({
        "summary": summary,
        "public_summary": public_summary,
        "status": status,
        "review_id": review.review_id,
        "edition": edition,
        "prior": old,
        "affected": affected,
        "comparisons": comparisons,
        "scope_open": find_review_field(review.block, "- Compare quantity: `")
        is Some(_) &&
        status != "rejected" &&
        find_review_field(review.block, "- Quantity decision: `").unwrap_or(
          "unresolved",
        ) ==
        "unresolved",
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
