///|
#derive(Debug, ToJson)
pub struct QueryResult {
  decisions : Array[Json]
  question : String
  answer : String
  citations : Array[String]
  saved_page : String?
  related_pages : Array[String]
  excerpts : Array[QueryExcerpt]
}

///|
/// Exact ranked text selected by the lexical query, with a Book-relative citation.
/// Metadata is copied from the page and does not establish factual verification.
#derive(Debug, ToJson)
pub struct QueryExcerpt {
  citation : String
  title : String
  excerpt : String
  score : Int32
  metadata_status : String
}

///|
priv struct QueryMatch {
  path : String
  relative_path : String
  title : String
  excerpt : String
  score : Int32
  metadata_status : String
}

///|
pub async fn query_wiki(
  root : String,
  question : String,
  save~ : Bool = false,
) -> QueryResult {
  if question.length() > 1024 {
    fail("query exceeds 1024 UTF-16 code units")
  }
  let workspace = workspace_paths(@fs.realpath(root))
  let page_paths = collect_markdown_pages(workspace.wiki_dir)
  let terms = query_terms(question)
  if terms.is_empty() {
    fail("query must contain at least one searchable term")
  }
  let matches = rank_matches(page_paths, workspace.root, terms)
  let selected = top_matches(matches, 3)
  if selected.is_empty() {
    let answer = no_results_answer(question)
    let saved = if save {
      Some(save_query_answer(workspace, question, answer, []))
    } else {
      None
    }
    let saved_page = match saved {
      Some(pair) => Some(pair.0)
      None => None
    }
    let related_pages = match saved {
      Some((_, related)) => related
      None => []
    }
    return {
      question,
      answer,
      decisions: [],
      citations: [],
      saved_page,
      related_pages,
      excerpts: [],
    }
  }
  let answer = answer_text(question, selected)
  let citations = selected.map(match_ => match_.relative_path)
  let decisions = claim_context(workspace.root, terms, citations)
  let saved = if save {
    Some(save_query_answer(workspace, question, answer, citations))
  } else {
    None
  }
  let saved_page = match saved {
    Some(pair) => Some(pair.0)
    None => None
  }
  let related_pages = match saved {
    Some((_, related)) => related
    None => []
  }
  {
    question,
    answer: claim_context_answer(decisions, answer),
    decisions,
    citations,
    saved_page,
    related_pages,
    excerpts: selected.map(item => {
      citation: item.relative_path,
      title: item.title,
      excerpt: item.excerpt,
      score: item.score,
      metadata_status: item.metadata_status,
    }),
  }
}

///|
async fn collect_markdown_pages(root : String) -> Array[String] {
  let pages : Array[String] = []
  scan_markdown_pages(root, pages, 0)
  pages.sort()
  pages
}

///|
async fn scan_markdown_pages(
  path : String,
  pages : Array[String],
  depth : Int32,
) -> Unit {
  if depth > 32 || pages.length() > 10000 {
    fail("Book query exceeds the 32-level or 10000-page search limit")
  }
  if !@fsx.exists(path) {
    return
  }
  match @fs.kind(path, follow_symlink=false) {
    Directory =>
      for child in @fsx.list_directory(path) {
        scan_markdown_pages(child, pages, depth + 1)
      }
    Regular =>
      if is_queryable_page(path) {
        if pages.length() >= 10000 {
          fail("Book query exceeds the 10000-page search limit")
        }
        pages.push(path)
      }
    _ => ()
  }
}

///|
fn is_queryable_page(path : String) -> Bool {
  let normalized = @pathx.normalize(path)
  let base = moonbook_wiki_path(normalized).basename().to_owned()
  @pathx.ext(normalized).to_owned() == ".md" &&
  base != "SUMMARY.md" &&
  base != "Home.md" &&
  base != "index.md" &&
  base != "log.md" &&
  !normalized.has_suffix("/wiki/synthesis/maintenance-plan.md") &&
  !normalized.has_suffix("/wiki/synthesis/map.md") &&
  !normalized.has_suffix("/wiki/synthesis/query-insights.md") &&
  !normalized.contains("/wiki/planning/") &&
  !normalized.contains("/wiki/history/debug-journal.md") &&
  !normalized.contains("/wiki/reviews/") &&
  !normalized.contains("/wiki/queries/")
}

