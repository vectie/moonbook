# Can I still use this instruction?

MoonBook product review · 12 December 2026 · tested at `08d8718`

The [first six phases](EVIDENCE_REVIEW_PLAN.md) made a correction traceable
when the author had already selected the right passages. The next test starts
one step earlier. **Can a reader discover that an instruction they rely on
may be wrong, without knowing which source changed or which review to open?**

This records the baseline before the [six implementation phases](LIVING_BOOK_PLAN.md).
The observations and proposed changes below refer to that revision.
The examples use synthetic files. No installed collection was migrated or measured.

## What the reader should see

Imagine that a handbook tells staff to visit Atlas. April's notice says
open, July's says closed, and an October notice says open again. A reviewer
approved July's correction. October has yet to be assessed.

> **Can I visit Atlas?**
>
> **Check before visiting.** July's closure is the last reviewed decision.
> October reports reopening. Its effective date and applicability to this
> location still need confirmation.
>
> **Where it matters** · Route guide, “Visit Atlas today.”
>
> **Check the evidence** · July notice · October notice · July decision
>
> **Review this instruction** · Compare the two passages

This example assumes a confirmed link to the route guide. For an unlinked
book, show suggested matches separately. When there is no trustworthy
decision, say what is missing. An import date alone cannot settle a dispute.

## Four failures worth fixing

| Test on the shipped CLI | Observed result | Consequence |
| --- | --- | --- |
| Ingest April open, approve July closed, ingest October open | Two fresh books both kept closed approved, counted two references on the superseded open claim and queued zero reviews. In the clean book, `wiki query <root> Atlas` returned the register, July and April. The register excerpt was a claim ID. | The reader sees conflicting words and misses the evidence most worth checking. |
| Compare April and July immediately after ingestion, then cite “Atlas is open.” | Impact reported zero explicit uses despite the register's source link. The exact sentence was rejected. Ingest had placed it in the header, summary and extract. Including the Summary heading made it unique. | A normal import makes the simplest quotation awkward to cite. The user must reconnect evidence already collected during ingestion. |
| Attach April and October to “Visit Atlas today.”, then revise through April | The April use was confirmed against the replacement. The October use still pointed at the removed sentence. Impact correctly reported a changed target. Trying to keep that second use failed because the old wording was gone. | A valid correction leaves another citation without an obvious repair path. |
| Submit the identical no-change watch result twice with one result ID | One history heading, two distinct accepted evidence records. Each response emitted `knowledge_accepted`. A syntactically valid all-zero reported digest also passed without a local comparison. | A retry can inflate evidence counts. Consumers cannot infer a verified baseline or new facts from the event label. |

These are controlled counterexamples. The watch event is a local persistence
result. It does not establish named approval or show how often a downstream
consumer misreads it.

## Where the connections break

```text
raw edition → source page → claim register → review decision
                  │                │                │
                  │                └─ historical wording can hide new evidence
                  ├─ lexical search → ranked excerpts without decision context
                  └─ manual citation → one use → edit one target
                                           └─ other citations can lose the target

watch result → history + observations + evidence + event
                         └─ a retry can create another evidence ID
```

There are three different identities to retain. A **source edition** says
what was observed. A **claim** says what is asserted, about whom, where and
when. A **use** says which version of an instruction relies on that evidence.
A new observation can repeat an old sentence. A single instruction can rely
on several observations. The relationships need to survive both changes.

## Build in this order

### 1. Reopen a disputed answer and show it where people read

