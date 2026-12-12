# Wiki Workflow

This document describes the current MoonBook wiki-maintainer loop.

## Goal

MoonBook’s wiki mode is designed to turn raw source files into a persistent markdown knowledge base instead of answering from raw documents every time.

Current commands:

- `moonbook wiki init`
- `moonbook wiki enable`
- `moonbook wiki ingest`
- `moonbook wiki query`
- `moonbook wiki extension`
- `moonbook wiki review`
- [`moonbook wiki passages`](PASSAGE_REVIEW.md)
- `moonbook wiki lint`

Local meeting and interview exports in `.vtt` or `.srt` can use the ordinary
ingest command. Searchable quotes retain their time offsets and supplied
speaker labels, and the original is available through retained-source reading.
See [Timed transcript sources](TRANSCRIPT_SOURCES.md) for the export shape and
research-brief walkthrough.

## Workspace Lifecycle

### 1. Initialize

```bash
moon run cmd/main -- wiki init ./research-wiki
```

This creates:

- `raw/`
- `raw/bootstrap/`
- `keeper/`
- `wiki/`
- `wiki/SUMMARY.md`
- `wiki/index.md`
- `wiki/log.md`
- `wiki/synthesis/claims.md`
- `wiki/synthesis/maintenance-plan.md`
- `wiki/synthesis/query-insights.md`
- `wiki/synthesis/map.md`
- `wiki/synthesis/observations.md`
- `wiki/synthesis/evidence.md`
- `wiki/history/journey.md`
- `wiki/history/debug-journal.md`
- `wiki/reviews/pending.md`
- `wiki/reviews/approved.md`
- `keeper/MEMORY.md`
- `keeper/USER.md`
- `keeper/WORKING.md`
- `keeper/POLICY.md`
- `keeper/INSIGHTS.md`
- `skills/research-report/SKILL.md`
- `skills/wiki-course/SKILL.md`
- `skills/standing-watch/SKILL.md`
- `skills/document-reverse-engineer/SKILL.md`

### 2. Enable Optional Runtime Pack

```bash
moon run cmd/main -- wiki enable moonclaw ./research-wiki
moon run cmd/main -- wiki enable moontown ./research-wiki
moon run cmd/main -- wiki extension catalog ./research-wiki
```

This is optional. It installs runtime-specific files without changing the core workspace contract.

## Shared Routine Model

MoonBook's wiki mode is one harness with multiple skill profiles:

```text
material -> extract durable structure -> store clean memory -> generate projection
```

Forward source work starts with rough material:

```text
ideas / notes / sources -> wiki memory -> article / site / report
```

Reverse document work starts with a strong finished artifact:

```text
finished document -> logic map / style map / argument model -> better document
```

The code owns the workspace contract, routing, and generated surfaces. Skills own
the judgment: what to extract, what to preserve, what is weak, and how to
regenerate without generic rewriting.

### Research Report Projection

Research workspaces should keep raw gathering separate from presentation:

- MoonClaw-style workers collect or write `raw/bootstrap/research-question.md`, `search-log.md`, `source-screen.md`, `local-sources.md`, `evidence-matrix.md`, `synthesis-brief.md`, `deep-report.md`, and `marketing-brief.md`.
- MoonBook owns durable materialization into `wiki/sources/`, `wiki/entities/`, `wiki/concepts/`, and `wiki/synthesis/`.
- The generated site uses `skills/research-report/SKILL.md` as the synthesis contract: reports should read as article-quality knowledge pages, cite source IDs, include a long-form `deep-report.md`, and avoid pasting raw evidence tables as prose.
- If required artifacts are missing, the projection should stay diagnostic and explain the blocker instead of falling back to generic product copy.

### Repository Coursebook Projection

`skills/wiki-course/SKILL.md` is the repository-to-coursebook route. Unlike the
generated reader view over an existing MoonBook revision, it can inspect a
software repository and emit a separate, disposable documentation site.

The workflow must:

- record revision, dirty state, repository-relative sources, and SHA-256
  digests in `coursebook-evidence.json`;
- classify claims as implemented, documented, planned, simulated, or unknown;
- organize the standard reader journey around Overview, Quickstart, How it
  works, Deployment, Operations, Troubleshooting, and Reference rather than
  mirroring directories;
- keep revision state, source provenance, generation process, claim status, and
  readiness judgment in an explicit advanced-only Technical notes view;
- author `coursebook.json` against the
  `moonbook.repository-coursebook.v1` contract;
- when requested, author every-page `coursebook.zh-CN.json` localization without
  translating code, paths, protocol values, or user-authored technical input;
- capture screenshots from the current rendered product and publish task recipes
  only from repository-owned scripts with exercised success signals;
- reuse `skills/wiki-course/assets/coursebook-site/` for navigation, local
  search, explicit advanced source disclosure, responsive layout, and print;
- keep the site useful when the optional MoonClaw documentation pet is offline;
- permit the pet to answer only from published coursebook evidence with public
  page citations and no tools, mutation, secret access, or operator actions;
- fail freshness checks when a recorded source changes after inspection.

The coursebook is a reader projection, not an authority. Repository contracts,
accepted MoonBook pages, and deployment evidence remain the source of truth.

### Marketing Projection

The generated marketing page is a thin renderer over a keeper-authored brief:

- `skills/wiki-marketing/SKILL.md` defines real positioning work: buyer selection, pain, promise, differentiated strengths, proof, objections, and conversion copy.
- The keeper should write `raw/bootstrap/marketing-brief.md` for draft output or `wiki/synthesis/marketing.md` for promoted positioning.
- The generated page uses the first `#` heading as the hero headline, text before the first `##` as the lede, and each `##` section as a product card.
- Renderer code should not contain the actual sales claims. Improve the skill and the brief when the product story is weak.
- Operational state, evidence tables, review queues, and debug journals belong in the wiki/journal/course surfaces, not in the marketing page.

### Document Reverse Engineering

`skills/document-reverse-engineer/SKILL.md` defines the reverse routine for a
polished or coherent source document. It is for learning the document's hidden
logic before producing a stronger projection.

Expected raw artifacts:

- `raw/bootstrap/source-document.md`
- `raw/bootstrap/document-deconstruction.md`
- `raw/bootstrap/argument-map.md`
- `raw/bootstrap/style-profile.md`
- `raw/bootstrap/improvement-plan.md`
- `raw/bootstrap/regenerated-document.md`

Expected durable pages when the logic should be reused:

- `wiki/sources/<document-slug>.md`
- `wiki/synthesis/argument-map.md`
- `wiki/synthesis/style-profile.md`
- `wiki/synthesis/improvement-plan.md`

This is not a second product. It is a different entry skill over the same
MoonBook loop. Forward ingest grows knowledge from rough inputs. Reverse
engineering extracts a reusable model from a finished document, then regenerates
from that model.

### 3. Standing Watch

Standing watch is the MoonBook-side half of 24/7 monitoring.
MoonTown schedules and supervises the loop; MoonBook owns the book-local baseline decision.

```bash
moon run cmd/main -- wiki extension tasks ./research-wiki "standing-watch: periodically check latest sources about one person company and update only when there is a meaningful delta"
moon run cmd/main -- wiki extension context ./research-wiki "standing-watch: periodically check latest sources about one person company and update only when there is a meaningful delta"
```

Current standing-watch behavior:

- detects standing-watch goals without hardcoding the topic
- emits a dedicated `standing-watch` task instead of mixing the pass with research bootstrap or synthesis fanout
- hydrates worker context with `skills/standing-watch/SKILL.md`, source diarization, claim audit, synthesis revision, memory, review, and query-promotion skills
- includes a compact workspace baseline and previous `wiki/history/standing-watch.md` decisions in the prompt
- requires provider summaries to include the standing-watch decision markers: `standing_goal_decision`, `delta_score`, `new_source_count`, `next_check_hint`, source/fact accounting counts, changed-page count, and `book_changed`
- treats failed and no-change checks as valid operational outcomes but not as evidence progress; they must not claim accepted facts or changed book pages
- persists watch decisions into `wiki/history/standing-watch.md`
- leaves current-source discovery and quality judgment to the LLM skill, while keeping deterministic bookkeeping in MoonBook code
- asks the skill to apply imagination, curiosity, judgement, and taste to source selection while still grounding every promoted change in inspected evidence