///|
async fn rank_matches(
  page_paths : Array[String],
  root : String,
  terms : Array[String],
) -> Array[QueryMatch] {
  let matches : Array[QueryMatch] = []
  for path in page_paths {
    let content = query_page_text(root, relative_to_root(path, root))
    let title = detect_page_title(path, content)
    let relative_path = relative_to_root(path, root)
    let relevance = relevance_score(title, content, terms)
    let score = if relevance > 0 {
      relevance + query_page_evidence_weight(relative_path)
    } else {
      0
    }
    if score > 0 {
      matches.push({
        path,
        relative_path,
        title,
        excerpt: matching_excerpt(content, terms),
        score,
        metadata_status: query_metadata_status(content),
      })
    }
  }
  matches.sort_by(fn(a, b) {
    if a.score == b.score {
      relative_to_root(a.path, root).compare(relative_to_root(b.path, root))
    } else {
      b.score.compare(a.score)
    }
  })
  matches
}

///|
fn query_page_evidence_weight(relative_path : String) -> Int32 {
  if relative_path.has_prefix("wiki/sources/") {
    4
  } else if relative_path.has_prefix("wiki/entities/") ||
    relative_path.has_prefix("wiki/concepts/") {
    3
  } else if relative_path.has_prefix("wiki/synthesis/") {
    2
  } else {
    0
  }
}

///|
fn detect_page_title(path : String, content : String) -> String {
  let heading = first_markdown_heading(content)
  if !heading.is_empty() {
    heading
  } else {
    file_stem(path)
  }
}

///|
fn relevance_score(
  title : String,
  content : String,
  terms : Array[String],
) -> Int32 {
  let haystack_title = title.to_lower()
  let haystack_content = content.to_lower()
  let mut score = 0
  for term in terms {
    if haystack_title.contains(term) {
      score += 6
    }
    score += occurrence_count(haystack_content, term)
  }
  score
}

///|
fn occurrence_count(text : String, pattern : String) -> Int32 {
  if pattern.is_empty() {
    return 0
  }
  let mut count = 0
  let mut start = 0
  while start < text.length() {
    match text[start:].find(pattern) {
      Some(offset) => {
        count += 1
        start = start + offset + pattern.length()
      }
      None => break
    }
  }
  count
}

///|
fn matching_excerpt(content : String, terms : Array[String]) -> String {
  // Source summaries describe the document as a whole. A query can instead
  // match a later paragraph or table, so show that extracted evidence first.
  match content.find("\n## Extract\n") {
    Some(start) =>
      for raw in content[start:].split("\n") {
        let line = raw.trim().to_owned()
        if line.is_empty() || line.has_prefix("#") || line.has_prefix("```") {
          continue
        }
        let lower = line.to_lower()
        if terms.any(term => lower.contains(term)) {
          return clamp_excerpt(strip_inline_markup(line))
        }
      }
    None => ()
  }
  match metadata_summary_excerpt(content) {
    Some(summary) => return clamp_excerpt(summary)
    None => ()
  }
  for raw in content.split("\n") {
    let line = raw.trim().to_owned()
    if line.is_empty() || line.has_prefix("#") {
      continue
    }
    let lower = line.to_lower()
    for term in terms {
      if lower.contains(term) {
        return clamp_excerpt(strip_inline_markup(line))
      }
    }
  }
  clamp_excerpt(strip_inline_markup(first_nonempty_line(content)))
}

///|
fn metadata_summary_excerpt(content : String) -> String? {
  for raw in content.split("\n") {
    let line = raw.trim().to_owned()
    if !line.has_prefix("summary:") {
      continue
    }
    let value = line["summary:".length():].trim().to_owned()
    let unquoted = if value.length() >= 2 &&
      value.has_prefix("\"") &&
      value.has_suffix("\"") {
      value[1:value.length() - 1].to_owned()
    } else {
      value
    }
    if !unquoted.is_empty() {
      return Some(unquoted)
    }
  }
  None
}

///|
fn clamp_excerpt(text : String) -> String {
  if text.is_empty() {
    "No excerpt available."
  } else if text.length() > 220 {
    text[:220].to_owned() + "..."
  } else {
    text
  }
}

///|
fn top_matches(matches : Array[QueryMatch], limit : Int32) -> Array[QueryMatch] {
  let selected : Array[QueryMatch] = []
  for i = 0; i < matches.length() && i < limit; i = i + 1 {
    selected.push(matches[i])
  }
  selected
}

