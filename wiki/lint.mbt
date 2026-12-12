///|
#derive(Debug, ToJson)
pub struct LintFinding {
  kind : String
  path : String?
  message : String
}

///|
#derive(Debug, ToJson)
pub struct LintResult {
  findings : Array[LintFinding]
  report : String
}

///|
pub async fn lint_wiki(root : String) -> LintResult {
  let workspace = lint_paths(root)
  let page_paths = collect_lint_pages(workspace.wiki_dir)
  let relative_pages = page_paths.map(path => {
    relative_to_root(path, workspace.root)
  })
  let summary_text = @fsx.read_file(workspace.summary_path)
  let index_path = moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("index.md"))
    .to_string()
  let index_text = @fsx.read_file(index_path)
  let findings : Array[LintFinding] = []
  let contents = page_content_map(page_paths, workspace.root)

  let inbound = inbound_link_counts(page_paths, workspace.root)
  let summary_links = extract_markdown_links(summary_text).map(link => {
    normalize_page_link("wiki", link)
  })
  let tracked_pages = builtin_tracked_pages()

  for relative_page in relative_pages {
    let absolute = moonbook_wiki_path(workspace.root)
      .join(moonbook_wiki_path(relative_page))
      .to_string()
    if tracked_pages.contains(relative_page) {
      continue
    }
    let inbound_count = inbound.get(relative_page).unwrap_or(0)
    let in_summary = summary_links.contains(relative_page)
    if !in_summary && inbound_count == 0 {
      findings.push({
        kind: "orphan-page",
        path: Some(relative_page),
        message: "page has no inbound links and is not listed in SUMMARY.md",
      })
    }
    let index_reference = relative_page
      .strip_prefix("wiki/")
      .unwrap_or(relative_page)
      .to_owned()
    if !index_text.contains(relative_page) &&
      !index_text.contains(index_reference) &&
      !index_text.contains("./" + index_reference) {
      findings.push({
        kind: "missing-index-entry",
        path: Some(relative_page),
        message: "page is not referenced from wiki/index.md",
      })
    }
    if relative_page.has_prefix("wiki/sources/") {
      let content = @fsx.read_file(absolute)
      if !content.contains("- Raw source: [") {
        findings.push({
          kind: "missing-raw-link",
          path: Some(relative_page),
          message: "source page does not include a Raw source link",
        })
      }
    }
    let content = @fsx.read_file(absolute)
    if metadata_required_knowledge_page(relative_page) &&
      !has_moonbook_metadata_block(content) {
      findings.push({
        kind: "missing-moonbook-metadata",
        path: Some(relative_page),
        message: "durable page should declare a MoonBook metadata block with moonbook_type, title, summary, review_status, and updated_at",
      })
    }
  }

  for placeholder in index_placeholders(index_text) {
    findings.push({
      kind: "placeholder-section",
      path: Some("wiki/index.md"),
      message: placeholder,
    })
  }
  for finding in stale_wording_findings(contents) {
    findings.push(finding)
  }
  for finding in contradiction_findings(contents) {
    findings.push(finding)
  }
  for finding in missing_concept_page_findings(contents) {
    findings.push(finding)
  }
  for finding in weak_synthesis_findings(contents) {
    findings.push(finding)
  }
  for finding in review_queue_findings(contents) {
    findings.push(finding)
  }
  for finding in keeper_memory_findings(root) {
    findings.push(finding)
  }
  for finding in evidence_findings(root, contents) {
    findings.push(finding)
  }

  let report = lint_report(findings)
  append_lint_log(
    moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("log.md"))
    .to_string(),
    findings.length(),
  )
  { findings, report, }
}

///|
priv struct LintPaths {
  root : String
  wiki_dir : String
  summary_path : String
}

///|
fn lint_paths(root : String) -> LintPaths {
  let normalized_root = @pathx.normalize(root)
  let wiki_dir = moonbook_wiki_path(normalized_root)
    .join(moonbook_wiki_path("wiki"))
    .to_string()
  let summary_path = moonbook_wiki_path(wiki_dir)
    .join(moonbook_wiki_path("SUMMARY.md"))
    .to_string()
  { root: normalized_root, wiki_dir, summary_path, }
}

