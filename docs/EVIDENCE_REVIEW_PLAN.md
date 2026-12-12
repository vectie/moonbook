# Evidence review implementation plan

The [field observations](FIELD_REVIEW_2026_12_12.md) and [product proposal](EVIDENCE_REVIEW_PROPOSAL.md)
describe the starting point. Work in dependency order on one local book.
Keep plain Markdown builds independent of a runtime, provider or catalog.

| Phase | Deliverable | Exit check |
| --- | --- | --- |
| 1. Stable evidence | Read-only bundle generation, strict declared review metadata, honest provenance, metadata preview | Repeated exports preserve authored bytes and revisions. Quoted approval stays inert. |
| 2. Claim integrity | Per-claim citations, compare against prior state, targeted review and bilingual candidate extraction | Independent properties survive approval. A conflict queues once. Bilingual notices do not crowd out claims. |
| 3. Verification | One validated watch decision, legacy adapter, explicit failure reason | Missing, invalid and failed checks remain distinguishable from no change. |
| 4. Passage dependencies | Book-local exact citations, edition comparison and reverse lookup | Direct and downstream uses are distinguishable. Ambiguity, stale inputs and missing coverage are visible. |
| 5. Reader and author workflow | Review, revise, keep, defer, external handoff and revisit from the local book | A scoped correction survives restart with rationale. Preserve private evidence and unrelated text. |
| 6. Qualification | Regression cases, operator documentation, native and browser checks, interface review | Replay the two-edition example, verify a second book in isolation, check generated interfaces and publish to main. |

Avoid unsolicited migrations. Leave scheduling, cross-book coordination, business
rules and named lesson adoption at their existing boundaries.
