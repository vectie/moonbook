///|
priv struct WatchDecision {
  decision : String
  score : String
  count : String
  hint : String
  baseline : String
  issue : String
}

///|
fn watch_number(value : String, maximum : Int64) -> Bool {
  if value.is_empty() || value.length() > 10 {
    return false
  }
  let mut n = 0L
  for c in value {
    if c < '0' || c > '9' {
      return false
    }
    n = n * 10L + (c.to_int() - 48).to_int64()
  }
  n <= maximum
}

///|
/// The compatibility boundary for producers that still send Markdown summaries.
fn parse_watch_decision(summary : String) -> WatchDecision {
  let accounting = [
    "checked_sources_count", "new_sources_found", "accepted_facts_count", "rejected_facts_count",
    "wiki_pages_changed_count",
  ]
  let fields : Map[String, String] = Map([])
  let issues : Array[String] = []
  for raw in summary.split("\n") {
    let line = raw.trim().strip_prefix("- ").unwrap_or(raw.trim())
    guard line.find(":") is Some(i) else { continue }
    let key = line[:i]
      .trim()
      .to_owned()
      .to_lower()
      .replace_all(old="-", new="_")
    if ![
        "standing_goal_decision", "delta_score", "new_source_count", "next_check_hint",
        "baseline_digest", "book_changed",
      ].contains(key) &&
      !accounting.contains(key) {
      continue
    }
    if fields.contains(key) {
      issues.push("duplicate " + key)
    }
    let value = line[i + 1:].trim().to_owned().to_lower()
    fields[key] = if key == "standing_goal_decision" {
      value.replace_all(old="-", new="_")
    } else {
      value
    }
  }
  let decision = fields.get("standing_goal_decision").unwrap_or("")
  let score = fields.get("delta_score").unwrap_or("")
  let count = fields.get("new_source_count").unwrap_or("")
  let hint = fields.get("next_check_hint").unwrap_or("")
  let baseline = fields.get("baseline_digest").unwrap_or("unreported")
  if fields.contains("baseline_digest") &&
    !executable_source_digest_is_valid(baseline) {
    issues.push("invalid baseline_digest")
  }
  if !["update", "no_change", "needs_review", "failed"].contains(decision) {
    issues.push("missing or invalid decision")
  }
  if !watch_number(score, 100L) {
    issues.push("expected delta_score 0–100")
  }
  if !watch_number(count, 2147483647L) {
    issues.push("expected nonnegative new_source_count")
  }
  if !["normal", "slower", "faster", "review"].contains(hint) {
    issues.push("missing or invalid next_check_hint")
  }
  // The original four-field format omits the whole accounting group.
  if fields.contains("book_changed") ||
    accounting.any(key => fields.contains(key)) {
    for key in accounting {
      if !watch_number(fields.get(key).unwrap_or(""), 2147483647L) {
        issues.push("missing or invalid " + key)
      }
    }
    let changed = fields.get("book_changed").unwrap_or("")
    if !["yes", "no"].contains(changed) {
      issues.push("missing or invalid book_changed")
    }
    if (decision == "no_change" || decision == "failed") &&
      (
        changed == "yes" ||
        ["accepted_facts_count", "wiki_pages_changed_count"].any(key => {
          fields.get(key).unwrap_or("").iter().any(c => c != '0')
        })
      ) {
      issues.push("failed or no-change check reports durable changes")
    }
  }
  if issues.is_empty() {
    { decision, score, count, hint, baseline, issue: "", }
  } else {
    {
      decision: "invalid",
      baseline: "unverified",
      score: "unknown",
      count: "unknown",
      hint: "review",
      issue: issues.join(", "),
    }
  }
}

///|
fn require_watch_review(result : BookResult) -> BookResult {
  if !result_is_standing_watch(result) {
    return result
  }
  let decision = parse_watch_decision(result.summary).decision
  if ["invalid", "failed", "needs_review"].contains(decision) ||
    (
      decision == "no_change" &&
      result.memory_candidates.any(candidate => candidate.durable)
    ) {
    { ..result, requires_review: true, }
  } else {
    result
  }
}

///|
fn standing_watch_history_block(result : BookResult) -> String {
  let check = parse_watch_decision(result.summary)
  let builder = StringBuilder()
  builder.write_string("### \{result.result_id}\n\n")
  builder.write_string("- Decision: `\{check.decision}`\n")
  builder.write_string("- Reported baseline: `\{check.baseline}`\n")
  builder.write_string("- Delta score: `\{check.score}`\n")
  builder.write_string("- New source count: `\{check.count}`\n")
  builder.write_string("- Next check hint: `\{check.hint}`\n")
  if check.issue != "" {
    builder.write_string("- Check issue: \{check.issue}\n")
  }
  builder.write_string("- Requires review: `\{result.requires_review}`\n")
  builder.write_string("- Notify town: `\{result.notify_town}`\n")
  if !result.artifacts.is_empty() {
    builder.write_string("- Artifacts:\n")
    for artifact in result.artifacts {
      builder.write_string("  - `\{artifact}`\n")
    }
  }
  builder.write_string("- Summary: \{clamp_excerpt(result.summary)}\n\n")
  builder.to_string()
}

///|
test "legacy watch markers normalize only as a complete unambiguous check" {
  let markers = "standing-goal-decision: no-change\ndelta-score: 0\nnew-source-count: 0\nnext-check-hint: normal"
  assert_eq(parse_watch_decision(markers).decision, "no_change")
  let full = markers +
    "\nchecked_sources_count: 4\nnew_sources_found: 0\naccepted_facts_count: 0\nrejected_facts_count: 3\nwiki_pages_changed_count: 0\nbook_changed: no"
  assert_eq(parse_watch_decision(full).decision, "no_change")
  assert_eq(
    parse_watch_decision(full.replace(old="changed: no", new="changed: yes")).decision,
    "invalid",
  )
  assert_eq(
    parse_watch_decision(markers + "\nchecked_sources_count: 2").decision,
    "invalid",
  )
  let digest = executable_sha256("test baseline")
  assert_eq(
    parse_watch_decision(markers + "\nbaseline_digest: " + digest).baseline,
    digest,
  )
  assert_eq(
    parse_watch_decision(markers + "\nbaseline_digest: invalid").decision,
    "invalid",
  )
  assert_eq(
    parse_watch_decision(markers.replace(old="no-change", new="failed")).decision,
    "failed",
  )
  for
    text in [
      "",
      "standing_goal_decision: no_change",
      markers + "\ndelta_score: 0",
      markers.replace(old="score: 0", new="score: 101"),
      markers.replace(old="count: 0", new="count: -1"),
      markers.replace(old="normal", new="immediately"),
    ] {
    let check = parse_watch_decision(text)
    assert_eq(check.decision, "invalid")
    assert_true(check.issue != "")
  }
}
