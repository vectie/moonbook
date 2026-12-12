///|
#derive(ToJson, FromJson)
priv struct WatchAttempt {
  key : String
  run : String
  input : String
  time : String
  decision : String
  baseline : String
  verification : String
}

///|
#derive(ToJson, FromJson)
priv struct WatchReceipt {
  attempt : WatchAttempt
  verified : Bool
  changed : Bool
  outcome : PersistResultOutcome
}

///|
#derive(ToJson, FromJson)
priv struct WatchLedger {
  schema : String
  book : String
  receipts : Array[WatchReceipt]
}

///|
/// Operational files must never invalidate the baseline for the next check.
async fn watch_baseline(root : String) -> String {
  let pages : Array[(String, String)] = []
  for path in collect_markdown_pages(root + "/wiki") {
    let page = relative_to_root(path, root)
    if !is_durable_knowledge_page(page) ||
      page.has_prefix("wiki/planning/") ||
      ["wiki/synthesis/observations.md", "wiki/synthesis/evidence.md"].contains(
        page,
      ) {
      continue
    }
    pages.push((page, executable_sha256(query_page_text(root, page))))
  }
  executable_sha256(ToJson::to_json(pages).stringify())
}

///|
async fn watch_ledger(root : String) -> WatchLedger {
  let path = root + "/.moonbook/watch/receipts.json"
  let blank : WatchLedger = {
    schema: "moonbook.watch-receipts.v1",
    book: book_identity(root),
    receipts: [],
  }
  if !@fs.exists(path) {
    return blank
  }
  if @fs.realpath(path) != path {
    fail("Watch receipts must be local to the Book")
  }
  let ledger : WatchLedger = @json.from_json(@json.parse(@fsx.read_file(path)))
  if ledger.schema != blank.schema || ledger.book != blank.book {
    fail("Watch receipt identity mismatch")
  }
  ledger
}

///|
/// Report the current local baseline and separate clocks for watch activity.
pub async fn watch_status(root : String) -> Json {
  let root = @fs.realpath(root)
  let ledger = watch_ledger(root)
  let mut attempted = Json::null()
  let mut verified = Json::null()
  let mut changed = Json::null()
  for row in ledger.receipts {
    attempted = ToJson::to_json(row.attempt)
    if row.verified {
      verified = attempted
    }
    if row.changed {
      changed = attempted
    }
  }
  {
    "schema": "moonbook.watch-status.v1",
    "book": ledger.book,
    "baseline_digest": watch_baseline(root),
    "checks": ledger.receipts.length(),
    "last_attempt": attempted,
    "last_verified": verified,
    "last_knowledge_change": changed,
  }
}

///|
fn watch_event(
  event : ExecutableBookEvent,
  attempt : WatchAttempt,
) -> ExecutableBookEvent {
  let accepted = attempt.decision == "update" && !event.requires_review
  {
    ..event,
    protocol: "moonbook.watch-event.v1",
    run_id: Some(attempt.run),
    accepted,
    event_type: if event.requires_review {
      "review_required"
    } else if accepted {
      "knowledge_accepted"
    } else {
      "watch_recorded"
    },
  }
}

///|
let watch_mutex : @async.Mutex = @async.Mutex()

///|
async fn persist_watch(
  root : String,
  result : BookResult,
  run : String,
  proof : ExecutableBookLifecycleProof?,
) -> PersistResultOutcome {
  let root = @fs.realpath(root)
  if run.trim().is_empty() {
    fail("A watch needs a producer run identifier")
  }
  watch_mutex.acquire()
  defer watch_mutex.release()
  let parent = root + "/.moonbook"
  let dir = parent + "/watch"
  for path in [parent, dir] {
    @fs.mkdir(path, permission=0o700, allow_exist=true)
    if @fs.realpath(path) != path {
      fail("Watch state must be local to the Book")
    }
  }
  write_if_missing(dir + "/.gitignore", "*\n")
  if @fs.exists(dir + "/lock") &&
    @fs.kind(dir + "/lock", follow_symlink=false) != Regular {
    fail("Invalid watch lock")
  }
  let lock = @fs.open(
    dir + "/lock",
    mode=@fs.ReadWrite,
    create_mode=@fs.OpenOrCreate,
    permission=0o600,
  )
  defer lock.close()
  lock.lock(@fs.Exclusive)
  let ledger = watch_ledger(root)
  let key = review_operator_digest(
    ToJson::to_json([ledger.book, run]).stringify(),
  )
  let input = executable_sha256(ToJson::to_json((result, proof)).stringify())
  for receipt in ledger.receipts {
    if receipt.attempt.key == key {
      if receipt.attempt.input != input {
        fail(
          "Watch run already recorded with different input. Reconcile it or supply a new run_id.",
        )
      }
      return receipt.outcome
    }
  }
  let baseline = watch_baseline(root)
  let check = parse_watch_decision(result.summary)
  let verification = if !executable_source_digest_is_valid(check.baseline) {
    "unverified"
  } else if baseline == check.baseline {
    "matched"
  } else {
    "mismatch"
  }
  let attempt : WatchAttempt = {
    key,
    run,
    input,
    baseline,
    verification,
    time: @async.now().to_string(),
    decision: check.decision,
  }
  let normalized = require_watch_review({
    ..result,
    requires_review: result.requires_review || verification == "mismatch",
    result_id: if run == result.result_id {
      result.result_id
    } else {
      result.result_id + "-" + key
    },
  })
  let outcome = if check.decision == "no_change" && !normalized.requires_review {
    record_unchanged_watch(root, normalized, proof, attempt)
  } else {
    persist_book_result(root, normalized, proof, Some(attempt))
  }
  let verified = verification == "matched" &&
    !outcome.review_queued &&
    ["no_change", "update"].contains(check.decision)
  let changed = check.decision == "update" &&
    !outcome.review_queued &&
    watch_baseline(root) != baseline
  ledger.receipts.push({ attempt, verified, changed, outcome, })
  replace_local_text(
    dir + "/receipts.json",
    ToJson::to_json(ledger).stringify(),
  )
  outcome
}

///|
/// A check with no change needs no claim promotion, synthesis refresh or
/// keeper work. Keep the original summary and a single observed record.
async fn record_unchanged_watch(
  root : String,
  result : BookResult,
  proof : ExecutableBookLifecycleProof?,
  attempt : WatchAttempt,
) -> PersistResultOutcome {
  let workspace = workspace_paths(root)
  let watch = Some(attempt)
  let history = append_standing_watch_history(workspace, result, watch~)
  let evidence_id = append_result_evidence(workspace, result, watch~)
  let page = ensure_observations_page(workspace)
  let path = workspace.wiki_dir + "/" + page
  let observations = append_section_block(
    @fsx.read_file(path),
    "## Results",
    persisted_result_block(result),
  )
  @fsx.write_to_file(path, observations, create=0o644)
  let event = watch_event(
    result.to_executable_book_event(
      book_id=book_identity(root),
      evidence_id=Some(evidence_id),
      lifecycle_proof=proof,
    ),
    attempt,
  )
  let (executable_event_path, latest_executable_event_path) = write_executable_book_event(
    workspace, event,
  )
  {
    log_path: workspace.wiki_dir + "/log.md",
    updated_pages: [history, evidence_relative_page(), page],
    review_queued: false,
    notify_town: result.notify_town,
    evidence_id,
    executable_event_path,
    latest_executable_event_path,
    executable_event: event,
  }
}
