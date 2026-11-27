///|
fn test_record_ref(id : String) -> @bookkeeper.VersionedRecordReference {
  { record_id: id, record_version: "1", record_digest: "sha256:\{id}", }
}

///|
fn test_evidence(id : String) -> @bookkeeper.VersionedEvidenceReference {
  {
    reference_id: id,
    reference_version: "1",
    digest: "sha256:\{id}",
    provenance_ref: "fixture://\{id}",
  }
}

///|
fn test_record(
  stage : @bookkeeper_store.BookkeeperStage,
  id : String,
  links : Array[@bookkeeper.VersionedRecordReference],
  source_product~ : String = "fixture",
) -> @bookkeeper_store.DurableBookkeeperRecord {
  let payload_contract = match stage {
    DeliverableAcceptance | CapabilityProposal =>
      @bookkeeper.bookkeeper_contract_version()
    OutcomeBinding | ThreeGapFinding | MoonCodeWorkOrder =>
      @bookkeeper.three_gap_contract_version()
    MoonCodeResult | Evaluation | Adoption =>
      @bookkeeper.capability_adoption_contract_version()
    ThreeGapReview | CapabilityReview =>
      @bookkeeper_store.bookkeeper_store_contract_version()
  }
  let payload : Json = { "contract_version": payload_contract, "fixture": id }
  {
    contract_version: @bookkeeper_store.bookkeeper_store_contract_version(),
    record: {
      record_id: id,
      record_version: "1",
      record_digest: @bookkeeper_store.bookkeeper_payload_digest(payload),
    },
    stage,
    subject: None,
    links,
    title: "Fixture \{id}",
    summary: "Replayable fixture record \{id}",
    owner_route: "owner://fixture",
    status: "awaiting review",
    evidence_refs: [test_evidence("evidence-\{id}")],
    issue_refs: [],
    requires_human_review: stage.is_reviewable(),
    next_action: "continue governed loop",
    source_product,
    recorded_at: 100,
    payload,
    side_effects_applied: false,
  }
}

///|
fn test_review(
  record : @bookkeeper_store.DurableBookkeeperRecord,
  id : String,
  reviewer_kind~ : @bookkeeper.ReviewerKind = @bookkeeper.Human,
) -> @bookkeeper_store.GovernedReviewMutation {
  {
    contract_version: @bookkeeper_store.bookkeeper_store_contract_version(),
    mutation: test_record_ref("mutation-\{id}"),
    receipt: test_record_ref("receipt-\{id}"),
    stage: record.stage,
    subject: record.record,
    requested: @bookkeeper.Accept,
    reviewer_kind,
    reviewer: {
      grant: test_record_ref("grant-human-reviewer"),
      reviewer_id: "human-reviewer",
      authority_ref: "authority://human-reviewer",
      authorized: true,
      evidence_refs: [record.evidence_refs[0].reference_id],
    },
    evidence_refs: record.evidence_refs,
    summary: "Governed fixture review",
    decided_at: 101,
  }
}

///|
async fn install_test_reviewer(root : String) -> Unit {
  ignore(
    @bookkeeper_store.install_bookkeeper_authority_grant(root, {
      contract_version: @bookkeeper_store.bookkeeper_store_contract_version(),
      grant: test_record_ref("grant-human-reviewer"),
      reviewer_id: "human-reviewer",
      reviewer_kind: @bookkeeper.Human,
      authority_ref: "authority://human-reviewer",
      evidence_refs: ["evidence-deliverable-1"],
      active: true,
      granted_at: 99,
    }),
  )
}

