# Evidence review implementation plan

The [field observations](FIELD_REVIEW_2026_12_12.md) and [product proposal](EVIDENCE_REVIEW_PROPOSAL.md)
describe the starting point. The six phases below are implemented for one
local book. [Review a source change](PASSAGE_REVIEW.md) describes how to use
the result. Plain Markdown builds remain independent of a provider or catalog.

| Phase | Deliverable | Exit check |
| --- | --- | --- |
| 1. Stable evidence | Read-only bundle generation, strict declared review metadata, honest provenance, metadata preview | Repeated exports preserve authored bytes and revisions. Quoted approval stays inert. |
| 2. Claim integrity | Per-claim citations, compare against prior state, targeted review and bilingual candidate extraction | Independent properties survive approval. A conflict queues once. Bilingual notices do not crowd out claims. |
| 3. Verification | One validated watch decision, legacy adapter, explicit failure reason | Missing, invalid and failed checks remain distinguishable from no change. |
| 4. Passage dependencies | Book-local exact citations, edition comparison and reverse lookup | Direct and downstream uses are distinguishable. Ambiguity, stale inputs and missing coverage are visible. |
| 5. Reader and author workflow | Review, revise, keep, defer, external handoff and revisit from the local book | A scoped correction survives restart with rationale. Preserve private evidence and unrelated text. |
| 6. Qualification | Regression cases, operator documentation, native and browser checks, interface review | Replay the two-edition example, verify a second book in isolation, check generated interfaces and publish to main. |

## Implementation and verification · 12 December 2026

| Phase | Where to inspect | Result |
| --- | --- | --- |
| 1 | [Header parser](../internal/page_metadata/header.mbt), [bundle](../wiki/knowledge_bundle.mbt) | Closed, unambiguous headers only. Two exports produced byte-identical page records. Missing raw bindings stayed absent. |
| 2 | [Candidate rules](../wiki/claim_rules.mbt), [ingest and replay tests](../wiki/claim_rules_wbtest.mbt) | An open/closed decision retained the copper claim. A second import of a bilingual file reused the source page. Three candidates retained one reference each. Neither the OCR notice nor a quotation became a candidate. |
| 3 | [Watch parser](../wiki/standing_watch.mbt) | Three CLI submissions yielded a legacy no-change decision, an invalid check with reasons and a failed check. The latter two required review. |
| 4 | [Impact traversal](../wiki/passage_impact.mbt), [storage](../wiki/passage_store.mbt) | The refund fixture found two direct uses and one downstream lesson. Its navigation link stayed out. The lesson remained discoverable after checkout wording changed. |
| 5 | [Decisions](../wiki/passage_review.mbt), [reader](../ui/rabbita-book/main/passage_view.mbt), [regressions](../wiki/passage_review_wbtest.mbt) | A local correction preserved notes. Keep left the counter rule untouched. Deferral preserved evidence. Tests rejected stale or cross-book previews and verified exact owner return. |
| 6 | [HTTP tests](../internal/moonwiki/wiki_review_http_test.mbt), [reader tests](../ui/rabbita-book/main/passage_wbtest.mbt) | Native suite 1,169 passed. JavaScript suite 294 passed with the native collection fixture. Release build and ordinary book build passed. |

Each CLI preview, save and replay ran in its own process. Three citations,
one correction with confirmation, a keep and a deferral yielded seven events.
Replays added zero events. The served local application read back those seven
events and three current uses. A cross-site history request returned HTTP 403.
The built site contained neither private decision reason used in the check.
The JavaScript tests use a DOM harness. The live host check used HTTP.

To reproduce the suites, use the native collection test to supply the
reader fixture. Run from the repository root with the reader dependencies
installed.

```sh
export MOONBOOK_ARCHIVE_EVIDENCE="$(mktemp -d)"
export MOONBOOK_COLLECTION_WIRE="$MOONBOOK_ARCHIVE_EVIDENCE/collection.json"
moon test --target native --strip -j 2
moon -C ui/rabbita-book test --target js
moon -C ui/rabbita-book build --target js --release --frozen
```

Both modules were formatted and their generated interfaces checked. The
only interface additions are the internal metadata package and two UI types.
The wiki's public MoonBit interface is unchanged.

## What this establishes

The controlled example missed zero of the three explicitly recorded uses
and flagged zero unrelated links. These are fixture counts. No production
recall, time savings or adoption rate has been measured. Existing books
receive no bulk migration. Older ingest packets without a byte digest cannot
prove replay. Generated page metadata remains a declaration. Named acceptance,
scheduling, cross-book coordination and domain calculations retain their
existing owners.
