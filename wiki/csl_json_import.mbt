///|
#derive(Debug, ToJson)
pub struct CslJsonImportedReference {
  record_number : Int32
  title : String
  reference_id : String
  citation : String
  page_path : String
}

///|
#derive(Debug, ToJson)
pub struct CslJsonImportResult {
  raw_path : String
  references : Array[CslJsonImportedReference]
}

///|
/// Retain a local CSL-JSON library and create one searchable source page per
/// reference. Supplied bibliographic metadata is not factual verification.
/// URLs, DOIs, styles and attachments are never fetched or evaluated.
///
/// ```mbt nocheck
/// let imported = @wiki.import_csl_json("/tmp/research-book", "library.json")
/// println(imported.references.length())
/// ```
pub async fn import_csl_json(
  root : String,
  source_path : String,
) -> CslJsonImportResult {
  let workspace = workspace_paths(@fs.realpath(root))
  if !@fsx.exists(workspace.summary_path) ||
    !@fsx.exists(workspace.wiki_dir + "/index.md") {
    fail(
      "CSL-JSON import requires an initialized Book; run moonbook wiki init <root> first",
    )
  }
  let input = resolve_input_source(workspace.root, source_path)
  let bytes = @fsx.read_bytes(input)
  if bytes.length() > 2097152 {
    fail("CSL-JSON file exceeds 2 MiB; split the export before importing")
  }
  let imported_dir = workspace.raw_dir + "/imported"
  @fsx.make_directory(imported_dir, recursive=true, exists_ok=true)
  let raw_path = unique_import_path(imported_dir, "references.csl.json")
  @fsx.write_bytes(raw_path, bytes, create=0o644)
  let records = parse_csl_json(@utf8.decode(bytes, ignore_bom=true)) catch {
    error =>
      fail("CSL-JSON import failed; original retained at \{raw_path}: \{error}")
  }
  let sources_dir = workspace.wiki_dir + "/sources"
  @fsx.make_directory(sources_dir, recursive=true, exists_ok=true)
  let raw_reference = relative_to_root(raw_path, workspace.root)
  let references : Array[CslJsonImportedReference] = []
  for index, record in records {
    let slug_title = slugify_title(record.title)
    let slug_title = if slug_title.length() > 100 {
      slug_title[:100].to_owned()
    } else {
      slug_title
    }
    let slug = unique_source_slug(
      sources_dir,
      "csl-" + (if slug_title.is_empty() { "reference" } else { slug_title }),
    )
    let relative_page = "sources/" + slug + ".md"
    let citation = "wiki/" + relative_page
    let page_path = sources_dir + "/" + slug + ".md"
    let raw_link = relative_from_page(citation, raw_reference)
    let ordinal = index + 1
    let summary = "CSL-JSON bibliography record \{ordinal}. Supplied reference metadata and abstract; not full text or factual verification."
    let safe_title = ris_markdown_title(record.title)
    let page = moonbook_metadata_block(
        "source",
        record.title,
        summary,
        "accepted",
        "verified",
        ["source", "bibliography", "csl-json"],
        @async.now().to_string(),
      ) +
      "# " +
      safe_title +
      "\n\n" +
      "- Raw source: [\{raw_reference}](\{raw_link})\n" +
      "- Source type: CSL-JSON bibliography reference\n" +
      "- Record number in retained export: \{ordinal}\n" +
      "- Scope: supplied bibliographic metadata only; URLs, DOIs and attachments have not been fetched. Rich text, citation styles and unknown fields are inert data.\n\n" +
      "## Summary\n\n" +
      summary +
      "\n\n## Extract\n\n" +
      ris_fenced_text(csl_json_record_text(record))
    @fsx.write_to_file(page_path, page, create=0o644)
    update_summary(workspace.summary_path, safe_title, relative_page)
    update_index(
      workspace.wiki_dir + "/index.md",
      safe_title,
      relative_page,
      raw_path,
    )
    append_log(
      workspace.wiki_dir + "/log.md",
      safe_title,
      raw_reference,
      relative_page,
      [],
    )
    references.push({
      record_number: ordinal,
      title: record.title,
      reference_id: record.id,
      citation,
      page_path,
    })
  }
  { raw_path, references, }
}
