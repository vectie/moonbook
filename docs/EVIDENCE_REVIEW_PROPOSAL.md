# When a source changes, what should I reconsider?

Product proposal · 12 December 2026 · based on the
[field review](FIELD_REVIEW_2026_12_12.md) and MoonBook `3b8cead`.
This document preserves the proposal and observations at that revision.
See the [implementation record](EVIDENCE_REVIEW_PLAN.md) and
[operator guide](PASSAGE_REVIEW.md) for current behavior and limitations.

## The product bet

Make it possible to **correct a conclusion once and see every known use of
the old evidence**. An ordinary Markdown book should still build without a
model, service or review workflow. A maintained book earns the extra structure
when an author cites something they expect to revisit.

### What a reader would see

Take the refund example from [Compare two cited pages](PAGE_COMPARISON.md).
The old policy says 14 days. A revision says 30 days for online purchases
from July. An older in-store rule is still relevant.

```text
Returns guide                                      Review a source change
“Customers have 14 days to request a refund.”        [Read the old passage]

July policy, §2    “30 days for online purchases”    [Compare the editions]

Uses of the old passage
  Checkout instructions   Online orders             Review wording
  Store handbook          In-store purchases        Keep the scoped rule
  Staff exercise          No purchase channel       Ask which policy applies
  More resources          Navigation link only      No evidence dependency

Proposed edit     Online purchases from July have a 30-day return window.
Review choices    Revise · Keep with reason · Leave open
```

The reviewer sees the old and new passage, their effective dates, and the
specific sentences that relied on the old one. They can keep the in-store
rule without dismissing the checkout correction. A reader of the old edition
can still discover why its conclusion was reasonable at the time.

## First release · make the evidence reliable

These are correctness issues in the current wiki paths. Fix them before
using the graph to prioritize review work.

| Priority | Current behavior and code | Acceptance test for a fix |
| --- | --- | --- |
| P0 · Preserve independent claims | [Review](../wiki/review.mbt) calls [supersede_conflicting_claims](../wiki/review_helpers.mbt). It compares the subject heading with a different predicate. Approving one property can retire an unrelated one. | Approving “Atlas supports export” preserves “Atlas uses copper”. Superseding a prior export rule requires the exact old claim and compatible scope. Preserve its history and decision. |
| P0 · Detect disagreements before writing | [Ingest](../wiki/ingest.mbt) updates the register before [contested_claims](../wiki/ingest_semantics.mbt) looks for an absent predicate. The just-inserted predicate can hide the change. | Given “open” and incoming “closed” for the same object and period, stage one review against the previous revision. Replaying it creates no duplicates. Two unrelated properties remain independent. |
| P0 · Count citations within each claim | [upsert_claim_block](../wiki/ingest_semantics.mbt) checks whether a source entry occurs anywhere in the register. | A supports X. B supports Y and later X. X links A and B, Y links B. Replaying B leaves both counts unchanged. Distinguish references from independent corroboration. |
| P0 · Separate review metadata from quoted text | [infer_review_status](../wiki/knowledge_bundle.mbt) checks the entire lowercased page for a marker. A quotation can change the projected label. | A pending page quoting `review_status: accepted` stays pending. Preserve a well-formed explicit header as declared metadata. Only a matching review receipt establishes governed acceptance. Test malformed and conflicting headers. |
| P0 · Keep revisions stable | [Bundle generation](../wiki/knowledge_bundle.mbt) normalizes pages on disk using the current time, hashes the complete content and supplies a default evidence link when a source lacks one. | Build twice with no author edits. Source bytes and per-page revisions stay identical. Only the export timestamp may differ. A missing source binding stays visibly missing. Explicit metadata migration gets a preview. |
| P1 · Improve multilingual intake | [Candidate selection](../wiki/ingest_source_utils.mbt) searches for six English patterns. [Extraction](../wiki/ingest_semantics.mbt) takes at most five qualifying lines. A shared handling notice can win a slot while the substantive text is missed. | Keep notices readable as source metadata. Test Chinese, English, mixed text, dates, negation, quoted claims and repeated headers. Allow an author to select an exact passage even when automatic extraction returns nothing. |
| P1 · Make watch results explicit | [BookResult](../wiki/extension_api_types.mbt) carries a string summary. [Watch history](../wiki/extension_api.mbt) reads exact field prefixes and falls back to unknown. | Read legacy spellings through a compatibility adapter. Validate decisions, required counts and ranges. Preserve raw input and show a reason for invalid results. A failed or absent check cannot count as no change. |