///|
async test "durable Bookkeeper replay preserves exact reviews and projections" {
  let root = "/tmp/moonbook-bookkeeper-store-\{@async.now().to_int()}"
  let deliverable = test_record(DeliverableAcceptance, "deliverable-1", [])
  install_test_reviewer(root)
  let first = @bookkeeper_store.persist_bookkeeper_record(root, deliverable)
  inspect(first.accepted, content="true")
  inspect(first.idempotent, content="false")
  let duplicate = @bookkeeper_store.persist_bookkeeper_record(root, deliverable)
  inspect(duplicate.accepted, content="true")
  inspect(duplicate.idempotent, content="true")

  let nonhuman = @bookkeeper_store.apply_governed_review(
    root,
    test_review(deliverable, "nonhuman", reviewer_kind=@bookkeeper.Agent),
  )
  inspect(nonhuman.accepted, content="false")
  assert_true(nonhuman.review.unwrap().disposition == @bookkeeper.Revise)

  let reviewed = @bookkeeper_store.apply_governed_review(
    root,
    test_review(deliverable, "deliverable"),
  )
  inspect(reviewed.accepted, content="true")
  inspect(reviewed.review.unwrap().review_complete, content="true")

  let outcome = test_record(OutcomeBinding, "outcome-1", [deliverable.record])
  let outcome_result = @bookkeeper_store.persist_bookkeeper_record(
    root, outcome,
  )
  inspect(outcome_result.accepted, content="true")

  let envelope : @bookkeeper_store.BookkeeperTransportEnvelope = {
    contract_version: @bookkeeper_store.bookkeeper_transport_contract_version(),
    envelope: test_record_ref("envelope-1"),
    direction: Egress,
    source_product: "moonbook",
    destination_product: "moonflow",
    message_kind: "bookkeeper.outcome",
    subject: outcome.record,
    links: [deliverable.record],
    evidence_refs: outcome.evidence_refs,
    authority_ref: "authority://handoff",
    recorded_at: 102,
    payload: outcome.payload,
    external_activation_allowed: false,
    side_effects_applied: false,
  }
  let handed_off = @bookkeeper_store.persist_transport_envelope(root, envelope)
  inspect(handed_off.accepted, content="true")

  let replayed = @bookkeeper_store.replay_bookkeeper_store(root)
  inspect(replayed.records.length(), content="2")
  inspect(replayed.reviews.length(), content="1")
  inspect(replayed.envelopes.length(), content="1")
  inspect(replayed.replay_issues.length(), content="0")
  let ui = @bookkeeper_store.project_bookkeeper_ui_state(root, replayed)
  inspect(ui.deliverable_acceptance.length(), content="1")
  inspect(ui.deliverable_acceptance[0].status, content="accepted")
  inspect(ui.outcome_binding.length(), content="1")
  assert_true(@fsx.exists(@bookkeeper_store.bookkeeper_snapshot_path(root)))
  assert_true(@fsx.exists(@bookkeeper_store.bookkeeper_ui_state_path(root)))
}

///|
async test "transport envelopes never carry external activation authority" {
  let root = "/tmp/moonbook-bookkeeper-envelope-\{@async.now().to_int()}"
  let deliverable = test_record(
    DeliverableAcceptance,
    "deliverable-activation",
    [],
  )
  ignore(@bookkeeper_store.persist_bookkeeper_record(root, deliverable))
  let envelope : @bookkeeper_store.BookkeeperTransportEnvelope = {
    contract_version: @bookkeeper_store.bookkeeper_transport_contract_version(),
    envelope: test_record_ref("envelope-activation"),
    direction: Egress,
    source_product: "moonbook",
    destination_product: "moonflow",
    message_kind: "bookkeeper.receipt",
    subject: deliverable.record,
    links: [],
    evidence_refs: deliverable.evidence_refs,
    authority_ref: "authority://handoff",
    recorded_at: 102,
    payload: deliverable.payload,
    external_activation_allowed: true,
    side_effects_applied: false,
  }
  let result = @bookkeeper_store.persist_transport_envelope(root, envelope)
  inspect(result.accepted, content="false")
  assert_true(
    result.issues.any(fn(issue) { issue.contains("external activation") }),
  )
}

