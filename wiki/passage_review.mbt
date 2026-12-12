///|
fn passage_input(body : Json, key : String) -> String raise {
  let value = review_operator_text(body, key)
  if value.trim().is_empty() {
    raise ReviewOperatorFailure::Rejected(400, "Missing " + key)
  }
  value
}

///|
async fn new_passage(root : String, body : Json) -> PassageUse {
  let from = passage_input(body, "source")
  let to = passage_input(body, "target")
  if from == to {
    passage_problem("Choose two distinct maintained pages")
  }
  let source = passage_selection(root, body, from, "excerpt")
  let target = passage_selection(root, body, to, "sentence")
  let kind = passage_input(body, "kind")
  let relation = passage_input(body, "relation")
  let owner = passage_input(body, "owner")
  if !["assertion", "calculation", "inference", "assumption", "question"].contains(
      kind,
    ) ||
    !["supports", "contradicts", "assumes"].contains(relation) ||
    !["local", "external"].contains(owner) {
    passage_problem(
      "Choose a supported statement kind, relationship and editing owner",
    )
  }
  let scope = passage_input(body, "scope")
  let id = review_operator_digest(
    ToJson::to_json([
      book_identity(root),
      from,
      source.digest,
      source.offset.unwrap().to_string(),
      to,
      target.digest,
      target.offset.unwrap().to_string(),
      relation,
      kind,
      scope,
    ]).stringify(),
  )
  {
    id,
    source,
    target,
    kind,
    relation,
    owner,
    scope,
    action: "cite",
    reason: review_operator_text(body, "reason"),
    replacement: "",
    expected_return: "",
  }
}

///|
async fn confirm_passage(root : String, entry : PassageUse) -> PassageUse {
  let page = entry.target.page
  let text = query_page_text(root, page)
  if entry.expected_return == "" ||
    executable_sha256(text) != entry.expected_return {
    passage_problem(
      "Waiting for the exact proposed page revision from its owner",
    )
  }
  {
    ..entry,
    target: passage_anchor(
      page,
      text,
      entry.replacement,
      offset=entry.target.offset,
    ),
    action: "confirmed",
    expected_return: "",
    replacement: "",
  }
}

///|
async fn passage_choice(
  root : String,
  body : Json,
  previous : PassageUse,
  action : String,
) -> PassageUse {
  if action == "confirm" {
    return confirm_passage(root, previous)
  }
  let reason = passage_input(body, "reason")
  if action == "retire" {
    return {
      ..previous,
      reason,
      action: "retired",
      expected_return: "",
      replacement: "",
    }
  }
  if ["retired", "unresolved"].contains(previous.action) && action != "repair" {
    passage_problem(
      "Reattach this citation to current wording before using it.",
    )
  }
  if action == "defer" {
    return { ..previous, reason, action, expected_return: "", replacement: "", }
  }
  if previous.expected_return != "" {
    passage_problem("Confirm or defer the open proposal first")
  }
  if action == "repair" {
    let target = passage_selection(
      root,
      body,
      previous.target.page,
      "replacement",
    )
    let source = if review_operator_text(body, "new_excerpt") != "" {
      passage_selection(
        root,
        body,
        passage_input(body, "edition"),
        "new_excerpt",
      )
    } else {
      current_passage(
        previous.source,
        query_page_text(root, previous.source.page),
      )
    }
    if source.page == target.page {
      passage_problem("A target cannot cite itself")
    }
    return { ..previous, source, target, reason, action: "reattached", }
  }
  let current = query_page_text(root, previous.target.page)
  let target = current_passage(previous.target, current)
  if action == "outcome" {
    return { ..previous, target, reason, action, }
  }
  if !["keep", "revise", "propose"].contains(action) {
    passage_problem("Unknown passage decision")
  }
  let next = passage_input(body, "edition")
  if next == target.page {
    passage_problem("A target cannot cite itself")
  }
  let source = passage_selection(root, body, next, "new_excerpt")
  let mut replacement = ""
  let mut expected_return = ""
  if action == "revise" || action == "propose" {
    if action == "revise" &&
      (
        previous.owner != "local" ||
        target.page == "wiki/synthesis/claims.md" ||
        @page_metadata.declared_status(current) != "pending-review" ||
        ![
          "wiki/synthesis/", "wiki/concepts/", "wiki/entities/", "wiki/methods/",
        ].any(prefix => target.page.has_prefix(prefix))
      ) {
      passage_problem(
        "Use an owner proposal for external, reviewed, register or source pages",
      )
    }
    replacement = passage_input(body, "replacement")
    if replacement == target.excerpt {
      passage_problem("Use keep for unchanged wording")
    }
    let changed = replace_selected(current, target, replacement)
    if @utf8.encode(changed).length() > 2097152 ||
      @page_metadata.header_end(current) != @page_metadata.header_end(changed) {
      passage_problem(
        "Revision would change the header or exceed the maintained page limit",
      )
    }
    ignore(
      passage_anchor(target.page, changed, replacement, offset=target.offset),
    )
    expected_return = executable_sha256(changed)
  }
  { ..previous, source, target, reason, action, replacement, expected_return, }
}