The compatibility parser accepts the original four fields and hyphenated
spellings. Once any detailed accounting field is supplied, all five counts
and `book_changed` are required. Invalid fields, duplicates and inconsistent
failed or no-change reports generate a review with a diagnostic. A supplied
`baseline_digest` must have SHA-256 syntax. A mismatch queues review.
Original summaries remain in observations. Detecting a missing run still
requires the caller's expected schedule.

#### Count each check once

1. Read `moonbook wiki watch-status <root>` before inspecting sources.
   Include its exact digest as a single `baseline_digest: sha256:…` line in
   the summary. An omitted digest leaves the check unverified.
2. Give the result a distinct top-level `run_id` per check. With an envelope
   put it on the outer object. The fallback is the decoded result ID, which
   may come from `task_id`. Reuse a run ID only for a delivery retry.
3. Run `moonbook wiki extension persist <root> <result.json>`. The same book,
   run and normalized result plus lifecycle proof return the stored outcome.
   Different content for an existing run fails. Reconcile the difference
   before recording a genuinely new attempt.
4. Read status again, use **Check history and baseline** in the local review
   panel or GET `/api/wiki/reviews/watch-status`.

The `moonbook.watch-status.v1` response counts completed receipts. Each time
is expressed in milliseconds since the Unix epoch. Empty rows are null.

| Field | When it advances |
| --- | --- |
| `last_attempt` | A new result is persisted, including a reported failure |
| `last_verified` | The reported baseline matches the local book and an update or no-change result needs no review |
| `last_knowledge_change` | An update without a review queue changes the local baseline during persistence |

Verification checks which book revision the producer used. The reviewer
still evaluates the outside evidence. The digest covers sorted paths and
content hashes of searchable durable source, entity, concept, method and
synthesis pages. It excludes evidence and observations, generated maps and
maintenance files, planning, queries, history and review records.

An ordinary no-change check records an observation, history entry, observed
evidence and event. It skips memory promotion and maintenance refresh.
Watch events use `moonbook.watch-event.v1`. A recorded check emits
`watch_recorded` with `accepted=false`, a queued review emits
`review_required`, and an update without a queue emits `knowledge_accepted`.
Use the change field to tell whether persisted content changed. The general
executable event contract stays unchanged.

The book keeps private receipts in `.moonbook/watch/receipts.json`.
Older history is preserved without inventing receipts. Files are written
before the receipt is replaced. If interrupted mid-write, inspect history
and evidence before resubmitting. Retry protection covers completed writes.

### 4. Ingest Sources

A fresh edition can challenge a reviewed answer even when its wording
matches a superseded or rejected claim. Reimporting the same source does
not open a second challenge. [Search](SEARCH_THIS_BOOK.md) shows the
current position and the open challenge. Inspect the cited editions before
approving or rejecting. Use `--reason "…"` after the review ID to record
why this edition applies or why it was rejected.

Ordinary file ingestion records the retained path and byte digest in the
keeper packet. An exact replay with a surviving packet and page reuses the
page and preserves local edits. Distinct editions get separate pages. This
does not infer identities for older packets lacking a digest or migrate
specialized transcript, email and bibliography imports.

Claim intake considers up to 64 distinct lexical candidates per source. It
skips recognized notices, headers, fenced code and quoted lines. English and
Chinese cues preserve negation in supported patterns. Use
[passage review](PASSAGE_REVIEW.md) for text the extractor misses. The
register counts cited source pages per claim. Independent corroboration
requires a separate judgment. A conflicting or uncertain new claim stays
pending. Only approval of an explicitly paired inverse can retire that
particular earlier claim. Older review items without a selected inverse
leave other claims intact.

