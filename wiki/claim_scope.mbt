///|
/// Only compare one leading number with the same unit and remaining
/// qualifiers. A common page or a common number is insufficient.
fn quantity_suffix(value : String) -> String? {
  let mut digits = 0
  let mut dot = false
  for c in value {
    if c >= '0' && c <= '9' {
      digits += 1
    } else if c == '.' && digits > 0 && !dot {
      digits += 1
      dot = true
    } else {
      break
    }
  }
  if digits == 0 || digits == value.length() || value[digits - 1] == '.' {
    return None
  }
  let rest = value[digits:].trim().to_owned()
  if rest.is_empty() {
    return None
  }
  let first = rest[0]
  if !((first >= 'a' && first <= 'z') ||
    (first >= 'A' && first <= 'Z') ||
    first == '%' ||
    first > 127) {
    return None
  }
  Some(rest)
}

///|
fn comparable_quantity(register : String, claim : StructuredClaim) -> String? {
  guard quantity_suffix(claim.predicate) is Some(unit) else { return None }
  let prefix = "### " + claim.subject + " :: "
  let mut found = None
  for line in register.split("\n") {
    guard line.strip_prefix(prefix) is Some(predicate) &&
      predicate != claim.predicate &&
      quantity_suffix(predicate.to_owned()) == Some(unit) &&
      live_claim(register, line.to_owned()) else {
      continue
    }
    if found is Some(_) {
      return None
    }
    found = Some(line.to_owned())
  }
  found
}

///|
fn comparison_header(block : String) -> String {
  find_review_field(block, "- Replaces on approval: `").unwrap_or(
    find_review_field(block, "- Compare quantity: `").unwrap_or(""),
  )
}

///|
async fn resolve_quantity(
  root : String,
  block : ReviewBlock,
  disposition : String,
  condition : String,
) -> ReviewBlock {
  let prior = find_review_field(block.block, "- Compare quantity: `")
  if prior is None && disposition == "" && condition == "" {
    return block
  }
  guard prior is Some(old) &&
    block.kind == "Claim review" &&
    claim_summaries_from_review_block(block.block) is [claim] else {
    raise ReviewOperatorFailure::Rejected(
      400, "This decision has no comparable quantity",
    )
  }
  let mode = if disposition == "" { "unresolved" } else { disposition }
  let scope = answer_line(condition)
  guard ["unresolved", "coexist", "replace"].contains(mode) &&
    (mode == "unresolved" || scope != "") &&
    !scope.contains("`") &&
    scope.length() <= 1024 else {
    raise ReviewOperatorFailure::Rejected(
      400, "Choose unresolved, coexist or replace. State the public applicability for a resolved scope.",
    )
  }
  if mode != "unresolved" {
    let register = review_operator_page(root, "synthesis/claims.md")
    guard comparable_quantity(register, claim) == Some(old) else {
      raise ReviewOperatorFailure::Rejected(
        409, "The prior rule changed. Recheck the competing rules.",
      )
    }
  }
  let fields = "- Quantity decision: `" +
    mode +
    "`\n" +
    (if scope == "" { "" } else { "- Applicability: " + scope + "\n" })
  { ..block, block: block.block.trim().to_owned() + "\n" + fields, }
}

///|
fn quantity_context(block : ReviewBlock, status : String) -> String {
  guard find_review_field(block.block, "- Compare quantity: `") is Some(old) else {
    return ""
  }
  let mode = find_review_field(block.block, "- Quantity decision: `").unwrap_or(
    "unresolved",
  )
  let condition = find_review_field(block.block, "- Applicability: ").unwrap_or(
    "",
  )
  let label = if status == "rejected" {
    "Challenge rejected"
  } else {
    match mode {
      "replace" => "Replaces the prior rule"
      "coexist" => "Both rules apply under different conditions"
      _ =>
        "Applicability unresolved · Check the effective date and which cases qualify before acting."
    }
  }
  "\nPrior rule · " +
  old[4:].to_owned().replace_all(old=" :: ", new=" · ") +
  "\n" +
  label +
  (if condition == "" { "" } else { "\nReviewer guidance · " + condition })
}

///|
/// Shared editions may discuss multiple policies. Prefer the best matching
/// subject when the question names one, allowing ties for broad questions.
fn subject_score(subject : String, terms : Array[String]) -> Int32 {
  let words = query_terms(subject)
  terms
  .filter(t => {
    words.contains(t) ||
    (t.iter().any(c => c.to_int() > 127) && subject.contains(t))
  })
  .length()
}

///|
fn best_subject_score(register : String, terms : Array[String]) -> Int32 {
  let mut best = 0
  for line in register.split("\n") {
    guard line.strip_prefix("### ") is Some(title) &&
      title.find(" :: ") is Some(at) else {
      continue
    }
    let score = subject_score(title[:at].to_owned(), terms)
    if score > best {
      best = score
    }
  }
  best
}