///|
fn answer_text(question : String, matches : Array[QueryMatch]) -> String {
  let builder = StringBuilder()
  builder.write_string("# Query: \{question}\n\n")
  builder.write_string("## Answer\n\n")
  builder.write_string(
    "Based on the maintained wiki pages at query time, the strongest matches are summarized below.\n\n",
  )
  builder.write_string("## Relevant Pages\n\n")
  for match_ in matches {
    builder.write_string("- `\{match_.relative_path}`: \{match_.title}\n")
  }
  builder.write_string("\n## Extracts\n\n")
  for match_ in matches {
    builder.write_string("### \{match_.title}\n\n")
    builder.write_string("> \{match_.excerpt}\n\n")
  }
  builder.write_string("## Citations\n\n")
  for match_ in matches {
    builder.write_string("- `\{match_.relative_path}`\n")
  }
  builder.to_string()
}

///|
fn no_results_answer(question : String) -> String {
  "# Query: \{question}\n\n" +
  "## Answer\n\n" +
  "No relevant wiki pages were found for this query.\n"
}

///|
async fn save_query_answer(
  workspace : Paths,
  question : String,
  answer : String,
  citations : Array[String],
) -> (String, Array[String]) {
  let queries_dir = moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("queries"))
    .to_string()
  @fsx.make_directory(queries_dir, recursive=true, exists_ok=true)
  let slug = unique_source_slug(queries_dir, slugify_title(question))
  let relative_page = "queries/\{slug}.md"
  let page_path = moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path(relative_page))
    .to_string()
  let page = saved_query_text(question, answer, citations)
  @fsx.write_to_file(page_path, page, create=0o644)
  update_summary(workspace.summary_path, "Query: \{question}", relative_page)
  update_analysis_index(
    moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("index.md"))
    .to_string(),
    question,
    relative_page,
  )
  let related_pages : Array[String] = [relative_page]
  related_pages.push(
    update_query_insights(workspace, question, relative_page, citations, answer),
  )
  let keeper_page = keeper_capture_query_insight(
    workspace.root,
    question,
    query_insight_summary(answer),
  )
  if !related_pages.contains(keeper_page) {
    related_pages.push(keeper_page)
  }
  for
    page in propagate_query_signals(
      workspace, question, relative_page, citations, answer,
    ) {
    if !related_pages.contains(page) {
      related_pages.push(page)
    }
  }
  let review_page = queue_query_review(
    workspace, question, relative_page, citations, answer,
  )
  if !review_page.is_empty() {
    related_pages.push(review_page)
  }
  let maintenance_plan_page = ensure_maintenance_plan_entry(
    workspace,
    "Query: \{question}",
    "query",
    "wiki/" + relative_page,
    citations.map(citation => {
      citation.strip_prefix("wiki/").unwrap_or(citation).to_owned()
    }),
    [
      "candidate insight: \{query_insight_summary(answer)}",
      "citations: \{citations.length()}",
    ],
  )
  if !related_pages.contains(maintenance_plan_page) {
    related_pages.push(maintenance_plan_page)
  }
  let synthesis_map_page = refresh_synthesis_map(workspace.root)
  if !related_pages.contains(synthesis_map_page) {
    related_pages.push(synthesis_map_page)
  }
  let insights_page = refresh_keeper_insights(workspace.root)
  if !related_pages.contains(insights_page) {
    related_pages.push(insights_page)
  }
  append_query_log(
    moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("log.md"))
    .to_string(),
    question,
    relative_page,
    related_pages,
  )
  (page_path, related_pages)
}

///|
async fn propagate_query_signals(
  workspace : Paths,
  question : String,
  relative_query_page : String,
  citations : Array[String],
  answer : String,
) -> Array[String] {
  let updated_pages : Array[String] = []
  let insight = query_insight_summary(answer)
  for citation in citations {
    let page_relative = citation
      .strip_prefix("wiki/")
      .unwrap_or(citation)
      .to_owned()
    if !page_relative.has_prefix("entities/") &&
      !page_relative.has_prefix("concepts/") &&
      !page_relative.has_prefix("sources/") {
      continue
    }
    let page_path = moonbook_wiki_path(workspace.root)
      .join(moonbook_wiki_path(citation))
      .to_string()
    if !@fsx.exists(page_path) {
      continue
    }
    let query_link = relative_from_page(
      "wiki/" + page_relative,
      "wiki/" + relative_query_page,
    )
    let updated = append_list_entry(
      @fsx.read_file(page_path),
      "## Query Signals",
      "- [Query: \{question}](\{query_link}): \{insight}",
    )
    @fsx.write_to_file(page_path, updated, create=0o644)
    if !updated_pages.contains(page_relative) {
      updated_pages.push(page_relative)
    }
  }
  updated_pages
}

