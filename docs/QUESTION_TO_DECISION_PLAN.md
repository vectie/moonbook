# From reading to a reviewed answer

The [refund experiment](MOONBOOK_QUESTION_TO_DECISION.md) at `329eed4`
sets the baseline. A question belongs to the reader. A claim belongs to
its evidence. Changing an instruction requires an explicit decision.

| Phase | Work | Pass condition |
| --- | --- | --- |
| 1. Remember | Separate a private capture from promotion. Share the search implementation and remove automatic copying. | Two saves leave both pages, watch baseline, memory and reviews unchanged. A miss remains a question. |
| 2. Propose | Choose evidence, conclusion, scope, uncertainty and next check. Bind the review to the exact proposal and capture. | Different proposals resolve independently. A stale capture cannot be silently promoted. Legacy queries remain readable. |
| 3. Compare | Pair compatible quantity changes, surface exact uses and let reviewers record scope explicitly. | Online 14 → 30 reaches Checkout without a store warning. Unknown dates stay open. Replacement is deliberate. |
| 4. Reuse | Show the decision at the point of reading. Connect capture, recheck, shared edits and a dated answer. | Inspect June, July, store and unknown cases. The earlier snapshot survives a change. Sharing omits private reasons. |
| 5. Qualify | Replay CLI and HTTP examples, check reader behavior, run both suites, review interfaces and publish. | Record evidence, residual limits and compatibility here. |

Keep the local Markdown book, review queue, passage ownership, watch digest
and named publication decisions. Avoid a new service or automatic promotion.

## How to use it

```text
Search → ranked excerpts + reviewer decisions → private snapshot
                                                   ↓
                              compare with current pages and decisions
                                                   ↓ explicit proposal
   original passages → selected evidence + scope + uncertainty + next check
                                                   ↓ local review
                  reviewed answer in Search ← overview and Keeper memory

new edition → compare claim → check cited instruction → preview shared edit
                    ↓
         retain both, replace one or leave applicability open
```

### A question at Checkout