The first three changes belong together. Moving the comparison earlier without
fixing the subject-wide replacement rule could create more destructive review
choices. Add tests at both the helper level and the public ingest → review →
reopen boundary. Do not rewrite prior decisions from similar wording alone.

### What was reproduced

Seven temporary native whitebox probes ran against an isolated checkout of
`3b8cead` with Moon 0.1.20261126, using `moon test --target native --strip -j 2`
on the probe file. All seven reproduced the current behavior. These observations
are distinct from the proposed acceptance tests above.

1. A pending page quoting the accepted marker produced an accepted page label.
   The probe concerned exported metadata only. It did not grant any authority.
2. Adding B as support for X after it already supported Y left X below two
   sources.
3. The same incoming “closed” claim produced one contested item before
   insertion and zero afterward.
4. The English OCR notice produced one candidate. “本次试点覆盖三家门店。”
   produced none.
5. The legacy summary `standing-goal-decision: no-change` returned `unknown`
   from the current decision field reader.
6. Two bundle generations 20 ms apart changed a source file and its revision
   without an intervening edit. The generated provenance link pointed to an
   absent evidence matrix in the fresh book.
7. The supersession helper marked the unrelated copper claim superseded when
   given the export claim as approved.

## Second release · connect the tools a reader already has

1. **Cite a passage.** Start in [retained source inspection](RETAINED_SOURCE_READER.md)
   or [research collection](RESEARCH_COLLECTION.md). Keep book ID, source
   revision, exact excerpt, locator and digest with the sentence it supports.
   Distinguish a source assertion, calculation, inference, assumption and open
   question. Reuse the [requirements packet](MOONWIKI_REQUIREMENTS_CAPABILITY.md)
   distinctions where they apply. A user can always save an unresolved question.
2. **Compare a revision.** Let an author identify a new edition explicitly.
   Reuse page comparison for the diff. If the excerpt moved, show candidate
   anchors. Ambiguous matches stay unresolved. A change of date, unit, scope
   or negation warrants review even if most words still match.
3. **Find affected uses.** Derive a local reverse index from recorded citations.
   Distinguish support, counterevidence and assumptions from ordinary
   [chapter links](CHAPTER_CONNECTIONS.md). List certain direct uses first,
   then downstream passages that might rely on them. Show incomplete coverage
   when old pages only contain links. Missing coverage cannot prove zero impact.
4. **Review once.** Put the comparison and affected uses in the existing
   review detail. Bind each choice to the versions shown. If the source or
   target changed in the meantime, reopen the comparison. For an externally
   managed page, offer a correction to its owner and keep it pending until
   the return revision matches. Preserve local notes when regenerating.
5. **Revisit.** In Research, show evidence and disagreement. In Apply, show
   the instruction and its scope. In Learn, flag an outdated example. Each
   [reader view](READER_PROJECTIONS.md) points to the same revision. Keep a
   compact history of what changed and why. Only a qualifying outcome with
   the existing named review can become a [reviewed lesson](REVIEWED_OUTCOME_LESSONS.md).

An assistant can suggest claim boundaries, find counterexamples, propose a
revision and explain uncertainty. MoonBook can check exact quotations,
version matches, duplicate submissions and the reviewer's selected scope
deterministically. Evidence may be confidential. A public export must not
copy a private excerpt just because an accepted page cites it.

## Deliberate limits

- Begin with a single local book, one changed source and a small set of cited
  passages. Reuse the existing Markdown, knowledge bundle, comparison and
  review surfaces. Defer a global database, new dashboard and automatic
  migration of old claim registers.
- Keep authored pages editable. Make the reverse index rebuildable. Feed it
  exact source references when present. Retain the meaning of existing v1
  digests and introduce versioned extensions for new semantics.
- MoonBook records the last check against a book baseline and a reason.
  Scheduling, expected roster coverage and cross-book routing belong to the
  caller. Domain software owns scoring and recomputation. An unavailable
  catalog must not prevent local reading or local verification.
- A static book needs no task machinery. Show maintenance actions when there
  is a source, discrepancy or decision to inspect. Preserve the ordinary
  reading path.

## How to tell whether it helped

Use the refund case above and a bilingual source containing a handling notice.
Run both through initial ingestion, a no-op export, a scoped correction,
replay, restart and inspection of the old edition. Include another book with
the same relative path to catch accidental cross-book attribution.

The first milestone passes when the reviewer can find the changed evidence
and all explicitly dependent passages, leave unrelated statements untouched,
and recover the exact previous rationale after restart. Repeated processing
must create zero extra decisions and zero false revision changes. Record the
number of missed dependencies, unrelated flags and manual re-entries against
today's compare-and-search workflow before expanding beyond one book.