///|
async fn collect_lint_pages(root : String) -> Array[String] {
  let pages : Array[String] = []
  scan_lint_pages(root, pages)
  pages.sort()
  pages
}

///|
async fn scan_lint_pages(path : String, pages : Array[String]) -> Unit {
  if !@fsx.exists(path) {
    return
  }
  match @fs.kind(path, follow_symlink=false) {
    Directory =>
      for child in @fsx.list_directory(path) {
        scan_lint_pages(child, pages)
      }
    Regular =>
      if @pathx.ext(path).to_owned() == ".md" &&
        moonbook_wiki_path(path).basename().to_owned() != "SUMMARY.md" {
        pages.push(path)
      }
    _ => ()
  }
}

///|
async fn inbound_link_counts(
  page_paths : Array[String],
  root : String,
) -> Map[String, Int32] {
  let counts : Map[String, Int32] = Map([])
  for path in page_paths {
    let current_relative = relative_to_root(path, root)
    let current_dir = moonbook_wiki_path(current_relative).dirname().to_string()
    let content = @fsx.read_file(path)
    for link in extract_markdown_links(content) {
      if !link.has_suffix(".md") {
        continue
      }
      let normalized = normalize_page_link(current_dir, link)
      counts[normalized] = counts.get(normalized).unwrap_or(0) + 1
    }
  }
  counts
}

///|
async fn page_content_map(
  page_paths : Array[String],
  root : String,
) -> Map[String, String] {
  let contents : Map[String, String] = Map([])
  for path in page_paths {
    contents[relative_to_root(path, root)] = maintained_analysis_content(
      @fsx.read_file(path),
    )
  }
  contents
}

///|
fn maintained_analysis_content(content : String) -> String {
  let builder = StringBuilder()
  let mut in_fence = false
  let mut ignored_section = false
  for raw in strip_moonbook_metadata_block(content).split("\n") {
    let line = raw.to_owned()
    let trimmed = line.trim().to_owned()
    if trimmed.has_prefix("```") {
      in_fence = !in_fence
      continue
    }
    if in_fence {
      continue
    }
    if trimmed.has_prefix("## ") {
      ignored_section = trimmed == "## Extract" ||
        trimmed == "## Raw extract-derived summary (unreviewed)"
    }
    if !ignored_section {
      builder.write_string(line)
      builder.write_char('\n')
    }
  }
  builder.to_string()
}

///|
fn extract_markdown_links(markdown : String) -> Array[String] {
  let links : Array[String] = []
  let mut i = 0
  while i < markdown.length() {
    if markdown[i] == '[' {
      match markdown[i + 1:].find("](") {
        Some(mid) => {
          let close_index = i + 1 + mid
          match markdown[close_index + 2:].find(")") {
            Some(end) => {
              links.push(
                markdown[close_index + 2:close_index + 2 + end].to_owned(),
              )
              i = close_index + end + 3
            }
            None => i += 1
          }
        }
        None => i += 1
      }
    } else {
      i += 1
    }
  }
  links
}

///|
fn normalize_page_link(current_dir : String, link : String) -> String {
  let plain = strip_link_anchor(link)
  if plain.has_prefix("./") || plain.has_prefix("../") {
    @pathx.normalize(@pathx.join(current_dir, plain))
  } else {
    @pathx.normalize(plain)
  }
}

///|
fn has_moonbook_metadata_block(content : String) -> Bool {
  let trimmed = content.trim().to_owned()
  trimmed.has_prefix("---") &&
  trimmed.contains("moonbook_type:") &&
  trimmed.contains("review_status:")
}

///|
fn metadata_required_knowledge_page(relative_page : String) -> Bool {
  relative_page.has_prefix("wiki/sources/") ||
  relative_page.has_prefix("wiki/entities/") ||
  relative_page.has_prefix("wiki/concepts/") ||
  relative_page.has_prefix("wiki/queries/") ||
  relative_page.has_prefix("wiki/methods/")
}

///|
fn strip_link_anchor(link : String) -> String {
  match link.find("#") {
    Some(index) => link[:index].to_owned()
    None => link
  }
}