1. Start with the [two-edition example](MOONBOOK_QUESTION_TO_DECISION.md#replay-and-measure).
   In the local reader, search for **checkout**. The decision card shows
   the cited instruction and both notices. Choose **Compare editions** to
   inspect the affected use and the other citations before making any edit.
2. Open the claim review. Approval by itself leaves the transition open.
   A private reason can describe the reviewer's thinking. It cannot supply
   a missing policy clause. Record a public condition only when justified.
3. Under **Saved questions**, choose **Save this result privately**.
   Choose April and July as evidence. Propose the conclusion that staff
   should check the transition clause before promising 30 days. Explain
   who is affected, what remains unknown and what to check. Preview and
   submit. Inspect the exact proposal and evidence before approving.
4. Search for the same question again. The reviewed answer appears beside
   the relevant claim decisions. Choose **Browse saved questions** to
   compare an earlier reading with the current book. A new reading can be
   saved separately. The old one keeps its original uncertainty.
5. To share a decision, save the desired reading, expand **Share the dated
   decision snapshot**, inspect the text and download it. This includes the
   capture time, public decisions, statuses and review references. New
   answers include their public title. Private search wording is omitted.
   The original lexical brief is still available separately.

| Case | What the reviewer needs |
| --- | --- |
| June order returned in July | A transition clause saying which date controls. A July publication date alone is insufficient. |
| July online order | Evidence that the new terms cover that order. |
| Store purchase | Its separate 14-day rule. A shared notice alone should not raise the online warning. |
| Missing date | Ask for the applicable date before promising a window. |

A person states the public applicability. MoonBook compares a single leading
quantity with one live candidate having the same subject, unit and remaining
qualifiers. Multiple candidates, different units and unrelated properties
do not trigger a proposed replacement. Search favors the best matching
subject when several policies share a notice. Broad questions may match
several subjects. Exact passage links can still miss unrecorded paraphrases.

## CLI and local API

`moonbook wiki query <root> "checkout" --save` prints the private capture
path. Its filename stem is the capture ID. Use
`moonbook wiki questions <root> <request.json>` or send JSON to
`POST /api/wiki/reviews/questions` on the local server.

| Operation | Input and result |
| --- | --- |
| `list` | Lists capture IDs, questions and times, newest first. |
| `save` | Supply `question` and optionally `page` as a zero-based decimal string. Returns `id` and `snapshot`. The reader sends the visible `brief` and `decisions` for comparison. |
| `recheck` | Supply `id`. Compare `snapshot.answer` with `now`, `changed` paths and `decisions_changed`. No capture is rewritten. |
| `propose` | Choose at least one path from `snapshot.revisions` and supply the fields below. |

```json
{
  "operation": "propose",
  "id": "<capture ID>",
  "citations": ["wiki/sources/april.md", "wiki/sources/july.md"],
  "conclusion": "Check the transition clause before promising 30 days.",
  "scope": "Online purchases spanning June and July",
  "uncertainty": "The notices do not say which date determines eligibility.",
  "next_check": "Find the clause for purchases made before the change."
}
```

Inspect the preview. Add its `expected_digest` to the same request to queue
the proposal. An exact retry returns the existing review ID. A different
proposal or capture gets its own ID. Use `wiki review approve` or
`wiki review reject` with that ID. The CLI and reader check the selected
page revisions and claim context again before approval. An approved answer
with changed evidence is labeled for rechecking. Search matches reviewed
questions case-insensitively and shows up to five reviewed answers.
When one already exists, supply `previous` and `relationship`.
[Revisit a decision](REVISITING_ANSWERS_PLAN.md) explains version history,
public wording, passage selection and the additional request types.

For a **quantity claim** with evidence of a transition, the following
example records coexistence. Use it only if the cited terms actually
establish these dates.

```sh
moonbook wiki review approve ./book "$review_id" --disposition coexist \
  --condition "14 days for June orders and 30 for July orders. Ask for the order date if unknown."
```

`replace` retires the one selected prior rule. Both resolved choices require
a condition. `unresolved` is the default. Optional `--reason` comes last.
External pages still require the [owner handoff](PASSAGE_REVIEW.md).

## Compatibility and limits

- **Changed save behavior.** Callers relying on automatic query notes,
  annotations, review, memory or maintenance writes should explicitly
  propose a conclusion. Existing Markdown notes, review history and older
  query signals remain in place. There is no bulk migration. Duplicate
  legacy review IDs require reconciliation before resolution.
- The local JSON files under `.moonbook/questions/` contain excerpts,
  links, decisions and revision hashes. They are private to the workspace
  and unencrypted. Keep them when moving the book. Operator review records
  can contain reasons. The standard static approved chapter omits the
  decision reason field. Proposals and public conditions may be rendered,
  so keep private details out of them. Review the downloaded text before
  sending it elsewhere.
- A recheck compares saved references, a fresh search and possible next-check
  matches in source pages. Different wording can still elude it. A reviewed
  answer is a local decision. Named lesson adoption and publication retain
  their separate requirements.

## Qualification · 12 December 2026

The [capture tests](../wiki/questions_wbtest.mbt) cover unchanged watch
baselines, zero-match saves, independent proposals and stale evidence.
The [scope tests](../wiki/claim_scope_wbtest.mbt) cover Checkout, store
searches, explicit coexistence and replacement, and a changed decision with
identical source files. The [reader tests](../ui/rabbita-book/main/question_wbtest.mbt)
cover snapshot comparison, stale previews, scope controls and the dated copy.

A live local HTTP run saved Checkout without changing its watch digest,
queued and approved an answer, then reopened the original capture. The
comparison reported a changed decision and zero changed captured pages.
The sample static build retained the reviewed conclusion and excluded a
unique private reason across generated files. These are temporary books
and automated reader tests. No production library was migrated or measured.

Final checks passed with 1,180 native tests, 302 reader tests including
38 asynchronous cases, the frozen release JavaScript build and a sample
book build. Both modules were formatted and their generated interfaces
inspected. The native approval API adds optional disposition and condition
arguments. The reader adds question panel state and messages.
