///|
fn book_search_optional_field(value : Json, field : String) -> Json {
  if value is Object(fields) && fields.get(field) == Some(Json::null()) {
    ignore(fields.remove(field))
  }
  value
}

///|
fn book_search_digest(value : String) -> Bool {
  value.length() == 71 &&
  value.has_prefix("sha256:") &&
  value[7:]
  .iter()
  .all(ch => (ch >= '0' && ch <= '9') || (ch >= 'a' && ch <= 'f'))
}

///|
fn book_search_safe_reference(reference : String) -> Bool {
  reference.has_prefix("raw/") &&
  reference.split("/").all(part => part != "" && part != "." && part != "..") &&
  !reference
  .iter()
  .any(ch => ch.to_int() < 32 || "\\:?#%[]()".contains(ch.to_string()))
}

///|
fn book_search_decode_source(
  text : String,
  question : String,
  citation : String,
  descriptor : BookRetainedDescriptor,
  results_page? : Int32,
) -> Result[BookRetainedSource, String] {
  let response : BookRetainedResponse = try {
    let value = @json.parse(text)
    if value is { "source": source, .. } {
      ignore(book_search_optional_field(source, "text"))
    }
    @json.from_json(book_search_optional_field(value, "page"))
  } catch {
    _ => return Err("Invalid retained source response.")
  }
  let source = response.source
  if response.schema != "moonbook.search.v1" ||
    !response.ok ||
    response.question != question ||
    response.citation != citation ||
    response.page != results_page ||
    source.reference != descriptor.reference ||
    source.page_digest != descriptor.page_digest ||
    !book_search_safe_reference(source.reference) ||
    !book_search_digest(source.page_digest) ||
    !book_search_digest(source.digest) ||
    source.size < 0 ||
    source.size > 2097152 ||
    source.bytes_base64.length() > 2796204 {
    Err("Retained source response does not match the selected page.")
  } else {
    Ok(source)
  }
}

///|
fn book_search_verify_source(
  encoded : String,
  digest : String,
  size : Int32,
  text : String?,
) -> @js.Promise[@js.Value] {
  @bridges.book_search_verify_source(
    @js.Value::cast_from(encoded),
    @js.Value::cast_from(digest),
    @js.Value::cast_from(size),
    @js.Value::cast_from(text),
  ).cast()
}

///|
async fn book_search_read_source(
  question : String,
  citation : String,
  descriptor : BookRetainedDescriptor,
  results_page? : Int32,
) -> Result[BookRetainedSource, String] noraise {
  let body : Map[String, Json] = {
    "question": Json(question),
    "citation": Json(citation),
    "page_digest": Json(descriptor.page_digest),
  }
  if results_page is Some(page) {
    body["page"] = Json(page)
  }
  let response = book_search_post("/api/book/query/retained-source", Json(body))
  let text = match response {
    Ok(text) => text
    Err(error) => return Err(error)
  }
  let decoded = book_search_decode_source(
    text,
    question,
    citation,
    descriptor,
    results_page?,
  )
  guard decoded is Ok(source) else { return decoded }
  let _ : Bool = book_search_verify_source(
      source.bytes_base64,
      source.digest,
      source.size,
      source.text,
    )
    .wait()
    .cast() catch {
      _ =>
        return Err(
          "Retained source bytes failed integrity validation. Inspect again.",
        )
    }
  Ok(source)
}

///|
fn book_search_download_source(
  encoded : String,
  reference : String,
) -> @js.Promise[@js.Value] {
  @bridges.book_search_download_source(
    @js.Value::cast_from(encoded),
    @js.Value::cast_from(reference),
  ).cast()
}