///|
fn builtin_tracked_pages() -> Array[String] {
  ["wiki/Home.md", "wiki/index.md", "wiki/log.md"]
}

///|
async fn keeper_memory_findings(root : String) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  let snapshot = keeper_snapshot(root)
  if snapshot.working_memory.length() >= 8 {
    findings.push({
      kind: "keeper-working-crowded",
      path: Some("keeper/WORKING.md"),
      message: "working memory is crowded and should be pruned or promoted",
    })
  }
  if snapshot.active_memory.length() >= 10 {
    findings.push({
      kind: "keeper-memory-crowded",
      path: Some("keeper/MEMORY.md"),
      message: "active Keeper memory is approaching its bounded cap",
    })
  }
  findings
}

///|
async fn evidence_findings(
  root : String,
  contents : Map[String, String],
) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  let evidence_count = count_evidence_entries(root)
  let observations = contents
    .get("wiki/synthesis/observations.md")
    .unwrap_or("")
  if observations.contains("### ") && evidence_count == 0 {
    findings.push({
      kind: "missing-evidence",
      path: Some("wiki/synthesis/evidence.md"),
      message: "observations exist but no structured evidence records were captured",
    })
  }
  findings
}

///|
fn index_placeholders(index_text : String) -> Array[String] {
  let findings : Array[String] = []
  if index_text.contains("## Entities\n\n_None yet._") {
    findings.push("Entities section is still empty")
  }
  if index_text.contains("## Concepts\n\n_None yet._") {
    findings.push("Concepts section is still empty")
  }
  if index_text.contains("## Sources\n\n_None yet._") {
    findings.push("Sources section is still empty")
  }
  if index_text.contains("## Queries\n\n_None yet._") {
    findings.push("Queries section is still empty")
  }
  findings
}

///|
fn stale_wording_findings(contents : Map[String, String]) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  for path in contents.keys() {
    let content = contents[path]
    for raw in content.split("\n") {
      let line = raw.trim().to_owned()
      if line.is_empty() || line.has_prefix("#") || line.has_prefix("- ") {
        continue
      }
      let lower = line.to_lower()
      if contains_stale_word(lower) && !contains_explicit_year(line) {
        findings.push({
          kind: "stale-wording",
          path: Some(path),
          message: "time-sensitive wording without an explicit year/date: \{clamp_line(line)}",
        })
        break
      }
    }
  }
  findings
}

///|
fn contradiction_findings(contents : Map[String, String]) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  let claims : Map[String, Array[Claim]] = Map([])
  for path in contents.keys() {
    // A saved search quotes the same evidence again.
    if path.has_prefix("queries/") || path.contains("/queries/") {
      continue
    }
    for claim in extract_claims(path, contents[path]) {
      let bucket = claims.get(claim.subject).unwrap_or([])
      bucket.push(claim)
      claims[claim.subject] = bucket
    }
  }
  for subject in claims.keys() {
    let entries = claims[subject]
    let predicates : Array[String] = []
    for entry in entries {
      if !predicates.contains(entry.predicate) {
        predicates.push(entry.predicate)
      }
    }
    if predicates.length() >= 2 {
      let evidence = entries
        .map(entry => "\{entry.path} => \{entry.predicate}")
        .join("; ")
      findings.push({
        kind: "contradictory-claim",
        path: None,
        message: "subject `\{subject}` has conflicting `is` claims: \{evidence}",
      })
    }
  }
  findings
}

