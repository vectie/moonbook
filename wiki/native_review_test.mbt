///|
async test "native readback observes existing manual approve and reject without migration or acceptance" {
  for action in ["approved", "rejected"] {
    let root = @fs.realpath(@fs.tmpdir(prefix="moonbook-native-human-review-"))
    ignore(@wiki.init_workspace(root))
    let result : @wiki.BookResult = @json.from_json({
      "result_id": "human-reviewed-result",
      "summary": "Engineering result remains subject to original-task acceptance.",
      "artifacts": ["wiki/CODE_PATCH.md", "wiki/TEST_RESULTS.md"],
      "memory_candidates": [],
      "requires_review": true,
      "notify_town": true,
    })
    let work_id = "native-human-review-\{action}"
    let request_digest = @wiki.executable_sha256("frozen-request")[7:].to_owned()
    let payload_digest = @wiki.executable_sha256(
      ToJson::to_json(result).stringify(),
    )[7:].to_owned()
    let payload : Json = {
      "book_result": ToJson::to_json(result),
      "native_import": {
        "contract": "moontown.wenyu.import.v1",
        "work_id": work_id,
        "request_digest": request_digest,
        "payload_digest": payload_digest,
      },
    }
    let receipt = @wiki.persist_result_payload(root, payload)
    let key = @wiki.executable_sha256(work_id)[7:].to_owned()
    let review_id = "result-review-native-wenyu-\{key}"
    let observed = @wiki.native_review_status(
      root,
      work_id,
      request_digest,
      payload_digest,
      result.result_id,
    )
    guard observed is Object(pending) else {
      fail("expected typed review object")
    }
    assert_eq(pending["status"], ToJson::to_json("pending"))
    if action == "approved" {
      ignore(@wiki.approve_review(root, review_id))
    } else {
      ignore(@wiki.reject_review(root, review_id))
    }
    let paths = [
      "wiki/reviews/pending.md",
      "wiki/reviews/approved.md",
      "wiki/synthesis/evidence.md",
      "wiki/log.md",
      "events/latest.json",
      ".moonbook/native-wenyu-imports/\{key}.intent.json",
      ".moonbook/native-wenyu-imports/\{key}.receipt.json",
    ]
    let before : Array[String] = []
    for path in paths {
      before.push(@fsx.read_file(root + "/" + path))
    }
    let readback = @wiki.native_review_status(
      root,
      work_id,
      request_digest,
      payload_digest,
      result.result_id,
    )
    guard readback is Object(fields) else {
      fail("expected typed review object")
    }
    assert_eq(fields["status"], ToJson::to_json(action))
    assert_eq(fields["review_id"], ToJson::to_json(review_id))
    assert_eq(fields["evidence_id"], ToJson::to_json(receipt.evidence_id))
    assert_eq(
      fields["original_task_acceptance"],
      ToJson::to_json("unevaluated"),
    )
    guard fields["resolution_timestamp"] is String(timestamp) else {
      fail("expected saved resolution timestamp")
    }
    assert_true(!timestamp.is_empty())
    assert_eq(
      ToJson::to_json(@wiki.persist_result_payload(root, payload)),
      ToJson::to_json(receipt),
    )
    assert_true(!receipt.executable_event.accepted)
    assert_eq(
      @wiki.native_review_status(
        root,
        work_id,
        request_digest,
        payload_digest,
        result.result_id,
      ),
      readback,
    )
    for index in 0..<paths.length() {
      assert_eq(@fsx.read_file(root + "/" + paths[index]), before[index])
    }
  }
}
