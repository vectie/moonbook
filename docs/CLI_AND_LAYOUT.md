# CLI And Layout

## Commands

### `moon run cmd/main -- book init <root>`

Creates a minimal book project:

- `<root>/book.toml`
- `<root>/.gitignore`
- `<root>/src/SUMMARY.md`
- `<root>/src/chapter_1.md`
- `<root>/book/`

Current defaults:

- source directory: `src`
- build directory: `book`
- first chapter: `chapter_1.md`

### `moon run cmd/main -- build <root>`

Build pipeline:

1. load config
2. parse `src/SUMMARY.md`
3. load chapter files
4. preprocess README chapter paths into `index.*`
5. render chapter HTML, offline search, and `__moonbook/print.html` for whole-book reading/printing
6. copy the optional root `site/` authored website into `book/site/` when present
7. generate a live marketing projection into `book/site/generated/` from wiki, keeper, review, and journey state when the workspace is a wiki
8. write `book/book.json`

### `moon run cmd/main -- serve <root> [-n hostname] [-p port] [-d dest-dir] [-o] [--watcher poll|native]`

Runs a local static HTTP server for the built book:

1. load config
2. optionally override the build directory
3. build the book into `build.build_dir`
4. optionally open the served URL in the system browser
5. bind an HTTP server
6. serve `index.html` at `/`
7. serve files directly from the build directory
8. serve `404.html` for missing paths when present
9. poll for source/config changes and rebuild the served output

The same build also compiles the existing
`ui/rabbita-book` MoonBit/Rabbita application and installs its runnable assets
under `<build-dir>/apps/moonbook/`. The normal server preserves the rendered
book at `/` and mounts the full MoonBook operator application at:

```text
http://<hostname>:<port>/apps/moonbook/
```

The nested application receives app-local copies of `moonbook-ui-state.json`
and `moonbook-ui-config.json`. Its absolute `/api/bookkeeper/**` requests are
handled by the same `moonbook serve` process and workspace. It is the existing
domain-neutral Rabbita application, including the Bookkeeper lanes and governed
human-review console, not a separate Bookkeeper frontend or runtime. Set
`MOONBOOK_MODULE_ROOT` only when the executable cannot infer the MoonBook source
checkout containing `ui/rabbita-book`. Non-wiki books receive a minimal,
domain-neutral workspace snapshot instead of having wiki directories created
as a side effect. Their Bookkeeper projection remains live.

### `moon run cmd/main -- wiki init [root]`

Bootstraps a wiki workspace:

1. creates `raw/` for immutable source material
2. creates `raw/bootstrap/` for generated research artifacts used during bootstrap discovery and MoonBook materialization
3. creates `wiki/` as the rendered markdown knowledge base
4. writes `wiki/SUMMARY.md`, `wiki/Home.md`, `wiki/index.md`, and `wiki/log.md`
5. writes a root `AGENTS.md` schema file for future ingest/query/lint workflows
6. writes `book.toml` with `src = "wiki"` so the workspace can already be built and served by MoonBook
7. writes `wiki.toml` as a small machine-readable workspace descriptor
8. creates reserved directories for `wiki/entities/`, `wiki/concepts/`, `wiki/synthesis/`, `wiki/queries/`, and `wiki/sources/`
9. seeds repo-owned static `SKILL.md` templates into `skills/`, including `document-reverse-engineer` for finished-document deconstruction
10. seeds `wiki/synthesis/claims.md`, `wiki/synthesis/maintenance-plan.md`, `wiki/synthesis/query-insights.md`, `wiki/synthesis/map.md`, `wiki/synthesis/observations.md`, `wiki/synthesis/evidence.md`, `wiki/reviews/pending.md`, and `wiki/reviews/approved.md`
11. seeds bounded Keeper memory files under `keeper/`, including `keeper/INSIGHTS.md`
12. seeds an optional `site/` marketing website projection with `index.html`, `styles.css`, and `app.js`

### `moon run cmd/main -- wiki enable <extension> [root]`

Installs an optional runtime/agent extension pack into an existing wiki workspace:

1. creates `extensions/`
2. writes an extension manifest for the selected pack
3. writes any extension-owned runtime/config/workspace files
4. copies extension-owned static `SKILL.md` templates from the repo seed directory
5. preserves existing files instead of overwriting them

Current supported extensions:

- `moonclaw`
- `moontown`

### `moon run cmd/main -- pack list`

Prints the currently supported extension pack ids.

### `moon run cmd/main -- pack enable <extension> [root]`

Top-level pack installer.
Equivalent to `moon run cmd/main -- wiki enable <extension> [root]`.

### `moon run cmd/main -- skill list [root]`