```bash
moon run cmd/main -- wiki ingest ./research-wiki ./raw/article.md
```

Current ingest behavior:

- for bootstrap discovery, stages generated source packets under `raw/bootstrap/` before MoonBook materialization
- rejects hidden placeholders, empty files, and `.gitkeep`-style workspace scaffolding
- creates a source page in `wiki/sources/`
- extracts first-pass entities and concepts
- updates `wiki/entities/`
- updates `wiki/concepts/`
- updates `wiki/synthesis/overview.md`
- updates `wiki/synthesis/claims.md`
- updates `wiki/synthesis/map.md`
- updates `wiki/synthesis/maintenance-plan.md`
- queues contested or low-confidence claims in `wiki/reviews/pending.md`
- updates `wiki/SUMMARY.md`, canonicalizes `wiki/index.md`, and appends `wiki/log.md`

### 5. Query the Maintained Wiki

```bash
moon run cmd/main -- wiki query ./research-wiki "How do these sources connect?" --save
```

Current query behavior:

- searches markdown pages under `wiki/`
- ranks by lightweight keyword relevance
- prints an answer with citations
- with `--save`, captures one reading in `.moonbook/questions/`
- supports explicit proposals with selected evidence via `wiki questions`

See [saving and rechecking](QUESTION_TO_DECISION_PLAN.md) for examples.
Existing query notes remain readable.

### 6. Extension API

For town-level orchestration, MoonBook can expose a machine-readable extension boundary:

```bash
moon run cmd/main -- wiki extension tasks ./research-wiki "refresh synthesis for recent ingest"
moon run cmd/main -- wiki extension context ./research-wiki "refresh synthesis for recent ingest" --task goal-refresh-synthesis
moon run cmd/main -- wiki extension summary ./research-wiki
moon run cmd/main -- wiki extension health ./research-wiki
```

Current extension API behavior:

- exports a catalog record for persisted town bootstrap
- accepts town-style goals into book-local planning
- produces local tasks inside the extension boundary
- hydrates worker context from book policy, routines, Keeper memory, and durable wiki pages
- hydrates standing-watch tasks with book baseline, prior watch decisions, and the seeded standing-watch skill
- hydrates bootstrap ingest with explicit local repo source hints and `raw/bootstrap/` staging expectations
- tolerates external bootstrap-style task ids by mapping them onto the closest local MoonBook task kind when possible
- emits a dedicated planning task when health or goal wording requires it
- persists worker results into `synthesis/observations.md`
- treats complete `raw/bootstrap/` research envelopes as the worker-owned output contract
- materializes complete research envelopes into durable `wiki/sources/`, entity, concept, and synthesis pages inside MoonBook
- recovers generic provider completion text when all required raw research artifacts exist, instead of forcing MoonClaw to write durable wiki pages directly
- records persisted-result evidence in `synthesis/evidence.md`
- compresses persisted book work into `history/journey.md` for a readable run timeline
- records detailed run-by-run debug notes in `history/debug-journal.md`
- syncs non-durable memory candidates into bounded Keeper memory files
- promotes immediately-safe durable memory candidates into target pages
- stages review-gated durable candidates in `reviews/pending.md`
- refreshes `keeper/INSIGHTS.md`
- reports book-local state and health without requiring a town runtime
- persists standing-watch decisions into `history/standing-watch.md`

### 7. Review

List pending review items:

```bash
moon run cmd/main -- wiki review list ./research-wiki
```

Approve one item:

```bash
moon run cmd/main -- wiki review approve ./research-wiki <review-id>
```

Reject one item:

```bash
moon run cmd/main -- wiki review reject ./research-wiki <review-id>
```

Current review behavior:

- moves items from `reviews/pending.md` to `reviews/approved.md`
- for claim reviews, promotes changes into `synthesis/claims.md`
- for query reviews, promotes changes into `synthesis/overview.md`
- for approved answer proposals, records the conclusion with scope and citations, leaving cited pages intact
- for result reviews, promotes staged durable candidates into their target pages
- updates linked evidence records with approved/rejected status
- refreshes `synthesis/map.md`
- refreshes `keeper/INSIGHTS.md`
- updates `synthesis/maintenance-plan.md`
- appends the action to `wiki/log.md`

### 8. Lint

```bash
moon run cmd/main -- wiki lint ./research-wiki
```

Current lint checks:

- orphan pages
- missing index coverage
- placeholder sections
- stale wording
- simple contradictions
- missing concept pages
- weak synthesis and claim coverage
- low-confidence claims not actually queued for review
- review backlog growth
- crowded Keeper memory
- observations without evidence records

## Current Content Model

The maintained wiki currently revolves around these page families:

- `wiki/sources/`
  source summary pages
- `wiki/entities/`
  first-pass entity pages
- `wiki/concepts/`
  first-pass concept pages
- `wiki/synthesis/overview.md`
  rolling cross-source notes
- `wiki/synthesis/claims.md`
  lightweight structured claims
- `wiki/synthesis/maintenance-plan.md`
  queued follow-up work
- `wiki/synthesis/query-insights.md`
  historical saved-query insights
- `wiki/synthesis/observations.md`
  persisted worker results and promoted observations
- `wiki/synthesis/map.md`
  coverage and maintenance view across entities, concepts, claims, and open loops
- `wiki/synthesis/evidence.md`
  support records for persisted worker results and review outcomes
- `wiki/history/standing-watch.md`
  recurring watch decisions, baseline deltas, source counts, and next-check hints
- `wiki/history/journey.md`
  compact timeline of major runs, promoted findings, failures, and open loops
- `wiki/history/debug-journal.md`
  detailed debug record of materials prepared, result class, artifacts, and blockers
- `wiki/reviews/`
  pending and approved operator review items
- `raw/bootstrap/`
  generated research artifacts written during bootstrap discovery before MoonBook materializes durable wiki pages
- `raw/bootstrap/document-*.md`, `argument-map.md`, `style-profile.md`, `improvement-plan.md`, `regenerated-document.md`
  reverse-document artifacts written by the `document-reverse-engineer` skill before durable promotion
- `keeper/MEMORY.md`
  reusable active domain memory
- `keeper/USER.md`
  user preferences and collaboration habits
- `keeper/WORKING.md`
  short-lived task and observation memory
- `keeper/INSIGHTS.md`
  Keeper-generated memory/evidence health signals
- `skills/*/SKILL.md`
  repo-owned static skill files copied from `seed/`

## Current Limits

The workflow is real, but still partial.

What it does well now:

- persistent markdown workspace
- source-to-related-page updates
- reciprocal relationship maintenance across related pages
- private question captures and explicit answer review
- lightweight review lifecycle
- bounded Keeper memory with lightweight self-maintenance signals
- persisted-result evidence capture
- synthesis-map maintenance for coverage and planning pressure
- compact journey maintenance for operator-readable run history
- skill-guided standing-watch decisions for recurring 24/7 topic checks
- raw research envelope materialization from worker artifacts into durable wiki state
- reverse-document deconstruction as a seeded skill profile over the same workspace loop
- generated report projection that presents synthesized research sections before showing process telemetry
- static build/serve of the resulting wiki

What is still missing:

- richer domain-specific synthesis planning
- deeper page rewrites during review approval
- a true claim graph or evidence model
- smarter retrieval than the current ranking heuristic
- first-class operator UI around the wiki flow
- first-class generated UI for reverse-document deconstruction and regenerated drafts

### Local email sources

`wiki ingest [root] <message.eml>` retains an exact local email export and makes
its supplied attribution and complete inline plain-text body searchable. See
[Email sources](EMAIL_SOURCES.md) for supported MIME formats, research-brief use,
and repairable errors. Attachments remain in the original only.
