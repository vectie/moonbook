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
  let result = query_wiki_page(root, question, 0).result
  if !save {
    return result
  }
  let canonical = @fs.realpath(root)
  let (id, _) = remember_question(canonical, result, 0)
  { ..result, saved_page: Some(question_path(canonical, id)), }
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
    let relative_path = relative_to_root(path, root)
    // The derived register can exceed any single source's read bound.
    // claim_context joins review decisions separately by source and heading.
    if relative_path == "wiki/synthesis/claims.md" &&
      @fs.file_size(path) > @fsx.BOOK_READ_LIMIT.to_int64() {
      continue
    }
    let content = query_page_text(root, relative_path)
    let title = detect_page_title(path, content)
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
    Some(start) => {
      let mut best = 0
      let mut selected = ""
      for raw in content[start:].split("\n") {
        let line = raw.trim().to_owned()
        if line.is_empty() || line.has_prefix("#") || line.has_prefix("```") {
          continue
        }
        let lower = line.to_lower()
        let score = terms.filter(t => lower.contains(t)).length()
        if score > best {
          best = score
          selected = line
        }
      }
      if best > 0 {
        return clamp_excerpt(strip_inline_markup(selected))
      }
    }
    None => ()
  }
  match metadata_summary_excerpt(content) {
    Some(summary) => return clamp_excerpt(summary)
    None => ()
  }
  let mut fallback = ""
  for raw in content[passage_body_start(content):].split("\n") {
    let line = raw.trim().to_owned()
    if line.is_empty() || line.has_prefix("#") || line.has_prefix("- Claim ID:") {
      continue
    }
    if fallback == "" {
      fallback = line
    }
    let lower = line.to_lower()
    for term in terms {
      if lower.contains(term) {
        return clamp_excerpt(strip_inline_markup(line))
      }
    }
  }
  clamp_excerpt(
    strip_inline_markup(
      if fallback == "" {
        first_nonempty_line(content)
      } else {
        fallback
      },
    ),
  )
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
