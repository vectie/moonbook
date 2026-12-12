# Which evidence would change this answer?

MoonBook product review · 12 December 2026 · tested at `329eed4`

See [implementation and verification](QUESTION_TO_DECISION_PLAN.md) for
the subsequent changes. This document preserves the pre-change observations.

The [previous six phases](LIVING_BOOK_PLAN.md) made it possible to follow a
reopened claim, repair shared citations and recognize a repeated check. The
[field review](FIELD_REVIEW_2026_12_12.md) raised a more demanding question.
When someone reuses a conclusion, can they see **where it applies, which
assumption matters and what would change their decision**?

I tested this on fresh local books using the native CLI. The examples are
synthetic. The proposed reader experience below is a design, and the
observations describe the tested build. No installed books were changed.

## Start from the decision

A customer asks about an online order placed in June and returned in July.
April says 14 days. July says 30 days. Both say 14 days for store purchases.
Even a correctly approved July source leaves a question open. Which date
determines eligibility?

> **Can I promise this customer 30 days?**
>
> **Still open.** The two notices give different online windows. Neither
> says whether the order date or return date determines eligibility.
>
> **What would settle it** · Find the transition clause for earlier orders.
> If it uses order date, check the purchase date. If it uses return date,
> check the return date. Keep the 14-day store rule separate.
>
> **Where this matters** · Checkout tells every online customer 14 days.
> Compare that sentence with April and July before changing the script.

This is the smallest useful result for someone applying the book. A researcher
can open both passages. A teacher can reuse the June order as a counterexample
and ask which fact is missing. The same evidence supports the three
[reader views](READER_PROJECTIONS.md). A private reviewer explanation can
suggest what to investigate. Only separately selected, supported wording
belongs in the shareable answer.

## What actually happened

| Action | Observed on the CLI | Why it matters |
| --- | --- | --- |
| Cite April's online sentence from Checkout, then query `checkout` while July is pending | The only excerpt was the Checkout heading. There was no decision warning. Querying `store return window` surfaced the online challenge. | The practical instruction missed the change. Sharing a source page was enough to alert the unaffected channel. |
| Approve July with a reason mentioning orders placed from July | Online 30 days became approved. Online 14 days remained active. Store 14 days remained active. Checkout still had no decision context. | Approval establishes a reviewed statement. The policy boundary and the disposition of the earlier statement remain unknown. Retaining both can be correct for different periods. |
| Compare April with July explicitly using passage impact | One confirmed use was found. Both online and store statements appeared as suggestions. | MoonBook already has the link to Checkout. Today a reader must know which editions to compare. |
| Save `online return window` with only April and Checkout present | Both pages gained Query Signals. Both change flags in passage impact went from false to true. A check with the digest from before saving returned `mismatch` and queued review. | The watch accurately detected changed files. The save operation created the change without new policy evidence. |
| Save the same question twice in a separate copy | Two query files, two pending reviews with the same ID. Rejecting that ID resolved the second file and left the first pending under the same ID. | A reviewer cannot address a specific capture by ID. |
| Approve the saved query in the two-edition book | The overview and source pages received the generic introduction about the strongest matches. Both source backlinks pointed to `../queries/unknown.md`. Lint separately counted the two quotations inside the saved query as a contradiction. | Repeating evidence can create more maintenance work and a broken path back to the question. |
| Save a query with zero matches in an empty book | No pending review appeared. Keeper memory gained an insight saying no relevant pages were found. | A useful unanswered question has been filed as knowledge. |

## Where to simplify

```text
Today
  question → ranked excerpts + separate decision context
           → save → query page + Keeper memory + source annotations + review
                                          ↓
                        changed page hashes → recheck unchanged evidence

Proposed
  question → exact observations → optional private snapshot
                                  ↓ explicit choice
                     proposed answer or open question
                                  ↓ human review of scope and evidence
         scoped conclusion → affected instructions → check outcomes
                 ↑                                        │
                 └──────── new evidence or counterexample ┘
```

### 1. Make remembering a question cheap