///|
fn saved_query_text(
  question : String,
  answer : String,
  citations : Array[String],
) -> String {
  let builder = StringBuilder()
  let now = "\{@async.now().to_int()}"
  builder.write_string(
    moonbook_metadata_block(
      "query",
      "Query: \{question}",
      query_insight_summary(answer),
      "pending-review",
      "not-source",
      ["query", "insight"],
      now,
    ),
  )
  builder.write_string("# Query: \{question}\n\n")
  builder.write_string("- Saved at: `\{now}`\n")
  if !citations.is_empty() {
    builder.write_string("- Citations:\n")
    for citation in citations {
      builder.write_string("  - `\{citation}`\n")
    }
    builder.write_string("\n")
  } else {
    builder.write_string("\n")
  }
  builder.write_string(answer)
  builder.write_string("\n")
  builder.to_string()
}

///|
async fn update_analysis_index(
  index_path : String,
  question : String,
  relative_page : String,
) -> Unit {
  let current = @fsx.read_file(index_path)
  let bullet = "- [Query: \{question}](./\{relative_page}): saved query result"
  if current.contains(bullet) {
    return
  }
  let next = if current.contains("## Queries\n\n_None yet._") {
    current
    .replace(old="## Queries\n\n_None yet._", new="## Queries\n\n\{bullet}")
    .to_string()
  } else if current.contains("## Queries\n") {
    current
    .replace(old="## Queries\n", new="## Queries\n\{bullet}\n")
    .to_string()
  } else {
    current + "\n## Queries\n\n" + bullet + "\n"
  }
  @fsx.write_to_file(index_path, next, create=0o644)
}

///|
async fn append_query_log(
  log_path : String,
  question : String,
  relative_page : String,
  related_pages : Array[String],
) -> Unit {
  let now = "\{@async.now().to_int()}"
  let entry = "## [\{now}] query | \{question}\n\n" +
    "- page: `wiki/\{relative_page}`\n" +
    format_related_query_lines(related_pages)
  let current = @fsx.read_file(log_path)
  let next = if current.has_suffix("\n") {
    current + "\n" + entry
  } else {
    current + "\n\n" + entry
  }
  @fsx.write_to_file(log_path, next, create=0o644)
}

///|
async fn update_query_insights(
  workspace : Paths,
  question : String,
  relative_query_page : String,
  citations : Array[String],
  answer : String,
) -> String {
  let relative_page = "synthesis/query-insights.md"
  let page_path = moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path(relative_page))
    .to_string()
  @fsx.make_directory(
    moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("synthesis"))
    .to_string(),
    recursive=true,
    exists_ok=true,
  )
  let query_link = relative_from_page(
    "wiki/" + relative_page,
    "wiki/" + relative_query_page,
  )
  let citation_text = citations.map(citation => "`\{citation}`").join(", ")
  let builder = StringBuilder()
  builder.write_string("### \{question}\n\n")
  builder.write_string("- Query page: [Query: \{question}](\{query_link})\n")
  if !citations.is_empty() {
    builder.write_string("- Citations: " + citation_text + "\n")
  }
  builder.write_string("- Insight: \{query_insight_summary(answer)}\n\n")
  let block = builder.to_string()
  let existing = if @fsx.exists(page_path) {
    @fsx.read_file(page_path)
  } else {
    ""
  }
  let updated = if existing.is_empty() {
    "# Query Insights\n\n" +
    "This page accumulates durable insights captured from saved queries.\n\n" +
    "## Insights\n\n" +
    block
  } else {
    append_section_block(existing, "## Insights", block)
  }
  @fsx.write_to_file(page_path, updated, create=0o644)
  update_summary(workspace.summary_path, "Query Insights", relative_page)
  update_index_section(
    moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("index.md"))
    .to_string(),
    "Core Pages",
    "Query Insights",
    relative_page,
    "durable insights captured from saved queries",
  )
  relative_page
}