///|
async fn passage_dispatch(root : String, body : Json) -> Json {
  let ledger = read_passages(root)
  let operation = passage_input(body, "operation")
  let entries = ledger.current()
  if operation == "history" {
    let id = review_operator_text(body, "id")
    return {
      "events": ledger.events.filter(e => id == "" || e.entry.id == id),
      "current": entries,
    }
  }
  if operation == "impact" {
    return passage_impact(root, ledger, body)
  }
  if operation == "metadata" {
    return passage_metadata_preview(root, body)
  }
  let expected = review_operator_text(body, "expected_digest")
  let keys = [
    "operation", "source", "target", "excerpt", "sentence", "kind", "relation", "owner",
    "scope", "reason", "id", "edition", "new_excerpt", "replacement", "excerpt_offset",
    "sentence_offset", "new_excerpt_offset", "replacement_offset",
  ]
  for entry in entries {
    let key = "peer_" + entry.id
    if review_operator_text(body, key) != "" {
      keys.push(key)
    }
  }
  let request_key = review_operator_digest(
    root +
    ToJson::to_json(keys.map(key => (key, review_operator_text(body, key)))).stringify(),
  )
  if expected != "" &&
    ledger.events.any(e => {
      e.token == expected && e.token.has_prefix(request_key)
    }) {
    return { "saved": true, "replayed": true, "current": entries }
  }
  let mut prior : PassageUse? = None
  let entry = if operation == "cite" {
    let item = new_passage(root, body)
    if entries.any(e => {
        e.id == item.id ||
        (
          e.source.page == item.source.page &&
          e.target.page == item.target.page &&
          e.source.digest == item.source.digest &&
          e.target.digest == item.target.digest &&
          e.scope == item.scope &&
          e.kind == item.kind &&
          e.relation == item.relation &&
          (e.source.offset is None || e.source.offset == item.source.offset) &&
          (e.target.offset is None || e.target.offset == item.target.offset)
        )
      }) {
      passage_problem("This citation already exists. Inspect its history.")
    }
    item
  } else {
    let id = passage_input(body, "id")
    guard entries.iter().find_first(e => e.id == id) is Some(previous) else {
      raise ReviewOperatorFailure::Rejected(
        404, "Unknown citation in this Book",
      )
    }
    prior = Some(previous)
    let base = if operation == "defer" {
      ledger
      .dependencies()
      .iter()
      .find_first(e => e.id == id)
      .unwrap_or(previous)
    } else {
      previous
    }
    passage_choice(root, body, base, operation)
  }
  let versions : Map[String, String] = Map([])
  if prior is Some(old) {
    versions[old.source.page] = executable_sha256(
      query_page_text(root, old.source.page),
    )
  }
  versions[entry.source.page] = if operation == "defer" ||
    operation == "retire" ||
    operation == "outcome" {
    executable_sha256(query_page_text(root, entry.source.page))
  } else {
    entry.source.revision
  }
  versions[entry.target.page] = if operation == "defer" || operation == "retire" {
    executable_sha256(query_page_text(root, entry.target.page))
  } else {
    entry.target.revision
  }
  let peers = passage_peers(root, entries, body, prior, entry, versions)
  let token = request_key +
    ":" +
    review_operator_digest(
      ToJson::to_json(ledger).stringify() +
      ToJson::to_json(entry).stringify() +
      ToJson::to_json(versions).stringify() +
      ToJson::to_json(peers).stringify(),
    )
  if expected.is_empty() {
    return {
      "prior": prior.map(p => ToJson::to_json(p)).unwrap_or(Json::null()),
      "preview": entry,
      "peers": peers,
      "expected_digest": token,
    }
  }
  if expected != token {
    passage_problem("Book, evidence or choice changed. Preview again.")
  }
  save_passage_event(root, ledger, entry, token, versions, peers)
  { "saved": true, "current": read_passages(root).current() }
}
