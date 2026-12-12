///|
fn claim_candidates(content : String) -> Array[(String, StructuredClaim)] {
  let candidates = []
  let seen : Set[String] = Set([])
  let mut fence = ""
  let body = content[@page_metadata.header_end(content).unwrap_or(0):]
  for raw in body.split("\n") {
    let line = raw.trim().to_owned()
    if fence != "" {
      if line.has_prefix(fence) {
        fence = ""
      }
      continue
    }
    if line.has_prefix("```") || line.has_prefix("~~~") {
      fence = line[:3].to_owned()
      continue
    }
    if line.is_empty() || line.has_prefix("#") || line.has_prefix("- ") {
      continue
    }
    guard parse_structured_claim(line) is Some(claim) else { continue }
    let key = claim.header()
    if seen.contains(key) {
      continue
    }
    seen.insert(key)
    candidates.push((line, claim))
    if candidates.length() >= 64 {
      break
    }
  }
  candidates
}

///|
/// These lexical candidates never authorize review. Preserve negation and units,
/// and decline ambiguous quotes, notices and oversized statements.
fn parse_structured_claim(statement : String) -> StructuredClaim? {
  let text = statement.trim().to_owned()
  let lower = text.to_lower()
  if text.length() > 512 ||
    lower.length() != text.length() ||
    [
      "machine ocr is retained", "ocr 注意", "ocr提示", ">", "\"", "“", "「",
      "`",
    ].any(p => lower.has_prefix(p)) ||
    text.contains(" -> ") ||
    text.contains(" :: ") ||
    text.contains(" [") ||
    text.contains("`") ||
    text.contains("“") ||
    text.contains("\"") {
    return None
  }
  let mut selected = ""
  let mut start = text.length()
  for
    verb in [
      " integrates with ", " uses ", " supports ", " keeps ", " improves ", " is ",
      " does not support ", " does not use ", "不支持", "未覆盖", "覆盖",
      "不使用", "使用", "支持", "包含", "不是", "是",
    ] {
    if lower.find(verb) is Some(i) && i > 0 && i < start {
      selected = verb
      start = i
    }
  }
  if selected == "" {
    return None
  }
  let subject = normalize_entity_name(text[:start].trim().to_owned())
  let tail = normalize_claim_fragment(
    text[start + selected.length():].trim().to_owned(),
  )
  if subject == "" || tail == "" {
    return None
  }
  let predicate = match selected {
    " is " | " integrates with " => tail
    _ => selected.trim_start().to_owned() + tail
  }
  let low = selected == " keeps " ||
    selected == " improves " ||
    !selected.has_prefix(" ") ||
    selected.contains("not")
  Some({ subject, predicate, confidence: if low { "low" } else { "medium" }, })
}

///|
fn StructuredClaim::header(self : StructuredClaim) -> String {
  "### \{self.subject} :: \{self.predicate}"
}

///|
fn claim_has_source(register : String, header : String, link : String) -> Bool {
  let mut selected = false
  for line in register.split("\n") {
    if line.has_prefix("### ") {
      selected = line == header
    }
    if selected &&
      line.has_prefix("  - [") &&
      line.has_suffix("](" + link + ")") {
      return true
    }
  }
  false
}

///|
fn live_claim(register : String, header : String) -> Bool {
  match find_claim_field(register, header, "- Status: `") {
    Some("active" | "approved") => true
    _ => false
  }
}

///|
/// Prefer leaving both assertions visible to retiring an unrelated property.
/// Only explicit inverse predicates with the same remaining qualifiers qualify.
fn opposite_header(claim : StructuredClaim) -> String? {
  for
    (left, right) in [
      ("open", "closed"),
      ("enabled", "disabled"),
      ("supports ", "does not support "),
      ("uses ", "does not use "),
      ("支持", "不支持"),
      ("使用", "不使用"),
      ("覆盖", "未覆盖"),
    ] {
    for (a, b) in [(left, right), (right, left)] {
      if claim.predicate == a ||
        (
          claim.predicate.has_prefix(a) &&
          (a.has_suffix(" ") || a.iter().any(c => c.to_int() > 127))
        ) {
        let inverse = {
          ..claim,
          predicate: b + claim.predicate[a.length():].to_owned(),
        }
        return Some(inverse.header())
      }
    }
  }
  None
}

///|
fn claim_needs_review(prior : String, claim : StructuredClaim) -> Bool {
  match find_claim_field(prior, claim.header(), "- Status: `") {
    Some("superseded" | "rejected") => return true
    Some(_) => return false
    None => ()
  }
  if opposite_header(claim) is Some(old) && live_claim(prior, old) {
    return true
  }
  if claim.confidence == "low" {
    return true
  }
  // Other changed descriptions may concern a different period or property.
  // Surface them for comparison without proposing any automatic replacement.
  claim.kind() == "statement" &&
  prior
  .split("\n")
  .any(line => line.has_prefix("### " + claim.subject + " :: "))
}
