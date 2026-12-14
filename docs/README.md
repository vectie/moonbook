# MoonBook Documentation Guide

Start with the [product contract](PRODUCT_CONTRACT.md) for current maturity,
Bookkeeper ownership, capability labels and release gates.

- [Revisit a reviewed answer](REVISITING_ANSWERS_PLAN.md) covers evidence
  that travels with the book, version history, comparisons and private outcomes.
- [What changed since we made this decision?](MOONBOOK_REVISITING_ANSWERS.md)
  follows a staffing decision across two editions, a second approval and a
  book copy. It proposes how to revisit assumptions and record outcomes.
- [Save a question and review an answer](QUESTION_TO_DECISION_PLAN.md)
  covers private snapshots, explicit promotion and how to handle changed
  quantities with incomplete dates.
- [Which evidence would change this answer?](MOONBOOK_QUESTION_TO_DECISION.md)
  tests a real reading task on synthetic policies and proposes how to save a
  question, compare scoped changes and reuse a reviewed answer.
- [Can I still use this instruction?](MOONBOOK_NEXT_REVIEW.md) and
  [implementation results](LIVING_BOOK_PLAN.md) cover reopened claims,
  shared citations and [watch retries](WIKI_WORKFLOW.md#count-each-check-once).
- [Review a source change](PASSAGE_REVIEW.md) and
  [phased implementation record](EVIDENCE_REVIEW_PLAN.md): trace exact
  citations from one edition to the next and verify scoped corrections.
- [Field review, 12 December 2026](FIELD_REVIEW_2026_12_12.md) and
  [MoonBook improvement proposal](EVIDENCE_REVIEW_PROPOSAL.md): observed
  workflows, evidence gaps and proposed acceptance tests for source corrections.
- [Generic product-outcome closure](BOOKKEEPER_OUTCOME_CLOSURE.md): exact
  deliverable/result intake, deterministic Three-Gap assessment, named-human
  gates, non-activating MoonFlow handoff and capability-truth publication.
- [MoonWiki requirements capability](MOONWIKI_REQUIREMENTS_CAPABILITY.md):
  deterministic separation of facts, calculations, inferences and unresolved
  questions into an exact-evidence, review-pending MoonBook packet.
- [UI-to-UI use cases](qualification/UI_TO_UI_USE_CASES.md): reproducible
  book, Bookkeeper, named-human review, Three-Gap, and negative-authority
  qualification in the existing Rabbita application.
- [Offline reader notebook](READER_NOTEBOOK.md): personal reading notes,
  discovery, progress, external Markdown editing and reviewed selective restore.
- [Human-readable reader projections](READER_PROJECTIONS.md): the evidence-led
  Learn, Apply, and Research contract, authoring loop, quality gates, and
  ownership boundary for MoonBook's reading experience.
- [Portable and evolving agents](PORTABLE_EVOLVING_AGENT.md): the
  `moonbook.agent_bundle.v1` export, verification, merge, import, upgrade and
  rollback lifecycle plus the MoonBook/MoonClaw/MoonDesk ownership split.
- [Agent teaching brief](AGENT_TEACHING_BRIEF.md): select and order reviewed
  lessons, author fresh practice tasks, recheck exact captures, and export a
  source-linked Markdown learning brief plus resumable JSON.

MoonBook is the durable executable book for MoonSuite. It owns accepted book
truth: raw sources, wiki pages, review queues, generated sites, book-owned
tools, app artifacts, events, and accepted outputs.

## Scope And Boundary

MoonBook owns:

- book/workspace lifecycle and `SUMMARY.md`/Markdown structure
- durable `raw/`, `wiki/`, `skills/`, `schemas/`, `tools/`, `apps/`, and
  generated-site surfaces
- wiki ingest, query, review, lint, standing-watch decisions, and generated
  knowledge bundles
- executable-book events and accepted artifact records
- seeded book skills and extension packs

MoonBook does not own agent execution, town scheduling, desktop projection,
suite metrics, or shared filesystem contracts. MoonClaw executes bounded work,
MoonTown coordinates standing/cross-book work, MoonDesk projects and edits
books, MoonGate observes, and MoonLib defines shared layout.

## Reading Order

1. [../README.md](../README.md) and [../README_CN.md](../README_CN.md): product overview and capabilities.
2. [EXECUTABLE_BOOK_BOUNDARY.md](EXECUTABLE_BOOK_BOUNDARY.md): core product
   boundary and event contract.
3. [ARCHITECTURE.md](ARCHITECTURE.md) and [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md):
   module overview, package architecture, and consumer contracts.
4. [project/HANDOFF.md](project/HANDOFF.md): engineering entry points,
   verification commands, and operational constraints.
5. [CLI_AND_LAYOUT.md](CLI_AND_LAYOUT.md): CLI and workspace layout.
6. [FEATURE_MATRIX.md](FEATURE_MATRIX.md): feature status.
7. [EXTENSION_PACKS.md](EXTENSION_PACKS.md): optional runtime integration.
8. [WIKI_WORKFLOW.md](WIKI_WORKFLOW.md): wiki lifecycle.
9. [RENDERER_STATUS.md](RENDERER_STATUS.md): renderer status.
10. [BOOKKEEPER_MOONCODE_BRIDGE.md](BOOKKEEPER_MOONCODE_BRIDGE.md): governed
    capability-proposal to MoonCode work-order bridge.
11. [MOONFLOW_MOONCODE_DRAFT_DELIVERY.md](MOONFLOW_MOONCODE_DRAFT_DELIVERY.md):
    product-owned MoonFlow delivery of reviewed work orders as inert MoonClaw
    drafts.
12. [READER_PROJECTIONS.md](READER_PROJECTIONS.md): one canonical book exposed
    through audience-appropriate Learn, Apply, and Research views.
13. [PORTABLE_EVOLVING_AGENT.md](PORTABLE_EVOLVING_AGENT.md): export a book as
    a portable agent and advance it through governed evidence.

## Implementation Guidance

Book truth should be inspectable as files. Runtime integrations may stage
results, but accepted knowledge and executable artifacts must be persisted as
MoonBook-owned records or reviewable files. Seeded skills should remain
templates or book-local files, not hidden runtime behavior.

## Testing Guidance

```sh
moon check
moon test
moon info
moon fmt
```

For renderer changes, test book build, serve/watch, generated site paths, local
assets, navigation, and Markdown edge cases. For wiki or executable-book
changes, test ingest/query/review/lint, event persistence, review-required
state, and accepted artifact paths.

## Worth Noticing

- MoonBook must run as its own checkout. Do not require sibling MoonClaw,
  MoonTown, or MoonDesk source trees.
- MoonCode artifacts are normal book artifacts only after persistence/review.
- Extension packs should be optional and configured, not hard dependencies.
- Generated output belongs under book output paths. Source docs and templates
  should remain readable before any runtime runs.

## Future Plan

- Make the Code side as first-class as the Wiki side: `tools/`, `apps/`,
  package manifests, tests, review receipts, and executable promotion.
- Continue tightening knowledge bundle and graph contracts for suite consumers.
- Keep standing-watch and reverse-document routines book-local and inspectable.
- Add stronger end-to-end coverage for generated app-tool and executable-book
  promotion.

- [Chapter connections](CHAPTER_CONNECTIONS.md): find chapters that cite the
  current one and explore explicit links across a static book.

- [Offline EPUB export](EPUB_EXPORT.md): portable SUMMARY book snapshots with
  chapter navigation, local images, editable-source preservation and tested limits.

- [Reader notebook external editing](READER_NOTEBOOK.md#edit-notes-in-a-text-editor):
  export chapter notes to Markdown, revise them in a text editor, then preview
  and selectively merge those edits back by exact source path.

- [Move reading progress](READER_NOTEBOOK.md#move-reading-progress-to-another-browser-or-book-copy):
  export read marks and resume position, preview exact source paths in another
  notebook, then merge without changing notes or authored book content.

- [Recover renamed-chapter notes](READER_NOTEBOOK.md#recover-notes-after-a-chapter-rename):
  manually select an old retained note and its current chapter, preview the
  exact copy/append/replacement, and save the destination while retaining the
  original and leaving unrelated drafts and reading progress unchanged.
