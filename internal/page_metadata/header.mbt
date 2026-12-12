///|
/// Parse only the leading, closed MoonBook header. Page prose is opaque.
pub fn header_end(content : String) -> Int32? {
  let mut offset = 0
  for raw in content.split("\n") {
    let line = raw.strip_suffix("\r").unwrap_or(raw)
    if offset == 0 {
      if line != "---" {
        return None
      }
    } else if line == "---" {
      return Some((offset + raw.length() + 1).min(content.length()))
    }
    offset += raw.length() + 1
  }
  None
}

///|
/// A declared status is a document label. Governed acceptance requires a receipt.
pub fn declared_status(content : String) -> String {
  guard header_end(content) is Some(end) else { return "pending-review" }
  let mut status = None
  for row in content[:end].split("\n") {
    let line = row.trim().to_owned()
    guard line.find(":") is Some(i) && line[:i].trim() == "review_status" else {
      continue
    }
    if status is Some(_) || !row.has_prefix("review_status:") {
      return "pending-review"
    }
    status = Some(line[i + 1:].trim().to_owned())
  }
  match status {
    Some("accepted") => "accepted"
    Some("rejected") => "rejected"
    _ => "pending-review"
  }
}

///|
test "only an unambiguous declaration in a closed header counts" {
  for
    source in [
      "review_status: accepted", "---\nreview_status: accepted\n", "---\nreview_status: rejected\nreview_status: accepted\n---\n",
      "---\nreview_status: accepted later\n---\n", "---\nreview_status: pending-review\n---\nreview_status: accepted",
      "---\nsummary: |\n  review_status: accepted\n---\n",
    ] {
    assert_eq(declared_status(source), "pending-review")
  }
  assert_eq(
    declared_status("---\r\nreview_status: accepted\r\n---\r\n"),
    "accepted",
  )
  assert_eq(
    declared_status(
      "---\nreview_status: rejected\n---\nreview_status: accepted",
    ),
    "rejected",
  )
}