Prints a tabular inventory of:

- workspace `skills/`
- repo-seeded core skills under `seed/wiki/skills/`
- repo-seeded extension skills under `seed/extensions/*/skills/`

Each line includes skill name, scope, extension, and resolved `SKILL.md` path.

### `moon run cmd/main -- skill hub [root] [-n hostname] [-p port] [-o]`

Runs a dedicated live backend for machine-wide skill operations:

1. scans workspace `skills/`
2. scans repo-seeded `seed/wiki/skills/`
3. scans broader machine roots such as `$HOME/.claude/skills`, `$HOME/.claude/plugins`, `$HOME/.claude/projects`, current-working-directory ancestor skill folders, optional extra paths from `MOONBOOK_SKILL_HUB_EXTRA_PATHS` / `SKILL_HUB_EXTRA_PATHS`, and common development folders
4. writes live state under `.moonsuite/products/moonbook/skill-hub/`
5. serves a browser UI specialized for skill inventory, editing, snapshots, rollback, and debug
6. keeps the UI fresh through SSE events from `GET /api/events`

Current API surface:

- `GET /api/state`
- `GET /api/debug`
- `GET /api/snapshots?path=<skill-path>`
- `POST /api/save`
- `POST /api/rollback`
- `GET /api/events`

Current persistence layout:

- `.moonsuite/products/moonbook/skill-hub/state.json`
- `.moonsuite/products/moonbook/skill-hub/debug.json`
- `.moonsuite/products/moonbook/skill-hub/version`
- `.moonsuite/products/moonbook/skill-hub/snapshots/<skill-slug>/<timestamp>/`

### `moon run cmd/main -- skill show <name> [root]`

Prints one resolved skill record as JSON.
Current metadata includes:

- name
- scope
- origin
- extension
- path
- bundled references
- override/shadow relationships
- line count

### `moon run cmd/main -- skill compare <name[@extension]> [root]`

Prints a machine-readable drift report for the selected skill against its nearest baseline.
Current behavior:

- prefers a workspace-owned skill when the same name exists in multiple scopes
- compares a workspace override against its seeded baseline
- compares a seeded skill against its workspace shadow when one exists
- reports changed shared lines, selected-only lines, baseline-only lines, first change line, and short excerpts from both sides

### `moon run cmd/main -- skill sync <name[@extension]> [root]`

Stages a reviewable candidate bundle for a workspace-owned skill override.
Current behavior:

- requires a workspace-owned skill plus a seeded baseline
- copies the workspace skill tree into `skill-candidates/<slug>/workspace/`
- copies the seeded baseline tree into `skill-candidates/<slug>/baseline/`
- writes `skill-candidates/<slug>/SYNC.json` with the latest compare summary and source paths
- does not mutate repo `seed/` directories directly

### `moon run cmd/main -- skill install <name[@extension]> [root]`

Copies one seeded skill into workspace `skills/` so it becomes locally owned and editable.
Current behavior:

- resolves the named skill from repo-seeded core or extension packs
- includes `book-pet-query` as the reusable read-only policy for product pets,
  mascots, and embedded assistants backed by a MoonBook
- prefers the core-seeded variant when the same name also exists in extension packs
- accepts `name@extension` when you want the extension-specific variant explicitly
- preserves bundled `references/` and other skill files by copying the whole skill directory

### `moon run cmd/main -- skill scaffold <name> [root]`

Creates a new workspace-owned skill template under `skills/<slug>/`.
The scaffold includes:

- a substantial `SKILL.md` skeleton with boundary, inputs, outputs, workflow, and quality-bar sections
- empty `references/` and `agents/` directories for later expansion

### `moon run cmd/main -- skill doctor [root]`

Runs skill inventory diagnostics:

- duplicate skill names across scopes
- missing bundled `references/` files
- workspace overrides of seeded skills
- missing descriptions

### `moon run cmd/main -- doctor [root]`

Runs a top-level MoonBook health check:

1. runs `skill doctor`
2. if the root looks like a wiki workspace, also prints wiki health and coverage summary
3. otherwise reports that wiki health was skipped

### `moon run cmd/main -- wiki extension accept [root] <goal>`

Runs the town-to-book acceptance check and prints JSON:

1. inspects the current book state
2. plans a local task batch for the goal
3. returns whether the goal is accepted into book-local planning

### `moon run cmd/main -- wiki extension tasks [root] <goal>`

Produces a machine-readable local task batch for a town-issued goal:

1. inspects current book state and review backlog
2. derives local review, synthesis, analysis, or ingest-follow-up tasks
3. emits a dedicated `standing-watch` task when goal wording indicates a recurring 24/7 topic check
4. emits a dedicated planning task when health signals or goal wording indicate planning pressure
5. prints a JSON task batch

