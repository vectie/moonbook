///|
fn watch_fixture(run : String, decision : String, baseline : String) -> Json {
  {
    "task_id": "standing-watch-demo",
    "run_id": run,
    "summary": "standing_goal_decision: \{decision}\ndelta_score: 0\nnew_source_count: 0\nnext_check_hint: normal\nbaseline_digest: \{baseline}",
    "artifacts": [],
    "memory_candidates": [],
    "requires_review": false,
    "notify_town": false,
  }
}

///|
async test "one watch receipt per run, distinct attempts and no accepted evidence on retries" {
  let root = @fs.realpath(@fs.tmpdir(prefix="watch-receipt-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let baseline = watch_baseline(root)
  let first = watch_fixture("first", "no_change", baseline)
  let a = persist_result_payload(root, first)
  let original = @fsx.read_file(root + "/wiki/synthesis/evidence.md")
  let retry = persist_result_payload(root, first)
  assert_eq(ToJson::to_json(a), ToJson::to_json(retry))
  assert_false(a.executable_event.accepted)
  assert_eq(a.executable_event.event_type, "watch_recorded")
  assert_true(original.contains("- Status: `observed`"))
  assert_eq(@fsx.read_file(root + "/wiki/synthesis/evidence.md"), original)
  assert_eq(watch_baseline(root), baseline)
  let conflict = try {
    ignore(
      persist_result_payload(root, watch_fixture("first", "failed", baseline)),
    )
    false
  } catch {
    _ => true
  }
  assert_true(conflict)
  assert_true(
    watch_status(root)
    is {
      "last_verified": { "run": String("first"), .. },
      "last_knowledge_change": Null,
      ..
    },
  )
  assert_eq(watch_ledger(root).receipts.length(), 1)
  let second = persist_result_payload(
    root,
    watch_fixture("second", "no_change", baseline),
  )
  assert_true(a.evidence_id != second.evidence_id)
  let update = watch_fixture("update", "update", baseline)
  guard update is Object(fields) else { fail("Expected payload") }
  fields["memory_candidates"] = [
    {
      "kind": "concept",
      "title": "Atlas coverage",
      "detail": "Revised hours",
      "durable": true,
      "target_page": "concepts/atlas-coverage.md",
    },
  ]
  let written = persist_result_payload(root, update)
  assert_false(written.review_queued)
  assert_true(
    watch_status(root)
    is { "last_knowledge_change": { "run": String("update"), .. }, .. },
  )
  let baseline = watch_baseline(root)
  let failed = persist_result_payload(
    root,
    watch_fixture("third", "failed", baseline),
  )
  assert_true(failed.review_queued)
  assert_true(
    watch_status(root)
    is {
      "last_attempt": { "run": String("third"), .. },
      "last_verified": { "run": String("update"), .. },
      ..
    },
  )
  let stale = persist_result_payload(
    root,
    watch_fixture("fourth", "no_change", executable_sha256("unrelated")),
  )
  assert_true(stale.review_queued)
  assert_false(stale.executable_event.accepted)
  assert_true(
    watch_status(root)
    is {
      "last_attempt": { "verification": String("mismatch"), .. },
      "last_verified": { "run": String("update"), .. },
      ..
    },
  )
}