///|
fn missing_concept_page_findings(
  contents : Map[String, String],
) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  let mut has_source_evidence = false
  for path in contents.keys() {
    if path.has_prefix("wiki/sources/") {
      has_source_evidence = true
      break
    }
  }
  if !has_source_evidence {
    return findings
  }
  let concept_pages : Map[String, Bool] = Map([])
  for path in contents.keys() {
    if path.has_prefix("wiki/concepts/") {
      concept_pages[file_stem(path)] = true
    }
  }
  let suggested : Map[String, Array[String]] = Map([])
  for path in contents.keys() {
    if !path.has_prefix("wiki/sources/") &&
      !path.has_prefix("wiki/entities/") &&
      !path.has_prefix("wiki/synthesis/") {
      continue
    }
    for concept in extract_candidate_concepts(contents[path]) {
      // Single-token frequency candidates are too ambiguous to require a page
      // (for example "surface", "mobility", or "guidance"). Durable concept
      // lint should enforce relationship-shaped concepts, not ontology noise.
      if !concept.contains(" ") {
        continue
      }
      let slug = slugify_title(concept)
      if concept_pages.contains(slug) {
        continue
      }
      let bucket = suggested.get(slug).unwrap_or([])
      if !bucket.contains(path) {
        bucket.push(path)
      }
      suggested[slug] = bucket
    }
  }
  for slug in suggested.keys() {
    let evidence = suggested[slug]
    let mut source_evidence_count = 0
    for path in evidence {
      if path.has_prefix("wiki/sources/") {
        source_evidence_count += 1
      }
    }
    if source_evidence_count >= 2 {
      let evidence_text = evidence.join(", ")
      findings.push({
        kind: "missing-concept-page",
        path: None,
        message: "concept `\{title_case(slug)}` appears in \{evidence_text} but has no page under `wiki/concepts/`",
      })
    }
  }
  findings
}

///|
fn weak_synthesis_findings(
  contents : Map[String, String],
) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  let overview = contents.get("wiki/synthesis/overview.md").unwrap_or("")
  let claims = contents.get("wiki/synthesis/claims.md").unwrap_or("")
  for path in contents.keys() {
    if !path.has_prefix("wiki/sources/") {
      continue
    }
    let title = first_markdown_heading(contents[path])
    if title.is_empty() {
      continue
    }
    let source_link = "../" + path[5:].to_owned()
    if !overview.contains(title) && !overview.contains(source_link) {
      findings.push({
        kind: "missing-synthesis-coverage",
        path: Some(path),
        message: "source is not reflected in `wiki/synthesis/overview.md`",
      })
    }
    let claims_in_source = extract_claim_statements(contents[path])
    if !claims_in_source.is_empty() &&
      !claims.contains(title) &&
      !claims.contains(source_link) {
      findings.push({
        kind: "missing-claim-coverage",
        path: Some(path),
        message: "source has claim-like statements but is not reflected in `wiki/synthesis/claims.md`",
      })
    }
  }
  findings
}

///|
fn review_queue_findings(contents : Map[String, String]) -> Array[LintFinding] {
  let findings : Array[LintFinding] = []
  let claims = contents.get("wiki/synthesis/claims.md").unwrap_or("")
  let pending = contents.get("wiki/reviews/pending.md").unwrap_or("")
  let queued = claim_summaries_from_review_block(pending).map(claim => {
    claim.header()
  })
  let mut low_confidence_active = 0
  for block in claim_blocks(claims) {
    let confidence = claim_block_field(block, "- Confidence: `").unwrap_or("")
    let status = claim_block_field(block, "- Status: `").unwrap_or("active")
    if confidence == "low" &&
      (status == "active" || status == "pending") &&
      !queued.contains(block[0]) {
      findings.push({
        kind: "unreviewed-low-confidence-claim",
        path: Some("wiki/synthesis/claims.md"),
        message: "low-confidence claim is not queued in `wiki/reviews/pending.md`: \{block[0]}",
      })
    }
    if confidence == "low" && (status == "active" || status == "pending") {
      low_confidence_active += 1
    }
  }
  if low_confidence_active >= 3 {
    findings.push({
      kind: "review-backlog",
      path: Some("wiki/reviews/pending.md"),
      message: "wiki has \{low_confidence_active} active low-confidence claims; review backlog is growing",
    })
  }
  findings
}

///|
fn claim_blocks(content : String) -> Array[Array[String]] {
  let blocks : Array[Array[String]] = []
  let mut current : Array[String] = []
  for raw in content.split("\n") {
    let line = raw.to_owned()
    if line.has_prefix("### ") && !current.is_empty() {
      let snapshot : Array[String] = []
      for item in current {
        snapshot.push(item)
      }
      blocks.push(snapshot)
      current = []
    }
    if line.has_prefix("### ") || !current.is_empty() {
      current.push(line)
    }
  }
  if !current.is_empty() {
    let snapshot : Array[String] = []
    for item in current {
      snapshot.push(item)
    }
    blocks.push(snapshot)
  }
  blocks
}

