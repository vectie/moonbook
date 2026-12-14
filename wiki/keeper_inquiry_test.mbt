///|
async test "experience belongs to one Book and evidence prefix, and cannot be accepted, forged or counted twice" {
  let root = @fs.realpath(@fs.tmpdir(prefix="keeper-inquiry-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(@wiki.init_workspace(root))
  let source = "raw/log.md"
  let path = root + "/" + source
  let book = @wiki.book_identity(root)
  let prior = @fs.read_file(root + "/keeper/MEMORY.md").text()
  let snapshot = "来访者在关闭前赶到了。"
  @fs.write_file(path, snapshot)
  let r = @wiki.recall_inquiry(root, source)
  guard r
    is { "memory": Null, "fresh": String(fresh), "sha256": String(hash), .. } &&
    fresh == snapshot else {
    fail("Unexpected memory")
  }
  let basis : Json = {
    "book_id": book,
    "source": source,
    "result_id": "observation-1",
    "parent": "",
    "extent": snapshot.length(),
    "sha256": hash,
    "route": "test-route",
    "analysis": {
      "verdict": "first",
      "reason": "before closing",
      "lesson": "check arrivals before changing hours",
      "quote": "关闭前",
      "outcome": "visits",
      "variables": [
        {
          "name": "time",
          "effect": "late",
          "contrast": "window",
          "importance": 7,
        },
        {
          "name": "location",
          "effect": "distance",
          "contrast": "unmeasured",
          "importance": 4,
        },
      ],
    },
  }
  assert_true(
    @wiki.consider_inquiry(root, basis.stringify())
    is { "context": { "个人记忆": Null, .. }, .. },
  )
  let input : Json = {
    "basis": basis,
    "reading": {
      "interest": "closing times",
      "quote": "关闭前",
      "verdict": "first",
      "reason": "before closing",
      "taste": "test small changes",
      "intuition": "try extending hours",
      "switch_if": "test if visitors arrive late",
      "adjustments": [1, 0],
      "choice": 1,
      "disposition": "wait",
      "action": "wait for late visitors",
      "hypothesis": "time matters",
      "refutation": "later does not help",
      "experiment": "later closing",
      "question": "Would this change attendance?",
    },
  }
  let raw = input.stringify()
  let result : @wiki.BookResult = @json.from_json({
    "result_id": "observation-1",
    "summary": "test",
    "requires_review": true,
    "notify_town": false,
    "memory_candidates": [],
    "artifacts": [
      book + "/" + source + "#" + hash,
      "keeper-inquiry:" + @wiki.executable_sha256(raw)[7:].to_owned(),
    ],
  })
  let receipt = @wiki.persist_result(root, result)
  let evidence = receipt.executable_event.evidence_id.unwrap()
  for
    bad in [
      raw + " ",
      raw.replace(old="time matters", new="different"),
      raw.replace(old=book, new="neighbour"),
    ] {
    try @wiki.remember_inquiry(root, evidence, bad) catch {
      _ => ()
    } noraise {
      _ => fail("Unbound reading")
    }
  }
  let first = @wiki.remember_inquiry(root, evidence, raw)
  assert_true(
    first is { "revisions": 1, "comparison": { "verdict": "first", .. }, .. },
  )
  assert_true(@wiki.remember_inquiry(root, evidence, raw) == first)
  assert_true(
    @wiki.recall_inquiry(root, source) is { "fresh": "", "prompt": "", .. },
  )
  @fs.write_file(path, snapshot + "\nNext scene", create_mode=CreateOrTruncate)
  assert_true(
    @wiki.recall_inquiry(root, source)
    is {
      "fresh": "Next scene",
      "prompt": String(p),
      "comparison_prompt": String(w),
      "memory": {
        "emotion": { "taste": "test small changes", .. },
        "decision": { "disposition": "wait", .. },
        ..
      },
      ..
    } &&
    !p.contains("关闭前") &&
    w.contains("关闭前") &&
    w.contains("location") &&
    !w.contains("test small changes") &&
    !p.contains("time matters") &&
    !p.contains("test small changes"),
  )
  assert_eq(@fs.read_file(root + "/keeper/MEMORY.md").text(), prior)
  @fs.write_file(path, "Replacement", create_mode=CreateOrTruncate)
  assert_true(
    @wiki.recall_inquiry(root, source)
    is { "memory": Null, "prompt": String(p), .. } &&
    !p.contains("time matters"),
  )
  try @wiki.remember_inquiry(root, evidence, raw) catch {
    _ => ()
  } noraise {
    _ => fail("Withdrawn source")
  }
  try @wiki.recall_inquiry(root, "raw/../keeper/MEMORY.md") catch {
    _ => ()
  } noraise {
    _ => fail("Shared memory")
  }
}
