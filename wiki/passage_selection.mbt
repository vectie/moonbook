///|
fn passage_body_start(text : String) -> Int32 {
  @page_metadata.header_end(text).unwrap_or(0)
}

///|
/// Prefer the literal source extract over the generated summary only for
/// a recognized import. A repeated quotation within the extract needs a range.
fn passage_search_start(
  page : String,
  text : String,
  excerpt : String,
) -> Int32 {
  let body = passage_body_start(text)
  if query_retained_reference(page, text) is Some(_) &&
    text[body:].find("\n## Extract\n\n```text\n") is Some(index) {
    let start = body + index + "\n## Extract\n\n```text\n".length()
    if text[start:].contains(excerpt) {
      return start
    }
  }
  body
}

///|
fn passage_anchor(
  page : String,
  text : String,
  excerpt : String,
  offset~ : Int32? = None,
) -> PassageAnchor raise {
  if excerpt.trim().is_empty() {
    passage_problem("Select nonempty body text")
  }
  let start = match offset {
    Some(at) => {
      if at < passage_body_start(text) ||
        at > text.length() ||
        !text[at:].has_prefix(excerpt) {
        passage_problem("Selected text changed. Inspect this page again.")
      }
      at
    }
    None => {
      let from = passage_search_start(page, text, excerpt)
      let body = text[from:]
      guard body.find(excerpt) is Some(at) && body.rev_find(excerpt) == Some(at) else {
        raise ReviewOperatorFailure::Rejected(
          409,
          "Select an exact range in " + page + " or repair the changed wording.",
        )
      }
      from + at
    }
  }
  {
    page,
    excerpt,
    offset: Some(start),
    line: text[:start].split("\n").count(),
    digest: executable_sha256(excerpt),
    revision: executable_sha256(text),
  }
}

///|
async fn passage_selection(
  root : String,
  body : Json,
  page : String,
  key : String,
) -> PassageAnchor {
  let text = query_page_text(root, page)
  let excerpt = passage_input(body, key)
  let position = review_operator_text(body, key + "_offset")
  let snapshot = review_operator_text(body, key + "_snapshot")
  if position == "" && snapshot == "" {
    return passage_anchor(page, text, excerpt)
  }
  if snapshot != text || !decimal_in_range(position, text.length().to_int64()) {
    passage_problem(
      "The selected snapshot is stale. Inspect the current Book page.",
    )
  }
  passage_anchor(page, text, excerpt, offset=Some(parse_decimal_int(position)))
}

///|
fn current_passage(
  anchor : PassageAnchor,
  text : String,
) -> PassageAnchor raise {
  let offset = if anchor.revision == executable_sha256(text) {
    anchor.offset
  } else {
    None
  }
  passage_anchor(anchor.page, text, anchor.excerpt, offset~)
}

///|
fn replace_selected(
  text : String,
  anchor : PassageAnchor,
  replacement : String,
) -> String raise {
  let selected = current_passage(anchor, text)
  let at = selected.offset.unwrap()
  text[:at].to_owned() +
  replacement +
  text[at + selected.excerpt.length():].to_owned()
}
