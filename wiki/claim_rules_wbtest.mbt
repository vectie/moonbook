///|
test "a second citation can support more than one claim" {
  let a = parse_structured_claim("Atlas uses copper.").unwrap()
  let b = parse_structured_claim("Atlas supports export.").unwrap()
  let p = upsert_claim_block(
    "# Register\n\n## Claims\n\n_None yet._\n", a, "A", "a.md",
  )
  let q = upsert_claim_block(p, b, "B", "b.md")
  let r = upsert_claim_block(q, a, "B", "b.md")
  assert_eq(find_claim_field(r, a.header(), "- Support: `"), Some("2"))
  assert_eq(find_claim_field(r, b.header(), "- Support: `"), Some("1"))
  assert_eq(upsert_claim_block(r, a, "B renamed", "b.md"), r)
  assert_eq(supersede_conflicting_claims(r, b, a.header()), r)
}

///|
test "retain scoped bilingual predicates and ignore notices" {
  let claims = extract_structured_claims(
    "Machine OCR is retained with its original photo locator.\n本次试点覆盖三家门店。\n本次试点覆盖三家门店。\n本次试点未覆盖北京门店。\nAtlas does not support 20 kg from July.\n“Atlas is closed.”\n",
  )
  assert_eq(claims.length(), 3)
  assert_true(claims[0].id() != claims[1].id())
  assert_eq(claims[0].subject, "本次试点")
  assert_true(claims[1].predicate.contains("未覆盖"))
  assert_true(claims[2].predicate.contains("not support 20 kg from July"))
}

///|
async test "a scoped conflict queues once and preserves the other property after reopening" {
  let root = @fs.tmpdir(prefix="book-claim-")
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let path = root + "/raw/atlas.md"
  @fsx.write_to_file(
    path,
    "# Old\n\nAtlas is open.\nAtlas uses copper.\n",
    create=0o644,
  )
  ignore(ingest_source(root, path))
  assert_eq(list_pending_reviews(root).length(), 0)
  let revised = root + "/raw/revised.md"
  @fsx.write_to_file(revised, "# New\n\nAtlas is closed.\n", create=0o644)
  let first = ingest_source(root, revised)
  let register = root + "/wiki/synthesis/claims.md"
  let baseline = @fsx.read_file(register)
  let repeat = ingest_source(root, revised)
  assert_eq(first.page_path, repeat.page_path)
  assert_eq(@fsx.read_file(register), baseline)
  let items = list_pending_reviews(root)
  assert_eq(items.length(), 1)
  let prior = @fsx.read_file(root + "/wiki/synthesis/claims.md")
  assert_eq(
    find_claim_field(prior, "### Atlas :: closed", "- Status: `"),
    Some("pending"),
  )
  ignore(approve_review(root, items[0].review_id))
  let content = @fsx.read_file(root + "/wiki/synthesis/claims.md")
  for
    (sentence, state) in [
      ("Atlas is open.", "superseded"),
      ("Atlas is closed.", "approved"),
      ("Atlas uses copper.", "active"),
    ] {
    let header = parse_structured_claim(sentence).unwrap().header()
    assert_eq(find_claim_field(content, header, "- Status: `"), Some(state))
  }
  assert_eq(list_pending_reviews(root).length(), 0)
}

///|
test "lint recognizes pending summaries and resolved low confidence decisions" {
  for status in ["rejected", "pending", "superseded"] {
    let findings = review_queue_findings({
      "wiki/synthesis/claims.md": "### Atlas :: improves speed\n- Confidence: `low`\n- Status: `\{status}`\n",
      "wiki/reviews/pending.md": if status == "pending" {
        "- Claims:\n  - Atlas -> improves speed [low]\n"
      } else {
        ""
      },
    })
    assert_true(findings.is_empty())
  }
  assert_true(
    extract_structured_claims(
      "---\ntitle: Atlas is good\n---\n```\nAtlas is open.\n```\n> Atlas is open.",
    ).is_empty(),
  )
}

///|
async test "reimport preserves edits and counts unchanged raw bytes only once" {
  let root = @fs.tmpdir(prefix="book-replay-")
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let path = root + "/outside.md"
  let content = "# Intake\n\nMachine OCR is retained with its original photo locator.\n本次试点覆盖三家门店。\n"
  @fsx.write_to_file(path, content, create=0o644)
  let first = ingest_source(root, path)
  let notes = @fsx.read_file(first.page_path) + "\nMy notes\n"
  @fsx.write_to_file(first.page_path, notes)
  let again = ingest_source(root, path)
  assert_eq(again.page_path, first.page_path)
  assert_eq(again.raw_path, first.raw_path)
  assert_eq(again.related_pages, first.related_pages)
  assert_eq(@fsx.read_file(first.page_path), notes)
  assert_eq(list_pending_reviews(root).length(), 1)
  @fsx.write_to_file(path, content + "New edition\n")
  let next = ingest_source(root, path)
  assert_true(next.page_path != first.page_path)
  assert_true(next.raw_path != first.raw_path)
  assert_eq(@fsx.read_file(first.raw_path), content)
}

///|
async test "a returned claim has its own review and keeps both earlier decisions" {
  let root = @fs.tmpdir(prefix="book-return-")
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  for
    (month, word) in [
      ("April", "open"),
      ("July", "closed"),
      ("October", "open"),
      ("November", "open"),
    ] {
    let path = root + "/raw/" + month + ".md"
    @fsx.write_to_file(
      path,
      "# " + month + "\n\nAtlas is " + word + ".\n",
      create=0o644,
    )
    ignore(ingest_source(root, path))
    ignore(ingest_source(root, path))
    if month == "April" {
      @fsx.write_to_file(
        root + "/wiki/concepts/route.md",
        "# Route\n\nVisit Atlas today.\n",
        create=0o644,
      )
      ignore(
        passage_test_commit(root, {
          "operation": "cite",
          "source": "wiki/sources/april.md",
          "excerpt": "Atlas is open.",
          "target": "wiki/concepts/route.md",
          "sentence": "Visit Atlas today.",
          "owner": "local",
          "relation": "supports",
          "kind": "inference",
          "scope": "Weekday",
        }),
      )
      continue
    }
    let pending = list_pending_reviews(root)
    assert_eq(pending.length(), 1)
    let id = pending[0].review_id
    if month == "October" {
      let result = query_wiki(root, "Atlas")
      assert_true(
        query_wiki(root, "route").answer.contains("sources/october.md"),
      )
      assert_true(result.answer.contains("Reviewed · Atlas · closed"))
      assert_true(result.answer.contains("sources/october.md"))
      assert_true(result.answer.contains("sources/july.md"))
      assert_eq(result.excerpts.length(), 3)
      assert_true(query_wiki_page(root, "Atlas", 0).result.answer.contains(id))
      ignore(reject_review(root, id, reason="Different location"))
    } else {
      ignore(approve_review(root, id, reason=month + " terms"))
    }
  }
  let history = @fsx.read_file(root + "/wiki/reviews/approved.md")
  assert_eq(parse_review_blocks(history).length(), 3)
  assert_true(history.contains("Different location"))
  let register = @fsx.read_file(root + "/wiki/synthesis/claims.md")
  assert_eq(
    find_claim_field(register, "### Atlas :: open", "- Superseded by: `"),
    Some("_None_"),
  )
  assert_true(
    query_wiki(root, "Atlas").answer.contains("Reviewed · Atlas · open"),
  )
  assert_true(list_pending_reviews(root).is_empty())
}