///|
async fn queue_query_review(
  workspace : Paths,
  question : String,
  relative_query_page : String,
  citations : Array[String],
  answer : String,
) -> String {
  if citations.is_empty() {
    return ""
  }
  let relative_page = "reviews/pending.md"
  let page_path = moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path(relative_page))
    .to_string()
  let query_link = relative_from_page(
    "wiki/" + relative_page,
    "wiki/" + relative_query_page,
  )
  let existing = if @fsx.exists(page_path) {
    @fsx.read_file(page_path)
  } else {
    "# Pending Review\n\n## Items\n\n_None yet._\n"
  }
  let review_id = "query-review-\{slugify_title(question)}"
  let builder = StringBuilder()
  builder.write_string("### Query review | \{question}\n\n")
  builder.write_string("- Review ID: `\{review_id}`\n")
  builder.write_string("- Query page: [Query: \{question}](\{query_link})\n")
  builder.write_string("- Merge policy: `promote-query-insight`\n")
  builder.write_string("- Status: `pending`\n")
  builder.write_string(
    "- Reason: decide whether this saved query should revise synthesis, concept, or entity pages\n",
  )
  builder.write_string(
    "- Citations: " +
    citations.map(citation => "`\{citation}`").join(", ") +
    "\n",
  )
  builder.write_string(
    "- Candidate pages: `" +
    citations
    .map(citation => {
      citation.strip_prefix("wiki/").unwrap_or(citation).to_owned()
    })
    .join(", ") +
    "`\n",
  )
  builder.write_string(
    "- Candidate insight: \{query_insight_summary(answer)}\n\n",
  )
  let updated = append_section_block(existing, "## Items", builder.to_string())
  @fsx.write_to_file(page_path, updated, create=0o644)
  update_summary(workspace.summary_path, "Pending Review", relative_page)
  update_index_section(
    moonbook_wiki_path(workspace.wiki_dir)
    .join(moonbook_wiki_path("index.md"))
    .to_string(),
    "Core Pages",
    "Pending Review",
    relative_page,
    "queue of human review items for contested or high-value updates",
  )
  relative_page
}

///|
fn query_insight_summary(answer : String) -> String {
  for raw in answer.split("\n") {
    let line = raw.trim().to_owned()
    if line.is_empty() || line.has_prefix("#") || line.has_prefix("- ") {
      continue
    }
    return clamp_excerpt(strip_inline_markup(line))
  }
  "Saved query result."
}

///|
fn format_related_query_lines(related_pages : Array[String]) -> String {
  let builder = StringBuilder()
  for page in related_pages {
    if page == related_pages[0] {
      continue
    }
    builder.write_string("- related: `wiki/\{page}`\n")
  }
  builder.to_string()
}

///|
fn query_terms(question : String) -> Array[String] {
  let cleaned = question
    .to_lower()
    .replace(old="?", new=" ")
    .to_string()
    .replace(old="!", new=" ")
    .to_string()
    .replace(old=",", new=" ")
    .to_string()
    .replace(old=".", new=" ")
    .to_string()
    .replace(old=":", new=" ")
    .to_string()
  let terms : Array[String] = []
  for piece in cleaned.split(" ") {
    let text = piece.trim().to_owned()
    if text.length() >= 2 {
      terms.push(text)
    }
  }
  terms
}

///|
test "query terms normalizes punctuation" {
  assert_true(query_terms("Alpha, beta? A!") == ["alpha", "beta"])
}

///|
test "occurrence count finds repeated matches" {
  assert_eq(occurrence_count("alpha beta alpha", "alpha"), 2)
}

///|
test "matching excerpt prefers matching line" {
  let excerpt = matching_excerpt(
    "# Title\n\nfirst line\n\nrelevant alpha note\n",
    ["alpha"],
  )
  assert_eq(excerpt, "relevant alpha note")
}

///|
test "matching excerpt prefers maintained metadata summary" {
  let excerpt = matching_excerpt(
    "---\ntitle: \"Lunar Window\"\nsummary: \"Route evidence supports a bounded November traverse.\"\n---\n# Lunar Window\n",
    ["lunar"],
  )
  assert_eq(excerpt, "Route evidence supports a bounded November traverse.")
}

///|
test "matching excerpt uses a later source extract before unrelated summary" {
  assert_eq(
    matching_excerpt(
      "---\nsummary: \"Company handbook\"\n---\n# Handbook\n\n## Extract\n\n```text\nCompany handbook\nOrchid escalation desk\n```\n",
      ["orchid"],
    ),
    "Orchid escalation desk",
  )
}

///|
test "query excludes maintenance scaffolding and weights source evidence" {
  assert_false(
    is_queryable_page("/tmp/book/wiki/synthesis/maintenance-plan.md"),
  )
  assert_false(
    is_queryable_page("/tmp/book/wiki/planning/execution-evidence.md"),
  )
  assert_eq(query_page_evidence_weight("wiki/sources/nasa.md"), 4)
  assert_eq(query_page_evidence_weight("wiki/concepts/terrain.md"), 3)
}