Split [saving](../wiki/query.mbt#L374) from proposing an insight. Save the
question, ranked captures, decision references and revision hashes in one
place. Derive backlinks on demand. Leave source pages, instruction pages,
Keeper knowledge and review queues alone. Empty results can become open
questions if the reader chooses. Preserve old saved pages and provide an
explicit promotion path for callers that depend on the current behavior.

Remove [first-paragraph extraction](../wiki/query.mbt#L709) from promotion.
Ask for a specific conclusion with evidence, or let an agent propose one
for inspection. Bind a review to the selected capture and proposal revision.
Resolve the recorded page directly instead of [reparsing display text](../wiki/review.mbt#L373).
Keep generated quotation copies out of [independent contradiction counts](../wiki/lint.mbt#L386).

**Pass when** saving twice changes no source or target bytes, produces no
knowledge entries or new review work, and leaves the [watch baseline](../wiki/watch_receipts.mbt#L32)
unchanged. Two distinct proposed answers can be reviewed independently.
Each approved reference resolves to its exact capture. Previously saved
material remains readable.

### 2. Bring the change to the sentence

Keep the conservative [inverse check](../wiki/claim_rules.mbt#L122).
For a changed quantity, offer a candidate comparison using the same subject,
property, units and qualifiers. Let the reviewer choose replacement,
coexistence under different conditions or unresolved scope. Show which
condition comes from a quote and which is an assumption. A later import or
a shared unit alone cannot settle applicability.

Use the [existing impact traversal](../wiki/passage_impact.mbt#L54) to show
the precise Checkout sentence in [decision context](../wiki/claim_context.mbt#L27).
Distinguish an exact linked use from a page that mentions several policies.
Allow review to open the shared edit preview with both editions filled in.
The reviewer can leave the instruction open while awaiting a transition clause.

**Pass when** Checkout shows the pending online change and the affected
sentence. A store-only question receives no online warning on the strength
of a shared source alone. Test June, July, store purchases and unknown order
dates. An absent transition clause stays visible after approval.

### 3. Reuse one reviewed answer

Give the existing Search and inspection surfaces a short answer with its
applicability, exact citations, unresolved condition and next check. Derive
this from reviewed content and expose an optional dated copy for sharing.
Keep the plain lexical brief available. Reopening a capture should show
what was known then and what has since changed, without rewriting history.

An agent can compare editions, find candidate exceptions, draft a correction
and generate a counterexample from the same passages. A human selects the
scope, decides which claims stand and controls publication. Use the existing
[lesson review](REVIEWED_OUTCOME_LESSONS.md) if the example becomes guidance.
For a research book, substitute an assumption in a scenario for the return
window and show which conclusion would change if that assumption failed.

**Pass when** a reader can identify the missing evidence from Checkout,
follow both citations and recheck the answer after the transition clause
arrives. The earlier capture still shows the original uncertainty. A shared
copy includes the decision status and excludes private reasons.

## Replay and measure

Initialize a disposable book with `moonbook wiki init <root>`. Give each raw
file a heading matching its month, a blank line and these sentences on
separate lines.

| File | First sentence | Second sentence |
| --- | --- | --- |
| `raw/April.md` | The online return window is 14 days. | The store return window is 14 days. |
| `raw/July.md` | The online return window is 30 days. | The store return window is 14 days. |

Create `wiki/concepts/checkout.md` with heading `# Checkout`, a blank line
and “Tell online customers to return their purchases within 14 days.”
Ingest April. [Cite](PASSAGE_REVIEW.md) its first sentence against that
instruction as a local assertion supporting online orders.

- For the isolated save test, read `wiki watch-status <root>`, save with
  `wiki query <root> "online return window" --save` and compare both pages
  and the digest. Submit a [no-change check](WIKI_WORKFLOW.md#count-each-check-once)
  using the original digest. In a fresh copy save twice and list reviews.
- For the scope test, ingest July before saving a query. Query `checkout`
  and `store return window`. Use `wiki review list <root>` to select the
  July review, approve it and repeat the searches. Inspect the claims register,
  save the online query, inspect its review and check the promoted links
  after approval. Run `wiki lint <root>`.

Measure missed affected instructions and irrelevant warnings separately.
Count how many pages a save rewrites and how many reviews it creates.
For the next field test, time how long it takes a reader to state the
missing condition and open the decisive passage. The examples establish
specific failures. Their prevalence and time cost in installed books remain
unmeasured.
