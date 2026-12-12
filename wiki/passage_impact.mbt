///|
async fn passage_metadata_preview(root : String, body : Json) -> Json {
  let path = passage_input(body, "source")
  let content = query_page_text(root, path)
  let page = knowledge_page_record(path, content)
  let header = moonbook_metadata_block(
    page.moonbook_type,
    page.title,
    page.summary,
    page.review_status,
    page.source_quality,
    page.tags,
    @async.now().to_string(),
  )
  {
    "page": path,
    "revision": page.revision,
    "suggested_header": header,
    "has_declared_header": @page_metadata.header_end(content) is Some(_),
    "raw_binding": query_retained_reference(path, content),
    "saved": false,
  }
}

///|
fn passage_locations(text : String, excerpt : String) -> Array[Int32] {
  let lines : Array[Int32] = []
  if excerpt.is_empty() {
    return lines
  }
  let mut start = 0
  let mut line = 1
  while start < text.length() {
    guard text[start:].find(excerpt) is Some(index) else { break }
    let at = start + index
    for c in text[start:at] {
      if c == '\n' {
        line += 1
      }
    }
    lines.push(line)
    if lines.length() == 16 {
      break
    }
    start = at + 1
    if text[at] == '\n' {
      line += 1
    }
  }
  lines
}

///|
async fn passage_impact(
  root : String,
  ledger : PassageLedger,
  body : Json,
) -> Json {
  let from = passage_input(body, "source")
  let to = passage_input(body, "edition")
  let original = query_page_text(root, from)
  let revised = if from == to { original } else { query_page_text(root, to) }
  let diff = @page_compare.compare_page_text(original, revised)
  let original_digest = executable_sha256(original)
  let revised_digest = executable_sha256(revised)
  let direct : Array[Json] = []
  let downstream : Array[PassageUse] = []
  let seen : Set[String] = Set([])
  let targets : Array[PassageAnchor] = []
  let index : Map[String, Array[PassageUse]] = Map([])
  // A downstream author may still cite an older version of this sentence.
  let versions : Map[String, Array[PassageAnchor]] = Map([])
  for event in ledger.events {
    let entry = event.entry
    let anchors = versions.get(entry.id).unwrap_or([])
    if !anchors.any(anchor => anchor.digest == entry.target.digest) {
      anchors.push(entry.target)
    }
    versions[entry.id] = anchors
  }
  for entry in ledger.dependencies() {
    let uses = index.get(entry.source.page).unwrap_or([])
    uses.push(entry)
    index[entry.source.page] = uses
  }
  for entry in index.get(from).unwrap_or([]) {
    let start = passage_search_start(to, revised, entry.source.excerpt)
    let offset = revised[:start].split("\n").count() - 1
    let positions = passage_locations(
      revised[start:].to_owned(),
      entry.source.excerpt,
    ).map(line => line + offset)
    let status = if positions.is_empty() {
      "changed"
    } else if positions.length() > 1 && entry.source.revision != revised_digest {
      "ambiguous"
    } else if entry.source.revision == revised_digest {
      "unchanged"
    } else if positions[0] != entry.source.line {
      "moved"
    } else {
      "check_context"
    }
    let target = query_page_text(root, entry.target.page) catch { _ => "" }
    direct.push({
      "entry": entry,
      "status": status,
      "candidate_lines": positions,
      "original_changed": entry.source.revision != original_digest,
      "target_changed": entry.target.revision != executable_sha256(target),
    })
    seen.insert(entry.id)
    targets.append(versions[entry.id])
  }
  let mut i = 0
  while i < targets.length() {
    let target = targets[i]
    i += 1
    for use_ in index.get(target.page).unwrap_or([]) {
      if !seen.contains(use_.id) &&
        (
          target.excerpt.contains(use_.source.excerpt) ||
          use_.source.excerpt.contains(target.excerpt)
        ) {
        seen.insert(use_.id)
        downstream.push(use_)
        targets.append(versions[use_.id])
      }
    }
  }
  {
    "suggestions": claim_source_index(
      review_operator_page(root, "synthesis/claims.md"),
    )
    .get(from)
    .unwrap_or([]),
    "before_revision": original_digest,
    "after_revision": revised_digest,
    "before": from,
    "after": to,
    "diff": diff,
    "direct": direct,
    "downstream": downstream,
    "coverage": "Explicit Book citations only. Ordinary links and unrecorded uses have no verified coverage.",
  }
}