///|
fn claim_block_field(lines : Array[String], prefix : String) -> String? {
  for line in lines {
    if line.has_prefix(prefix) && line.has_suffix("`") {
      return Some(line[prefix.length():line.length() - 1].to_owned())
    }
  }
  None
}

///|
priv struct Claim {
  subject : String
  predicate : String
  path : String
}

///|
fn extract_claims(path : String, content : String) -> Array[Claim] {
  let claims : Array[Claim] = []
  for raw in content.split("\n") {
    let line = strip_inline_markup(raw.trim().to_owned())
    if line.is_empty() || line.has_prefix("#") || line.has_prefix("- ") {
      continue
    }
    match line.find(" is ") {
      Some(index) => {
        let subject = line[:index].trim().to_owned()
        let predicate = cleanup_predicate(line[index + 4:].to_owned())
        if likely_claim_subject(subject) && likely_claim_predicate(predicate) {
          claims.push({ subject, predicate, path, })
        }
      }
      None => ()
    }
  }
  claims
}

///|
fn cleanup_predicate(text : String) -> String {
  let cleaned = text
    .replace(old=".", new="")
    .to_string()
    .replace(old="!", new="")
    .to_string()
    .replace(old="?", new="")
    .to_string()
  cleaned.trim().to_owned()
}

///|
fn likely_claim_subject(text : String) -> Bool {
  if text.is_empty() || text.length() > 48 {
    return false
  }
  let mut words = 0
  for piece in text.split(" ") {
    if !piece.to_owned().is_empty() {
      words += 1
    }
  }
  words >= 1 && words <= 6
}

///|
fn likely_claim_predicate(text : String) -> Bool {
  !text.is_empty() && text.length() <= 120
}

///|
fn contains_stale_word(text : String) -> Bool {
  for raw in text.split(" ") {
    let word = raw.trim(chars="`*_.,:;!?()[]{}\"'").to_owned()
    if word == "latest" || word == "recent" || word == "today" {
      return true
    }
  }
  false
}

///|
fn contains_explicit_year(text : String) -> Bool {
  let mut run = 0
  for c in text {
    if c >= '0' && c <= '9' {
      run += 1
      if run >= 4 {
        return true
      }
    } else {
      run = 0
    }
  }
  false
}

///|
fn clamp_line(text : String) -> String {
  if text.length() > 120 {
    text[:120].to_owned() + "..."
  } else {
    text
  }
}

///|
fn lint_report(findings : Array[LintFinding]) -> String {
  let builder = StringBuilder()
  builder.write_string("# Wiki Lint\n\n")
  if findings.is_empty() {
    builder.write_string("No findings.\n")
    return builder.to_string()
  }
  builder.write_string("## Findings\n\n")
  for finding in findings {
    match finding.path {
      Some(path) =>
        builder.write_string(
          "- `\{finding.kind}` in `\{path}`: \{finding.message}\n",
        )
      None => builder.write_string("- `\{finding.kind}`: \{finding.message}\n")
    }
  }
  builder.to_string()
}

///|
async fn append_lint_log(log_path : String, finding_count : Int32) -> Unit {
  let now = "\{@async.now().to_int()}"
  let entry = "## [\{now}] lint | wiki health check\n\n" +
    "- findings: `\{finding_count}`\n"
  let current = @fsx.read_file(log_path)
  let next = if current.has_suffix("\n") {
    current + "\n" + entry
  } else {
    current + "\n\n" + entry
  }
  @fsx.write_to_file(log_path, next, create=0o644)
}

///|
test "extract markdown links finds page targets" {
  let links = extract_markdown_links(
    "[One](./a.md) and [Two](../b.md#x) and [Skip](https://example.com)",
  )
  assert_true(links == ["./a.md", "../b.md#x", "https://example.com"])
}

///|
test "normalize page link resolves relative page paths" {
  assert_true(
    normalize_page_link("wiki/sources", "../queries/x.md") ==
    "wiki/queries/x.md",
  )
}