Start with [claim review selection](../wiki/claim_rules.mbt#L151),
[review identity](../wiki/ingest_semantics.mbt#L210) and
[query excerpts](../wiki/query.mbt#L260). The existing heading check exits
before considering the status of a historical claim. The review ID also
omits the incoming edition.

- Distinguish replay of the same edition from genuinely new evidence for a
  superseded or rejected claim. Compare with the live decision for the same
  subject and scope. Keep evidence dates separate from import order.
- Show the last reviewed position, any unresolved challenge and their
  citations together in Search and on the affected page. Keep the ranked
  matches accessible. Permit a direct jump into the existing review detail.
- Approval should record why the earlier decision stopped applying.
  Rejection should retain the counterexample and its reason. A reader
  asking about July should still recover July's decision.

**Pass when** the three-edition fixture yields one open challenge and
replaying October adds none. A second location or an explicitly historical
quote cannot silently overturn the first location's rule. The reader can
inspect both editions before acting.

### 2. Capture evidence during reading and repair a sentence once

Reuse the [inspected page](../ui/rabbita-book/main/book_search_view.mbt#L219),
[collection snapshots](RESEARCH_COLLECTION.md), [exact quotation check](../wiki/passage_review.mbt#L4)
and [impact traversal](../wiki/passage_impact.mbt#L54).

- Carry the selected range, section, page revision, excerpt and surrounding
  context from Search or a collected snapshot. Exclude metadata from body
  matches. Prefer the original extract for an ingest suggestion. If two
  passages remain plausible, let the reader choose from highlighted contexts.
- Use known source links to suggest candidate statements. Keep inferred
  relationships separate from confirmed ones. A model can find paraphrases,
  contrary clauses and changed qualifiers. A person confirms meaning and scope.
- Group citations by the target sentence and its revision before writing.
  Show every affected relationship in one preview. Let the reviewer retain,
  reattach, retire or leave each unresolved. Keep a visible repair action for
  edits already made outside MoonBook. Never transfer support by text similarity.

**Pass when** the reader can cite the April extract without retyping it,
revise a sentence supported by two sources with one text edit and recover
the prior evidence for both uses. Every prior use ends with a valid target or an explicit
unresolved state. An unrelated sentence on the same page remains untouched.

### 3. Count a check once and explain what it established

The [watch parser](../wiki/standing_watch.mbt) validates supplied fields.
[Persistence](../wiki/extension_api.mbt#L321) writes multiple records.
[Evidence IDs](../wiki/keeper_evidence.mbt#L33) include time and the
[event mapping](../wiki/extension_api_types.mbt#L312) uses the review flag.

- Bind a check to a book, producer run and input digest. An exact retry
  should return its receipt. A reused run ID with different content needs
  reconciliation. A later real check can legitimately have the same answer.
- Separate the last attempted check, last verified check and last knowledge
  change. Compare a declared baseline only against the agreed book revision.
  Display unverified when that comparison cannot be made.
- Derive history and evidence totals from the same receipt. Preserve legacy
  records and event meanings. Version any new public contract.

**Pass when** two deliveries of one no-change check yield one receipt,
zero new accepted facts and no change to the reviewed answer. A failed
attempt stays visible without advancing the last verified time.

## What to remove and what to keep

Remove manual path and quote copying when the selection already exists,
duplicate decisions for one edit and the need to reconcile history against
evidence counts by hand. Keep plain Markdown, local operation, exact previews,
private reasons, external editing ownership and named review for adoption.
A correction can become a regression example immediately. Teaching it as
accepted guidance still requires the existing [lesson review](REVIEWED_OUTCOME_LESSONS.md).

Measure the next release on a small set of real, permissioned books. Count
missed material changes, unnecessary flags, manual re-entry, unresolved
citations after an edit and time from opening a question to finding the
decisive evidence. Record today's values first. The fixture establishes
failure modes. Productivity gains remain unmeasured.

## Replay the first test

In a disposable book initialized with `moonbook wiki init <root>`, create
three files under `raw/`. Give each a Markdown heading matching the month,
a blank line and the single sentence shown below.

| File | Sentence |
| --- | --- |
| `April.md` | Atlas is open. |
| `July.md` | Atlas is closed. |
| `October.md` | Atlas is open. |

Run `moonbook wiki ingest <root> raw/April.md` and repeat for July. Use
`moonbook wiki review list <root>` and
`moonbook wiki review approve <root> <july-review-id>`. Ingest October.
Inspect the review list, `wiki/synthesis/claims.md` and
`moonbook wiki query <root> Atlas`. The month labels are test names.
Only the conflicting statements establish a need to review the new evidence.
