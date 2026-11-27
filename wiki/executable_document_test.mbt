///|
fn executable_document(
  research_authority~ : String = "observe",
  source_digest~ : String = "sha256:7c83693394b7d8dfd98d8a3c7217cbddfa44e4b7ba5ef88c513d6da403e32f9c",
) -> @wiki.ExecutableDocument {
  {
    contract_id: "moonsuite.executable-document.v1",
    book_id: "selene-crater-service-rover",
    revision: "r1",
    declarations: [
      {
        declaration_id: "research-terrain",
        kind: "research",
        title: "Research terrain",
        statement: "Collect traceable terrain evidence.",
        executor_product: "moonbook",
        requires: [],
        acceptance_criteria: ["source digest is recorded"],
        requested_authority: research_authority,
      },
      {
        declaration_id: "validate-route",
        kind: "validation",
        title: "Validate route",
        statement: "Independently compute every candidate edge.",
        executor_product: "moonmoon",
        requires: ["research-terrain"],
        acceptance_criteria: ["every edge satisfies the declared slope limit"],
        requested_authority: "sandbox-execution",
      },
    ],
    execution_bindings: [
      {
        declaration_id: "research-terrain",
        operation: "query-evidence",
        input_contracts: ["moonbook.research-question.v1"],
        output_contracts: ["moonsuite.evidence-envelope.v1"],
        required_claim: "research-evidence",
        input_artifacts: ["books/robot/inputs/research-question.json"],
        timeout_ms: 120000,
      },
      {
        declaration_id: "validate-route",
        operation: "simulate-calibrated-recovery",
        input_contracts: ["moonsuite.robot-design.v1"],
        output_contracts: ["moonmoon.robot-mission-result.v1"],
        required_claim: "calibrated-digital-twin",
        input_artifacts: ["books/robot/inputs/robot-design.json"],
        timeout_ms: 120000,
      },
    ],
    source_digest,
    recorded_at: "2026-07-11T00:00:00Z",
  }
}

///|
test "executable document rejects non-canonical authority" {
  let document = executable_document(research_authority="digital-workspace")
  assert_true(
    document
    .quality_issues()
    .contains("requested_authority is not canonical: research-terrain"),
  )
}

///|
test "executable document requires a real sha256 source digest" {
  let document = executable_document(source_digest="reflection-r1")
  assert_true(
    document
    .quality_issues()
    .contains("source_digest must be a lowercase sha256 digest"),
  )
  assert_true(
    @wiki.executable_source_digest_is_valid(
      @wiki.executable_sha256("source declaration"),
    ),
  )
}

///|
test "executable document compiles deterministically" {
  let first = @wiki.compile_executable_document(executable_document())
  let second = @wiki.compile_executable_document(executable_document())
  assert_true(first == second)
  let text = first.stringify()
  assert_true(text.contains("flow-selene-crater-service-rover-r1"))
  assert_true(text.contains("work-research-terrain"))
  assert_true(text.contains("work-validate-route"))
  assert_true(text.contains("simulate-calibrated-recovery"))
  assert_true(text.contains("calibrated-digital-twin"))
}

///|
test "executable document rejects dependency leakage" {
  let document = executable_document()
  document.declarations[1].requires.push("unstated-secret-step")
  let issues = document.quality_issues()
  assert_true(
    issues.contains(
      "unknown declaration dependency unstated-secret-step for validate-route",
    ),
  )
}

///|
test "executable document rejects cycles" {
  let document = executable_document()
  document.declarations[0].requires.push("validate-route")
  assert_true(
    document
    .quality_issues()
    .contains("executable declarations contain a dependency cycle"),
  )
}