///|
test "maintained analysis excludes raw and explicitly unreviewed extracts" {
  let content = "# Source\n\n## Reviewed synopsis\n\nLunar dust affects mobility.\n\n## Raw extract-derived summary (unreviewed)\n\ngform hooks https noise\n\n## Extract\n\n```text\nmore gform noise\n```\n"
  let maintained = maintained_analysis_content(content)
  assert_true(maintained.contains("Lunar dust affects mobility."))
  assert_false(maintained.contains("gform"))
  assert_false(maintained.contains("https"))
}

///|
test "concept gaps require repetition across independent source pages" {
  let findings = missing_concept_page_findings({
    "wiki/sources/one.md": "# One\n\nHazard avoidance matters.",
    "wiki/synthesis/overview.md": "# Overview\n\nHazard avoidance matters.",
  })
  assert_true(findings.is_empty())
}

///|
test "index placeholder detection reports empty sections" {
  let placeholders = index_placeholders(
    "## Entities\n\n_None yet._\n\n## Sources\n\n_None yet._\n",
  )
  assert_true(
    placeholders ==
    ["Entities section is still empty", "Sources section is still empty"],
  )
}

///|
test "stale wording finds time-sensitive lines without dates" {
  let findings = stale_wording_findings({
    "wiki/page.md": "The latest version is stable.\n",
  })
  assert_true(findings.length() == 1)
  assert_true(findings[0].kind == "stale-wording")
}

///|
test "stale wording does not match now inside knowledge" {
  let findings = stale_wording_findings({
    "wiki/page.md": "Traceability is now explicit in the evidence map.\n",
  })
  assert_true(findings.is_empty())
}

///|
test "summary links resolve relative to the wiki directory" {
  let links = extract_markdown_links(
    "[Active Plan Review](./reviews/active-plan-review.md)",
  ).map(link => normalize_page_link("wiki", link))
  assert_true(links.contains("wiki/reviews/active-plan-review.md"))
}

///|
test "contradiction findings detect conflicting simple claims" {
  let findings = contradiction_findings({
    "wiki/a.md": "Alpha is red.\n",
    "wiki/b.md": "Alpha is blue.\n",
  })
  assert_true(findings.length() == 1)
  assert_true(findings[0].kind == "contradictory-claim")
}

///|
test "missing concept page findings suggest absent concept pages" {
  let findings = missing_concept_page_findings({
    "wiki/sources/a.md": "Gateway daemon operations.\n",
    "wiki/sources/b.md": "Gateway restart operations.\n",
    "wiki/synthesis/overview.md": "Gateway operations.\n",
  })
  assert_true(findings.length() >= 1)
  assert_true(findings[0].kind == "missing-concept-page")
}

///|
test "empty scaffold synthesis does not require concept pages before sources exist" {
  let findings = missing_concept_page_findings({
    "wiki/synthesis/claims.md": "# Claims\n\n## Claims\n\n_None yet._\n",
    "wiki/synthesis/evidence.md": "# Evidence\n\nSupport records.\n",
  })
  assert_true(findings.is_empty())
}

///|
test "repeated operational wording without source evidence does not require a concept page" {
  let findings = missing_concept_page_findings({
    "wiki/entities/system.md": "Runtime state and evidence routing.\n",
    "wiki/synthesis/overview.md": "Runtime state and evidence routing.\n",
  })
  assert_true(findings.is_empty())
}

///|
test "weak synthesis findings detect uncovered source" {
  let findings = weak_synthesis_findings({
    "wiki/sources/a.md": "# Alpha\n\nAlpha integrates with Beta.\n",
    "wiki/synthesis/overview.md": "# Overview\n\n",
    "wiki/synthesis/claims.md": "# Claims\n\n",
  })
  assert_true(findings.length() == 2)
}

///|
test "review queue findings flag low confidence claims not queued" {
  let findings = review_queue_findings({
    "wiki/synthesis/claims.md": "# Claims\n\n## Claims\n\n" +
    "### Alpha :: beta\n\n" +
    "- Confidence: `low`\n" +
    "- Status: `active`\n",
    "wiki/reviews/pending.md": "# Pending Review\n\n## Items\n\n_None yet._\n",
  })
  assert_true(findings.length() == 1)
  assert_true(findings[0].kind == "unreviewed-low-confidence-claim")
}