### `moon run cmd/main -- wiki extension context [root] <goal> [--task <task-id>]`

Hydrates a worker-ready context bundle:

1. derives the local task batch for the goal
2. selects the first task or the requested `--task`
3. if the requested `--task` is an external bootstrap-style id, resolves it onto the nearest local MoonBook task kind when possible
4. packages prompt, policy lines, routine lines, relevance-ranked context pages, Keeper memory slices, and memory summary
5. for `standing-watch`, adds the seeded standing-watch skill, prior watch history, baseline counts, and marker-output contract
6. for `document-reverse-engineer`, adds the seeded reverse-document skill plus synthesis, claim-audit, memory, and review support skills
7. prints a JSON worker context bundle

### `moon run cmd/main -- wiki extension persist [root] <result.json>`

Persists a machine-readable worker result back into the book:

1. reads a JSON `BookResult`, or a MoonClaw `mooncode-book-result` envelope with a nested `book_result`
2. appends it to `wiki/synthesis/observations.md`
3. records a support entry in `wiki/synthesis/evidence.md`
4. syncs non-durable memory candidates into bounded Keeper memory files
5. promotes immediately-safe durable memory candidates into target pages
6. refreshes `keeper/INSIGHTS.md`
7. updates `wiki/synthesis/maintenance-plan.md`
8. optionally queues a review item for staged durable promotion
9. records standing-watch decisions in `wiki/history/standing-watch.md` when the result summary carries `standing_goal_decision`
10. appends a persist event to `wiki/log.md`

For a no-change watch without review, MoonBook records the observation,
history, evidence and event and skips the remaining maintenance steps.
Retry a completed watch with the original top-level `run_id` and payload.
A conflicting payload exits with an error.

### `moonbook wiki watch-status <root>`

