///|
async test "only a local pending forecast can ground a private research experience" {
  let root = @fs.realpath(@fs.tmpdir(prefix="keeper-feedback-"))
  defer @fs.rmdir(root, recursive=true)
  ignore(@wiki.init_workspace(root))
  let book = @wiki.book_identity(root)
  let source = "raw/log.md"
  let text = "原记录"
  @fs.write_file(root + "/" + source, text)
  let hash = @wiki.executable_sha256(text)[7:].to_owned()
  let result : @wiki.BookResult = @json.from_json({
    "result_id": "forecast-1",
    "summary": "test",
    "requires_review": true,
    "notify_town": false,
    "memory_candidates": [],
    "artifacts": ["forecast:" + hash],
  })
  let event = @wiki.persist_result(root, result).executable_event
  let batch : Json = {
    "contract": "moonbook.research.v1",
    "book_id": book,
    "study": "study-1",
    "route": hash,
    "source": source,
    "extent": text.length(),
    "prefix": hash,
    "records": [
      {
        "result": "forecast-1",
        "evidence": event.evidence_id.unwrap(),
        "forecast": hash,
        "pairs": 16,
        "variant": 9,
        "control": 2,
        "contrast": "同条件实验",
        "discovery": hash,
        "check": {
          "ticket": hash,
          "correct": false,
          "baseline": "R1-1",
          "loss": 1,
        },
      },
    ],
  }
  let raw = batch.stringify()
  for
    bad in [
      raw.replace(old="forecast-1", new="unknown"),
      raw.replace(old=book, new="other-owner"),
      raw.replace(old="R1-1", new=""),
      raw.replace(old=hash, new="wrong"),
    ] {
    try @wiki.remember_research(root, bad) catch {
      _ => ()
    } noraise {
      _ => fail("Unbound feedback")
    }
  }
  let summary = @wiki.remember_research(root, raw)
  assert_true(summary is { "studies": 1, "loss": 1, "reward": 1, .. })
  assert_true(@wiki.remember_research(root, raw) == summary)
  for
    bad in [
      raw.replace(old="同条件实验", new="改判"),
      raw.replace(old="study-1", new="study-2"),
    ] {
    try @wiki.remember_research(root, bad) catch {
      _ => ()
    } noraise {
      _ => fail("Replay changed history")
    }
  }
  @fs.write_file(
    root + "/" + source,
    text + "\n新记录",
    create_mode=CreateOrTruncate,
  )
  guard @wiki.recall_inquiry(root, source)
    is {
      "prompt": String(x),
      "comparison_prompt": String(w),
      "research": recalled,
      "memory": Null,
      ..
    } else {
    fail("Cold recall")
  }
  assert_true(recalled == summary)
  assert_false(x.contains("同条件实验"))
  assert_true(w.contains("同条件实验"))
  assert_false(w.contains("loss") || w.contains("退步") || w.contains(hash))
  @fs.write_file(
    root + "/" + source,
    "其他记录",
    create_mode=CreateOrTruncate,
  )
  assert_true(@wiki.recall_inquiry(root, source) is { "research": Null, .. })
}