///|
async test "HTTP-style review payload cannot self-assert reviewer authority" {
  let root = "/tmp/moonbook-bookkeeper-authority-\{@async.now().to_int()}"
  let deliverable = test_record(
    DeliverableAcceptance,
    "deliverable-untrusted",
    [],
  )
  ignore(@bookkeeper_store.persist_bookkeeper_record(root, deliverable))
  let result = @bookkeeper_store.apply_governed_review(
    root,
    test_review(deliverable, "untrusted-human"),
  )
  inspect(result.accepted, content="false")
  assert_true(
    result.issues.any(fn(issue) { issue.contains("authority grant") }),
  )
  assert_true(result.review.unwrap().disposition == @bookkeeper.Revise)
}

///|
async test "exact governed acceptance returns the durable receipt and rechecks current authority" {
  let root = "/tmp/moonbook-bookkeeper-exact-acceptance-\{@async.now().to_int()}"
  let deliverable = test_record(DeliverableAcceptance, "deliverable-1", [])
  install_test_reviewer(root)
  assert_true(
    @bookkeeper_store.persist_bookkeeper_record(root, deliverable).accepted,
  )
  let reviewed = @bookkeeper_store.apply_governed_review(
    root,
    test_review(deliverable, "exact-acceptance"),
  )
  assert_true(reviewed.accepted)
  match
    @bookkeeper_store.load_exact_governed_acceptance(root, deliverable.record) {
    Ok(receipt) => assert_eq(receipt, reviewed.review.unwrap())
    Err(issue) => fail("expected exact governed acceptance: \{issue}")
  }

  ignore(
    @bookkeeper_store.install_bookkeeper_authority_grant(root, {
      contract_version: @bookkeeper_store.bookkeeper_store_contract_version(),
      grant: test_record_ref("grant-human-reviewer-revoked"),
      reviewer_id: "human-reviewer",
      reviewer_kind: Human,
      authority_ref: "authority://human-reviewer",
      evidence_refs: ["evidence-deliverable-1"],
      active: false,
      granted_at: 102,
    }),
  )
  match
    @bookkeeper_store.load_exact_governed_acceptance(root, deliverable.record) {
    Ok(_) => fail("revoked reviewer authority must fail closed")
    Err(issue) => assert_true(issue.contains("authority is not current"))
  }
}

///|
async test "exact governed acceptance rejects ambiguous receipts" {
  let root = "/tmp/moonbook-bookkeeper-ambiguous-acceptance-\{@async.now().to_int()}"
  let deliverable = test_record(DeliverableAcceptance, "deliverable-1", [])
  install_test_reviewer(root)
  assert_true(
    @bookkeeper_store.persist_bookkeeper_record(root, deliverable).accepted,
  )
  assert_true(
    @bookkeeper_store.apply_governed_review(
      root,
      test_review(deliverable, "acceptance-one"),
    ).accepted,
  )
  assert_true(
    @bookkeeper_store.apply_governed_review(
      root,
      test_review(deliverable, "acceptance-two"),
    ).accepted,
  )
  match
    @bookkeeper_store.load_exact_governed_acceptance(root, deliverable.record) {
    Ok(_) => fail("ambiguous governed acceptances must fail closed")
    Err(issue) => assert_true(issue.contains("ambiguous"))
  }
}

///|
async test "exact governed acceptance rejects a replay with any issue" {
  let root = "/tmp/moonbook-bookkeeper-unsafe-replay-\{@async.now().to_int()}"
  let journal = @pathx.join(root, ".moonbook/bookkeeper/journal")
  @fsx.make_directory(journal, recursive=true, exists_ok=true)
  @fsx.write_to_file(
    @pathx.join(journal, "unreadable.json"),
    "not-json",
    create=0o644,
  )
  match
    @bookkeeper_store.load_exact_governed_acceptance(
      root,
      test_record_ref("deliverable-1"),
    ) {
    Ok(_) => fail("a Bookkeeper replay issue must fail closed")
    Err(issue) => assert_true(issue.contains("replay has issues"))
  }
}