Read the current baseline digest, receipt count, last attempt, last matching
check and last durable change. See [watch receipts](WIKI_WORKFLOW.md#count-each-check-once)
for the producer contract and exact meanings.

### `moon run cmd/main -- wiki extension catalog [root]`

Prints a JSON catalog record aligned with the current `moontown` persisted book-provider boundary:

- book id
- display name
- purpose
- workspace root
- memory scope
- tags
- skills

### `moon run cmd/main -- wiki extension summary [root]`

Prints a JSON summary of current book-local state.

### `moon run cmd/main -- wiki extension health [root]`

Prints a JSON health report for the book.

### `moon run cmd/main -- wiki extension state [root]`

Prints the current `moonbook.book_state.v1` snapshot as JSON for extension
runtimes that want a read-only state probe without writing `state/state.json`.

### `moon run cmd/main -- wiki state [root]`

Writes `state/state.json` using the native `moonbook.book_state.v1`
contract.

The snapshot is the preferred suite-facing read model. It contains:

1. catalog identity
2. current summary and health
3. the current `moonbook.knowledge_bundle.v1`
4. the latest executable-book event when present
5. canonical paths for generated bundle, graph, review queue, and latest event

### `moon run cmd/main -- wiki bundle [root]`

Writes the native MoonBook knowledge package for the current wiki workspace:

1. computes current summary and health
2. scans durable pages under `wiki/sources/`, `wiki/entities/`, `wiki/concepts/`, `wiki/synthesis/`, `wiki/queries/`, `wiki/methods/`, and `wiki/planning/`
3. infers typed page records with title, summary, review status, source quality, tags, and outbound links
4. builds a graph from markdown links between durable pages
5. writes:
   - `book/knowledge/manifest.json`
   - `book/knowledge/graph.json`
   - `book/knowledge/pages.json`

The contract is `moonbook.knowledge_bundle.v1`. It is a MoonBook-native product
contract for suite consumers.

Bundle generation reads authored pages without rewriting them. A page's
revision is the SHA-256 of the complete file. Export time may vary. A
declared review label alone cannot establish an acceptance receipt.

### `moonbook wiki passages <root> <request.json>`

[Review a source change](PASSAGE_REVIEW.md) shows the request and response
sequence for exact citations, impact, scoped edits and external proposals.
Read-only requests need no setup. Each decision needs a preview and explicit
confirmation. The local record lives under `.moonbook/passages.json`.

### `moon run cmd/main -- wiki graph [root]`

Prints only the current `KnowledgeGraph` JSON for quick inspection and suite
debugging.

### `moon run cmd/main -- wiki ingest [root] <source>`

Ingests one source into an existing wiki workspace:

1. resolves the source path
2. rejects hidden placeholders, empty files, and workspace scaffolding such as `.gitkeep`
3. copies it into `raw/imported/` when it is outside the workspace raw tree
4. derives a source title from the first heading or first non-empty line
5. writes a source page to `wiki/sources/<slug>.md`
6. extracts lightweight candidate entities and concepts from text sources
7. creates or updates related `wiki/entities/*.md` pages
8. creates or updates related `wiki/concepts/*.md` pages
9. adds relationship entries to relevant entity pages when structured claims point at entities or concepts
10. adds reciprocal relationship entries to related entity/concept pages
11. creates or updates `wiki/synthesis/overview.md`
12. creates or updates `wiki/synthesis/claims.md` with structured claim entries, ids, kinds, related pages, support counts, status, and superseded markers when claim-like statements are detected
13. refreshes `wiki/synthesis/map.md`
14. creates or updates `wiki/synthesis/maintenance-plan.md` with a multi-page follow-up entry
15. queues contested or low-confidence claim updates in `wiki/reviews/pending.md`
16. appends touched pages to `wiki/SUMMARY.md`
17. canonicalizes the relevant sections in `wiki/index.md`
18. appends an ingest event to `wiki/log.md`

### `moon run cmd/main -- wiki query [root] <question> [--save]`

Searches maintained pages. Prints ranked excerpts, citations and relevant
decision context. With `--save` the command writes a private JSON capture
under `.moonbook/questions/` and prints its path. A miss can be saved.
Earlier query pages remain in place. Callers that previously relied on
automatic promotion should submit an explicit proposal.

### `moonbook wiki questions <root> <request.json>`

Use `list`, `save`, `recheck` or `propose` for a
[saved reading](QUESTION_TO_DECISION_PLAN.md#cli-and-local-api).
[Revisit a decision](REVISITING_ANSWERS_PLAN.md#requests) with `history`,
`follow`, `investigate`, `dismiss`, `scenario`, `outcome` or `events`.
Only a confirmed proposal enters the review queue.

### `moon run cmd/main -- wiki review list [root]`

Lists pending review items with:

- review id
- review kind
- status
- title

### `moon run cmd/main -- wiki review approve [root] <review-id> [--reason <text>]`

For quantity comparisons, insert
`--disposition <coexist|replace|unresolved> --condition "<public applicability>"`
before the optional reason. Use an explicit root with these flags.
Both actions accept an optional reason. The local review record retains it.
For a claim, compare the incoming and prior editions before deciding.

Approves one pending review item:

1. removes it from `wiki/reviews/pending.md`
2. appends it to `wiki/reviews/approved.md`
3. promotes the approved result back into synthesis pages or staged durable target pages
4. for claim reviews, updates `wiki/synthesis/claims.md`
5. for approved answer proposals, adds the reviewed text and references to the overview and Keeper memory
6. updates linked evidence records when present
7. refreshes `wiki/synthesis/map.md`
8. refreshes `keeper/INSIGHTS.md`
9. updates `wiki/synthesis/maintenance-plan.md`
10. appends a review event to `wiki/log.md`

### `moon run cmd/main -- wiki review reject [root] <review-id> [--reason <text>]`

Rejects one pending review item:

1. removes it from `wiki/reviews/pending.md`
2. appends it to `wiki/reviews/approved.md` with rejected status
3. updates `wiki/synthesis/maintenance-plan.md`
4. appends a review event to `wiki/log.md`

### `moon run cmd/main -- wiki lint [root]`

Runs a health check against the maintained wiki layer:

1. scans markdown pages under `wiki/`
2. detects orphan pages with no inbound links and no `SUMMARY.md` entry
3. detects pages missing from `wiki/index.md`
4. detects placeholder `_None yet._` sections still left in `wiki/index.md`
5. detects source pages missing their raw-source link
6. detects time-sensitive stale wording with no explicit dates
7. detects simple contradictory `X is Y` claims across pages
8. detects missing concept pages implied by existing source/entity/synthesis content
9. detects weak synthesis coverage for sources not reflected in synthesis pages
10. detects low-confidence claims that are not actually queued in the review system
11. detects growing low-confidence review backlog
12. detects crowded Keeper memory and missing evidence capture
13. prints a markdown lint report
14. appends a lint event to `wiki/log.md`

Current defaults:

- hostname: `localhost`
- port: `3000`
- watcher: `poll`

Current note:

- `--watcher native` is accepted, but currently uses the polling backend

### `moon run cmd/main -- watch <root> [-d dest-dir] [-o] [--watcher poll|native]`

Runs a polling rebuild loop for the book:

1. load config
2. optionally override the build directory
3. build the book once
4. optionally open the generated `index.html` in the system browser
5. scan `book.src/` and `book.toml`
6. apply ignore rules from the book root `.gitignore`
7. poll for changes every second
8. rebuild on detected changes

Current note:

- `--watcher native` is accepted, but currently uses the polling backend

### `moon run cmd/main -- book load <root>`

Loads the book and prints the full JSON representation of:

- root
- config
- book
- summary

This is useful for debugging the parsed chapter tree and path normalization.

### `moon run cmd/main -- book test <root>`

Loads the book and reports the number of Rust fenced code blocks discovered in chapter content.

### `moon run cmd/main -- book clean <root>`

Deletes the build directory and reports:

- files removed
- directories removed
- bytes removed

### `moon run cmd/main -- version`

Prints the current MoonBook version from [core/book.mbt](/Users/kq/Workspace/moonbook/core/book.mbt).

## Output Files

Current build outputs:

- `index.html`
- one `.html` file per non-draft chapter
- copied local assets referenced by chapter content
- copied configured `output.html.additional-css` and `output.html.additional-js` assets
- `404.html` or another configured 404 output file
- `CNAME` when `output.html.cname` is set
- `book.json`

`book.json` contains:

- book root
- parsed config
- preprocessed book tree
- parsed summary tree

## Package Layout

### `core/`

Holds the MoonBook data model and config parsing:

- `Book`
- `BookItem`
- `Chapter`
- `SectionNumber`
- `Config`

### `summary/`

Owns parsing `SUMMARY.md` into a typed tree that the driver can load from disk.

### `driver/`

Owns:

- initialization
- loading from disk
- missing-file generation
- build orchestration
- cleaning
- manifest writing
- `serve` build preparation through the shared load/build flow

### `html/`

Owns:

- navigation rendering
- page shell rendering
- markdown-to-HTML rendering
- code block post-processing
- asset collection and copying
- configured `output.html` asset injection and `CNAME` emission

### `internal/`

Contains internal filesystem/path helpers and a minimal HTTP static server adapted from MoonClaw where needed.

### `html/`

Contains the static HTML renderer for built books. The renderer is split by responsibility:

- `renderer.mbt`
  render entrypoint, filesystem writes, asset copying, and renderer tests
- `renderer_shell.mbt`
  page shell, navigation, 404 page, page links, and path helpers
- `renderer_markdown_blocks.mbt`
  markdown block rendering, lists, tables, headings, and code blocks
- `renderer_inline.mbt`
  inline markdown rendering, scalar-safe text handling, and link rewriting
- `renderer_assets_refs.mbt`
  markdown asset discovery, raw HTML attribute rewriting, link references, and footnotes

### `cmd/main/`

Contains CLI dispatch. `main.mbt` stays small and routes subcommands to focused handlers:

- `cmd_book.mbt`
  book, pack, build, serve, watch, init, clean, load, and test handlers
- `cmd_wiki.mbt`
  wiki, keeper, review, and town-facing extension API handlers
- `cmd_skill.mbt`
  skill and Skill Hub handlers
- `cmd_doctor.mbt`
  project doctor handler

### `wiki/`

Contains the first wiki-oriented subsystem. It currently handles workspace initialization, optional runtime extension scaffolding, one-source-at-a-time ingestion, wiki-first querying with private captures, review lifecycle commands, town-facing extension APIs, lint-style health checks, and shared internal helpers for workspace resolution plus maintenance-plan/review-page updates. Future deeper contradiction analysis should live here instead of inside the book driver or HTTP server packages.

Related architecture docs:

- [SYSTEM_ARCHITECTURE.md](/Users/kq/Workspace/moonbook/docs/SYSTEM_ARCHITECTURE.md)
- [WIKI_WORKFLOW.md](/Users/kq/Workspace/moonbook/docs/WIKI_WORKFLOW.md)
- [EXTENSION_PACKS.md](/Users/kq/Workspace/moonbook/docs/EXTENSION_PACKS.md)

Current package organization:

- `init.mbt`
  workspace bootstrap and seeded wiki files
- `extensions.mbt`
  optional runtime/agent extension entrypoint and tests
- `extensions_install.mbt`
  extension file-copy and seed-tree installation helpers
- `extensions_config.mbt`
  manifests, providers, identity, routines, memory, and runtime config templates
- `extensions_profiles.mbt`
  MoonClaw job profile templates generated by MoonBook extension packs
- `contracts.mbt`
  shared research-bootstrap artifact and provider handoff contracts
- `extension_api.mbt`
  reusable town-facing extension API entrypoints and result persistence orchestration
- `extension_api_types.mbt`
  public Extension API data contracts and package-local coverage summaries
- `extension_api_planning.mbt`
  semantic goal decomposition, bootstrap task planning, and external task resolution helpers
- `extension_api_context.mbt`
  worker context hydration, skill resolution, source hints, and memory/context page selection
- `extension_api_state.mbt`
  catalog, summary, health, source-quality tiers, and readiness helpers
- `keeper_memory.mbt`
  bounded Keeper memory bootstrap, recall snapshots, and result-sync rules
- `keeper_evidence.mbt`
  evidence records for persisted worker results and review outcomes
- `keeper_insights.mbt`
  derived Keeper health signals and cleanup suggestions
- `ingest.mbt`
  source import entrypoint, source-page writing, index/log updates, and keeper packet emission
- `ingest_semantics.mbt`
  entity, concept, claim, relationship, and ontology extraction helpers for ingest
- `ingest_source_utils.mbt`
  source classification, source-signal detection, path normalization, slug, and link utilities
- `query.mbt`
  wiki-first ranking and excerpt selection
- `questions.mbt` and `question_review.mbt`
  private captures and evidence-bound proposals
- `decision_evidence.mbt`, `decision_history.mbt`, `decision_recheck.mbt` and
  `decision_outcome.mbt` verify passages, link versions and track observations
- `review.mbt`
  pending review listing plus approve/reject lifecycle actions
- `lint.mbt`
  structural and review/claim health checks
- `ui_state.mbt`
  generated-site state aggregation and projection entrypoints
- `ui_state_content.mbt`
  research/marketing content extraction and evidence parsing for generated projections
- `ui_state_projection_html.mbt`
  generated research, marketing, journal, course, and skill HTML/CSS/JS renderers
- `skill_hub_assets.mbt`
  Skill Hub HTML/CSS/JS asset templates separated from server/state logic
- `skills.mbt`
  public skill inventory/install/compare/sync/scaffold operations
- `skills_types.mbt`
  skill manager data contracts
- `skills_inventory.mbt`
  skill discovery, metadata parsing, relationships, and diagnostics
- `skills_compare.mbt`
  selector, baseline resolution, and diff summaries
- `skills_files.mbt`
  path, copy/sync, slug, and scaffold helpers
- `workspace.mbt`
  shared workspace path resolution
- `maintenance.mbt`
  shared synthesis maintenance-plan writing
- `review_helpers.mbt`
  shared parsing and normalization for review pages

### Wiki Workspace Files

Created by `moonbook wiki init`:

- `raw/`
  immutable source material
- `site/`
  optional repo-owned source website copied to `book/site/` during build and serve
- `site/index.html`
  landing page scaffold for the repo-owned source website. It should remain valid even before generated projections exist
- `site/styles.css`
  expressive visual system for the repo-owned source website
- `site/app.js`
  lightweight reveal and interaction behavior for the repo-owned source website
- `book/site/generated/index.html`
  live generated marketing projection built from current workspace state
- `book/site/index.html`
  build output entrypoint that opens `book/site/generated/index.html`, preventing stale generic source-site copy from becoming the default public page
- `book/site/generated/marketing-state.json`
  machine-readable snapshot used by the generated marketing projection
- `book/site/generated/journal.html`
  generated journal view built from live workspace and journey state
- `book/site/generated/course.html`
  generated Learn, Apply, and Research reader routes built from the book's
  actual course, practice, and research artifacts
- `book/site/generated/reader-state.json`
  typed `moonbook.reader_projection.v1` projections, source identity, review
  status, and deterministic readiness issues for the reader routes
- `book/site/generated/skills.html`
  generated skill manager view built from workspace, core-seed, and extension-seed skill inventory
- `book/site/generated/skills-state.json`
  machine-readable skill inventory and diagnostics snapshot used by the generated skill manager
- `book/site/generated/book-state.json`
  generated-site copy of the current `moonbook.book_state.v1` snapshot
- `book/site/generated/knowledge-bundle.json`
  generated-site copy of the current `moonbook.knowledge_bundle.v1` contract
- `book/site/generated/graph.json`
  generated durable page graph for browser/desktop consumers
- `book/knowledge/manifest.json`
  standalone knowledge package manifest written by `wiki bundle`
- `book/knowledge/graph.json`
  standalone graph written by `wiki bundle`
- `book/knowledge/pages.json`
  typed durable page records written by `wiki bundle`
- `state/state.json`
  standalone book-state snapshot written by `wiki state`
- `wiki/history/journey.md`
  compact operator timeline distilled from persisted book results
- `wiki/history/debug-journal.md`
  detailed debug trail for intermediate material preparation and result quality
  includes explicit readiness signals such as source, entity, concept, and query counts plus `substantive_coverage_ready`
- `keeper/MEMORY.md`
  bounded reusable domain memory for Keeper
- `keeper/USER.md`
  stable user preferences and collaboration habits
- `keeper/WORKING.md`
  short-lived active task and observation memory
- `keeper/POLICY.md`
  Keeper admission and promotion rules
- `keeper/INSIGHTS.md`
  derived Keeper health and suggested cleanups
- `wiki/`
  maintained markdown pages for the knowledge base
- `wiki/sources/`
  durable source summary pages generated from raw material
- `wiki/queries/`
  earlier query pages and manually authored analysis notes
- `wiki/entities/`
  maintained entity pages
- `wiki/concepts/`
  maintained concept pages
- `wiki/synthesis/`
  maintained synthesis pages and research readiness signals
- `wiki/synthesis/claims.md`
  lightweight structured claims with confidence/support/status/superseded markers when present
- `wiki/synthesis/maintenance-plan.md`
  queued multi-page maintenance actions produced by ingest, query, and review flows
- `wiki/synthesis/query-insights.md`
  earlier saved-query insights
- `wiki/synthesis/map.md`
  coverage and maintenance view across entities, concepts, claims, and open loops
- `wiki/synthesis/observations.md`
  persisted worker results and promoted observations
- `wiki/synthesis/evidence.md`
  evidence records linked to persisted results and review outcomes
- `wiki/reviews/pending.md`
  queued review items for contested claims or high-value query promotions
- `wiki/reviews/approved.md`
  accepted or resolved review items
- `AGENTS.md`
  wiki-maintainer schema instructions
- `wiki.toml`
  workspace descriptor
- `extensions/`
  installed extension manifests

### `moonclaw` Extension Pack

Installed by `moonbook wiki enable moonclaw [root]`:

- `.moonsuite/products/moonclaw/moonclaw.json`
  points MoonClaw at the same workspace root
- `moonclaw.jobs.json`
  seeds role-aware wiki controller/worker profiles aligned with MoonClaw's role substrate
- `.moonsuite/products/moonclaw/providers.json`
  seeds the MoonClaw provider target named `moonbook` so MoonClaw can resolve provider-backed `wiki extension tasks/context/persist`
  the provider metadata points back at `moon run cmd/main -- wiki extension ...` from the MoonBook module cwd
- `IDENTITY.md`, `USER.md`, `ROUTINES.md`, `MEMORY.md`, `KEEPER.md`
  MoonClaw-managed workspace context files
- `skills/wiki-maintainer/SKILL.md`
  host-owned keeper/revision skill for MoonBook wiki maintenance
- `skills/wiki-review/SKILL.md`
  host-owned review skill for MoonBook wiki consistency checks

### `moontown` Extension Pack

Installed by `moonbook wiki enable moontown [root]`:

- `moontown.book.json`
  machine-readable manifest describing the optional town-to-extension API commands plus catalog export
- `EXTENSION_API.md`
  human-readable guide for the town-facing extension boundary

This pack does not change the core wiki directories or make MoonBook depend on MoonTown at runtime. It only advertises the optional extension API surface over the same workspace.

### `ui/`

Contains Rabbita frontend work. The current Rabbita package renders MoonBook's
documentation workspace and domain-neutral Bookkeeper closed-loop console in a
single operator application. It loads generated workspace state from
`moonbook-ui-state.json`, including the validated read-only Bookkeeper projection,
and subscribes to rebuild-triggered live refresh when a serve-time event endpoint
is available. `moonbook build` compiles and copies this existing application to
`<build-dir>/apps/moonbook/`. `moonbook serve` exposes it at
`/apps/moonbook/` without replacing the rendered book root.

### `moonbook bookkeeper`

The Bookkeeper commands use the same MoonBook binary and workspace as the
existing build/serve/wiki commands:

These commands are an operator surface, not a Bookkeeper agent runtime.
Bookkeeper agent work runs on MoonClaw, while the existing MoonBook Rabbita UI
remains its visual operator surface. MoonClaw may invoke MoonFlow for generic
durable orchestration. MoonFlow is an engine, not another agent.

The model-backed closed-loop entrypoint emits a snapshot-bound external
proposal packet, refreshes the MoonBook-generated MoonClaw profile, and submits
the packet through MoonClaw's existing `proposal import` contract:

```text
moonbook bookkeeper moonclaw submit <root> <request.json> [--confirm] [--home <dir>] [--cwd <dir>] [--moonclaw <dir>]
```

From the MoonBook source checkout, the equivalent invocation is:

```text
moon run cmd/main -- bookkeeper moonclaw submit <root> <request.json> [--confirm] [--home <dir>] [--cwd <dir>] [--moonclaw <dir>]
```

`request.json` is resolved relative to `<root>` unless it is absolute. Its
contract is `moonbook.bookkeeper.moonclaw-request.v1`. See
`docs/BOOKKEEPER_MOONCLAW_REQUEST.example.json`. The exact subject must already
exist in the durable snapshot and must be either an outcome binding or a
named-human accepted Three-Gap finding. The generated packet is stored under
`<root>/keeper/jobs/`, names `bookkeeper_three_gap_controller`, and binds the
current `.moonbook/bookkeeper/snapshot.json` digest. Each reasoning step is
configured for `gpt-5.6-sol`.

Without `--confirm`, MoonClaw imports and returns the profiled proposal for
inspection. With `--confirm`, MoonClaw runs the Three-Gap/capability reasoning
steps. The run emits candidate handoff values only. Ingest the generated JSON
through the deterministic MoonBook boundary:

```text
moonbook bookkeeper moonclaw ingest-result <root> <packet.json> <moonclaw-result.json>
```

The result contract is `moonbook.bookkeeper.moonclaw-result.v1`. A complete
Three-Gap example is in `docs/BOOKKEEPER_MOONCLAW_RESULT.fixture.json`. Ingestion
requires an exact packet id, packet binding digest, embedded snapshot digest,
subject, stage, evidence set, producer, and `gpt-5.6-sol` model binding. It
accepts only the `three_gap_finding.v1` and `capability_proposal.v1` candidate
schemas. The latter requires at least two exact named-human accepted source
findings. A valid candidate becomes an immutable durable record with
`requires_human_review=true` and immediately appears in Rabbita's review queue.
Repeating identical input is idempotent. Conflicting identity/version content
is rejected.

Ingestion cannot install authority, accept a finding/proposal, fabricate a
receipt, dispatch MoonCode, or adopt a capability. Those remain separate
deterministic commands and named-human gates below.

```text
moonbook bookkeeper moonclaw submit <root> <request.json> [--confirm] [--home <dir>] [--cwd <dir>] [--moonclaw <dir>]
moonbook bookkeeper moonclaw ingest-result <root> <packet.json> <moonclaw-result.json>
moonbook bookkeeper state [root]
moonbook bookkeeper replay [root]
moonbook bookkeeper authority install [root] <grant.json>
moonbook bookkeeper record [root] <record.json>
moonbook bookkeeper review [root] <mutation.json>
moonbook bookkeeper ingress [root] <envelope.json>
moonbook bookkeeper egress [root] <envelope.json>
```

Authority installation is deliberately CLI-only. The record, review, and
transport commands use the same durable service as the `/api/bookkeeper/**`
routes exposed by `moonbook serve`. Neither surface provides execution,
deployment, publication, or external activation authority.

An operator's exact live sequence is:

```text
moon run cmd/main -- bookkeeper moonclaw submit /absolute/book /absolute/book/request.json --confirm --moonclaw /absolute/moonclaw
moon run cmd/main -- bookkeeper moonclaw ingest-result /absolute/book /absolute/book/keeper/jobs/bookkeeper-<request-id>--<request-version>.json /absolute/path/to/bookkeeper-moonclaw-handoff.json
moon run cmd/main -- bookkeeper state /absolute/book
# only after a named human prepares and authorizes a separate mutation:
moon run cmd/main -- bookkeeper review /absolute/book /absolute/book/review-mutation.json
```

## Static reader search

`build`, and the builds performed by `serve`/`watch`, now write an offline
`<build-dir>/__moonbook/search.html` projection and link it from the reader
contents. It indexes the complete Markdown of SUMMARY-rendered chapters, with
no runtime API. `__moonbook/` is reserved for generated reader tools. See
[Static book search](STATIC_BOOK_SEARCH.md) for scope, rebuild and sharing notes.

## Explore chapter connections

`build`, and the builds performed by `serve`/`watch`, write
`<build-dir>/__moonbook/connections.html` and link it from the ordinary chapter
navigation. Each rendered chapter also shows **Referenced by** and **Links to**
below its content. These are explicit chapter references from author content,
not inferred relationships or menu links. No new CLI option or runtime service
is needed. See [Chapter connections](CHAPTER_CONNECTIONS.md).

## Dedicated offline ebook entrypoint

`moon run cmd/epub --target native -- <book-root>` exports an existing SUMMARY
book to `<build-dir>/__moonbook/book.epub`. It does not invoke ordinary HTML
builds. The thin `cmd/epub` entrypoint calls `driver/export_epub.mbt`. EPUB
packaging, XHTML conversion and resource rewriting live in cohesive `html/epub*`
files. See [EPUB export](EPUB_EXPORT.md) for supported content and repair steps.
