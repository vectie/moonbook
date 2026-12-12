# Feature Matrix

This document tracks the currently implemented moonbook behavior. It is intentionally concrete and case-oriented so new book, wiki, and extension work can extend it without guessing what already exists.

## CLI

Implemented commands:

- Dedicated native EPUB exporter: `moon run cmd/epub --target native -- <book-root>`,
  producing one offline ebook with SUMMARY order/nesting, chapter/heading links,
  metadata and local raster images. See [EPUB export](EPUB_EXPORT.md).

- `moonbook book init [root]`
- `moonbook book clean [root]`
- `moonbook book load [root]`
- `moonbook book test [root]`
- `moonbook pack list`
- `moonbook pack enable <extension> [root]`
- `moonbook skill list [root]`
- `moonbook skill hub [root] [-n hostname] [-p port] [-o]`
- `moonbook skill show <name> [root]`
- `moonbook skill compare <name[@extension]> [root]`
- `moonbook skill sync <name[@extension]> [root]`
- `moonbook skill install <name[@extension]> [root]`
- `moonbook skill scaffold <name> [root]`
- `moonbook skill doctor [root]`
- `moonbook doctor [root]`
- `moonbook build [root]`
- `moonbook serve [root] [-n hostname] [-p port] [-d dest-dir] [-o] [--watcher poll|native]`
- `moonbook wiki init [root]`
- `moonbook wiki enable <extension> [root]`
- `moonbook wiki ingest [root] <source>`
- Local `.vtt` / `.srt` ingestion preserves the original and makes complete
  timestamped cue text and supplied speakers searchable and collectable.
  See [Timed transcripts](TRANSCRIPT_SOURCES.md).
- `moonbook wiki import-bibtex [root] <library.bib>`: retain a local UTF-8
  bibliography and add searchable references with citation keys, complete fields
  and abstracts. See [BibTeX library](BIBTEX_LIBRARY.md).
- `moonbook wiki import-ris [root] <library.ris>`: retain a local UTF-8 RIS
  export and create individually searchable references, including complete
  abstracts, repeated authors and unknown fields. See [RIS library](RIS_LIBRARY.md).
- `moonbook wiki query [root] <question> [--save]`
- `moonbook wiki state [root]`
- `moonbook wiki bundle [root]`
- `moonbook wiki graph [root]`
- `moonbook wiki extension accept [root] <goal>`
- `moonbook wiki extension tasks [root] <goal>`
- `moonbook wiki extension context [root] <goal> [--task <task-id>]`
- `moonbook wiki extension persist [root] <result.json>`
- `moonbook wiki extension catalog [root]`
- `moonbook wiki extension state [root]`
- `moonbook wiki extension summary [root]`
- `moonbook wiki extension health [root]`
- `moonbook wiki review list [root]`
- `moonbook wiki review approve [root] <review-id>`
- `moonbook wiki review reject [root] <review-id>`
- `moonbook wiki lint [root]`
- `moonbook watch [root] [-d dest-dir] [-o] [--watcher poll|native]`
- `moonbook version`

Implemented behaviors:

- ordinary Reader notebooks offer reviewed [selected-note JSON/Markdown export](SELECTED_NOTE_EXPORT.md), excluding unchecked notes without saving a draft.

- ordinary builds include an offline **Reader notebook** with chapter-linked personal notes, browser-local saves, Markdown export/edit/import, and portable notebook archive import/export with selective conflict handling. See [Reader notebook](READER_NOTEBOOK.md).

- initializes `src/`, `book/`, `book.toml`, `.gitignore`, `src/SUMMARY.md`, and `src/chapter_1.md`
- loads `book.toml` if present, otherwise uses defaults
- writes built HTML output under `build.build_dir`
- ordinary builds add a Chapter connections explorer at
  `__moonbook/connections.html` and per-chapter **Referenced by** / **Links to**
  panels, derived from explicit links in rendered chapter content. Both
  directions follow SUMMARY order and refresh on rebuild. See
  [Chapter connections](CHAPTER_CONNECTIONS.md).
- ordinary builds include a SUMMARY-ordered `__moonbook/print.html` whole-book
  reading/printing page, linked from chapter navigation. Chapter links, heading
  anchors and footnotes are namespaced, and local assets are rebased. See
  [Whole-book reading and printing](WHOLE_BOOK_PRINT.md).
- `serve` performs a build first, then hosts the built output over HTTP
- `serve` supports configurable hostname and port
- `serve` supports `--dest-dir`
- `serve` supports `--open`
- `serve` accepts `--watcher poll|native`
- `serve` serves `index.html` at `/`
- builds bundle the existing Rabbita application under
  `<build-dir>/apps/moonbook/`, and `serve` mounts it at `/apps/moonbook/` while
  preserving the rendered book at `/`
- `serve` serves `404.html` as a fallback when present
- `build` and `serve` copy an optional root `site/` authored website into `book/site/`
- the authored `site/` layer remains standalone and should not assume generated files already exist
- `build` and `serve` generate a live marketing projection into `book/site/generated/`
- Running `build` and `serve` points `book/site/index.html` at the live generated marketing projection so the default site page is topic-specific after a wiki build
- The generated site includes a dedicated journal view at `book/site/generated/journal.html`
- Reader-first `course.html` provides Learn, Apply, and Research routes over actual book artifacts. Missing routes remain explicitly unavailable instead of falling back to generic prose
- The reader view keeps source paths, revisions, digests, review state, and operator links in a separate `How maintained` disclosure
- Site builds write `book/site/generated/reader-state.json` using the typed `moonbook.reader_projection.v1` contract and report content, evidence, and review readiness without treating a preview as accepted publication
- Generated site output also includes a dedicated skill manager at `book/site/generated/skills.html`
- Skill manager pages aggregate workspace, core-seed, and extension-seed skills with duplicate and missing-reference diagnostics
- Copyable `skill show`, `skill compare`, `skill sync`, `skill install`, `skill scaffold`, and `skill doctor` lifecycle commands are exposed for the selected skill in the skill manager
- Override drift summaries and side-by-side excerpts against the nearest baseline render inside the skill manager
- Workspace overrides can be staged from the skill manager into `skill-candidates/` for review without mutating repo seeds
- Starting `skill hub` launches a dedicated live backend specialized for skill operations instead of reusing the static book server
- Whole-machine scans in `skill hub` cover workspace skills plus broader roots such as repo seeds, Claude skill locations, current working ancestors, and common development folders
- `skill hub` provides direct in-browser editing for discovered `SKILL.md` files
- `skill hub` snapshots each save into `.moonsuite/products/moonbook/skill-hub/snapshots/` and supports rollback from those snapshots
- `skill hub` writes machine-readable state and diagnostics into `.moonsuite/products/moonbook/skill-hub/state.json`, `.moonsuite/products/moonbook/skill-hub/debug.json`, and `.moonsuite/products/moonbook/skill-hub/version`
- `skill hub` exposes `GET /api/state`, `GET /api/debug`, `GET /api/snapshots`, `POST /api/save`, `POST /api/rollback`, and `GET /api/events`
- `skill hub` pushes live refresh notifications over SSE when watched skill files change
- `serve --watcher native` currently falls back to the poll backend with an explicit notice
- `wiki init` scaffolds `raw/`, `wiki/`, `AGENTS.md`, `wiki.toml`, and a MoonBook `book.toml`
- `wiki init` scaffolds `raw/bootstrap/` for raw-first bootstrap source packets
- `wiki init` keeps the core workspace agent-agnostic
- `wiki init` scaffolds a `site/` marketing website projection with `index.html`, `styles.css`, and `app.js`
- Marketing routine seeding via `wiki init` writes `skills/wiki-marketing/SKILL.md` for writing real product marketing: buyer pain, promise, differentiation, proof, objections, and conversion path
- Research-report seeding via `wiki init` writes `skills/research-report/SKILL.md` for turning screened research artifacts into article-quality reports with evidence-backed claims
- `wiki init` seeds `skills/wiki-course/SKILL.md` with repository intake,
  evidence and coursebook contracts plus a standalone responsive site template
  for newcomer-first feature, architecture, data-flow, usage, operation, and
  debugging lessons with opt-in Technical notes
- the repository-coursebook template uses safe text rendering, local search,
  grouped navigation, advanced-only source disclosure, print/mobile layouts,
  complete English/简体中文 overlays, real-state screenshot blocks, exercised
  copy-paste deployment recipes, and an optional same-origin MoonClaw pet
  adapter that is read-only and citation-bounded
- Pet-query policy seeding via `wiki init` writes a product-agnostic `skills/book-pet-query/SKILL.md` policy for read-only pets, mascots, and embedded assistants, including bounded evidence, adapter, privacy, and action-handoff rules
- Standing-watch seeding via `wiki init` writes `skills/standing-watch/SKILL.md` for recurring topic checks that decide whether new evidence changes the current book baseline
- Reverse-document seeding via `wiki init` writes `skills/document-reverse-engineer/SKILL.md` for deconstructing a finished document into thesis, argument map, style profile, improvement plan, and regenerated draft artifacts
- `wiki init` copies repo-owned static `SKILL.md` templates from `seed/wiki/skills/` instead of generating them in code
- `skill list` inventories workspace skills plus repo-seeded core and extension skills
- `skill show` prints machine-readable metadata for one resolved skill
- `skill compare` reports drift between a selected skill and its nearest baseline
- `skill sync` stages a workspace override and its baseline into `skill-candidates/<slug>/` plus `SYNC.json`
- `skill install` copies a seeded skill into workspace ownership under `skills/`
- `skill scaffold` creates a new workspace-owned skill template with a substantial `SKILL.md`
- `skill doctor` reports duplicate names, missing bundled references, and workspace overrides
- Machine-wide positioning treats `skill hub` as “manage skills across this machine” instead of only “inspect skills in this workspace”
- `pack list` reports currently supported extension packs
- Live marketing projections render skill-authored product copy from `raw/bootstrap/marketing-brief.md`, `wiki/synthesis/marketing.md`, or `site/marketing.md` instead of hard-coded sales claims
- `wiki state` writes `state/state.json` using the native `moonbook.book_state.v1` contract
- `wiki bundle` writes `book/knowledge/manifest.json`, `book/knowledge/graph.json`, and `book/knowledge/pages.json` using the native `moonbook.knowledge_bundle.v1` contract
- `wiki graph` prints the current durable page graph as JSON
- generated site output writes `book/site/generated/book-state.json`, `book/site/generated/knowledge-bundle.json`, and `book/site/generated/graph.json` for suite consumers
- durable page records include MoonBook type, title, summary, review status, source quality, tags, and outbound links
- Marketing pages keep debug state, research evidence, review pressure, and journey details out of the sales page and route those details to wiki, journal, reader, and skill surfaces
- Research report output includes executive summary, topic explanation, architecture, runtime model, memory/state, cross-project relationship, comparative positioning, maturity/gaps, and evidence-table sections
- Parsed evidence rows in the research report are synthesized into readable sections instead of pasting raw markdown table rows into article prose
- `wiki init` seeds `wiki/entities/`, `wiki/concepts/`, `wiki/synthesis/`, `wiki/queries/`, and `wiki/sources/`
- `wiki init` seeds claims, maintenance-plan, query-insights, pending-review, and approved-review pages
- `wiki init` seeds an observations page for persisted book results
- `wiki init` seeds bounded Keeper memory files under `keeper/`
- `wiki init` seeds `wiki/synthesis/evidence.md`, `wiki/synthesis/map.md`, and `keeper/INSIGHTS.md`
- `wiki init` seeds `wiki/history/journey.md` for compact run history
- `wiki init` seeds `wiki/history/debug-journal.md` for detailed run-by-run debug notes
- `wiki init` outputs a workspace that can immediately be built with `moonbook build`
- `wiki enable moonclaw` installs MoonClaw-specific runtime/config/workspace files without overwriting them
- `wiki enable moonclaw` records an extension manifest under `extensions/moonclaw.json`
- `wiki enable moonclaw` seeds `KEEPER.md` plus `skills/wiki-maintainer/SKILL.md` and `skills/wiki-review/SKILL.md` from static repo templates
- `wiki enable moonclaw` seeds role-aware controller/worker profiles with explicit `role_runtime` envelopes aligned to MoonClaw's planner substrate
- `wiki enable moonclaw` seeds `.moonsuite/products/moonclaw/providers.json` with the MoonClaw provider target name `moonbook`
- Ingest decomposition under `wiki enable moonclaw` splits work into gather, material-prep, inspect, plan, revise, review, and finalize stages instead of jumping straight into a monolithic inspect step
- Raw-first bootstrap under `wiki enable moonclaw` lets workers complete `raw/bootstrap/research-question.md`, `search-log.md`, `source-screen.md`, `local-sources.md`, `evidence-matrix.md`, `synthesis-brief.md`, `deep-report.md`, and `marketing-brief.md`
- Boundary ownership under `wiki enable moonclaw` treats MoonClaw as the research/artifact executor and MoonBook as the durable `wiki/*` materialization owner
- Enabling `moontown` via `wiki enable moontown` installs an optional town-facing extension API manifest and guide without changing the core wiki contract
- `wiki enable moontown` records an extension manifest under `extensions/moontown.json`
- `wiki ingest` imports sources into `raw/imported/` when needed
- `wiki ingest` rejects hidden placeholders, empty files, and `.gitkeep`-style scaffolding as non-substantive sources
- `wiki ingest` generates `wiki/sources/<slug>.md`
- `wiki ingest` generates or updates related `wiki/entities/*.md` pages for lightweight extracted entities
- `wiki ingest` generates or updates related `wiki/concepts/*.md` pages for lightweight extracted concepts
- `wiki ingest` adds relationship entries to relevant entity pages based on extracted claims
- `wiki ingest` adds reciprocal relationship entries to related entity/concept pages
- `wiki ingest` updates `wiki/synthesis/overview.md` with cross-source entries
- `wiki ingest` updates `wiki/synthesis/claims.md` with structured claims, confidence markers, support counts, status, and superseded markers
- `wiki ingest` records claim id, kind, and related-page metadata inside the claims register
- `wiki ingest` updates `wiki/synthesis/map.md`
- `wiki ingest` updates `wiki/synthesis/maintenance-plan.md` with a multi-page follow-up entry
- `wiki ingest` queues contested or low-confidence updates in `wiki/reviews/pending.md`
- `wiki ingest` updates `wiki/SUMMARY.md`, `wiki/index.md`, and `wiki/log.md`
- `wiki ingest` canonicalizes `wiki/index.md` sections to avoid duplicate source headings
- `wiki query` searches markdown pages under `wiki/`
- `wiki query` returns a synthesized markdown answer with citations to wiki pages
- `wiki query --save` writes `wiki/queries/<slug>.md`
- `wiki query --save` updates `wiki/synthesis/query-insights.md`
- `wiki query --save` captures a condensed query insight in `keeper/MEMORY.md`
- `wiki query --save` propagates `Query Signals` into cited entity/concept/source pages
- `wiki query --save` updates `wiki/synthesis/map.md`
- `wiki query --save` updates `wiki/synthesis/maintenance-plan.md`
- `wiki query --save` can queue pending review items for promoting saved answers into maintained wiki pages
- `wiki query --save` updates `wiki/SUMMARY.md`, `wiki/index.md`, and `wiki/log.md`
- `wiki extension accept` returns a machine-readable goal acceptance summary
- `wiki extension tasks` returns a machine-readable local task batch for a town-issued goal
- Standing-watch task generation via `wiki extension tasks` emits a dedicated `standing-watch` task for recurring 24/7 topic checks instead of hardcoding one topic or mixing the pass with bootstrap fanout
- Reverse-document task generation via `wiki extension tasks` emits a dedicated `document-reverse-engineer` task when the goal explicitly asks to reverse engineer, deconstruct, or improve a finished/good document from its core logic
- `wiki extension tasks` emits a dedicated planning task when health or goal wording indicates planning pressure
- Worker context hydration via `wiki extension context` returns a machine-readable worker context bundle derived from book-local policy, Keeper memory, routines, and relevance-ranked durable pages
- Standing-watch context via `wiki extension context` hydrates tasks with `skills/standing-watch/SKILL.md`, prior watch decisions, baseline counts, and a marker-output contract
- `wiki extension context` hydrates reverse-document tasks with `skills/document-reverse-engineer/SKILL.md` plus synthesis, claim-audit, memory, and review support skills
- Result persistence via `wiki extension persist` accepts a JSON `BookResult` or MoonClaw `mooncode-book-result` envelope, appends it to `wiki/synthesis/observations.md`, records evidence in `wiki/synthesis/evidence.md`, syncs non-durable memory candidates into Keeper memory, promotes immediately-safe durable candidates into target pages, stages review-gated durable candidates, refreshes `keeper/INSIGHTS.md`, updates the maintenance plan, and can queue review
- Standing-watch history in `wiki extension persist` records results into `wiki/history/standing-watch.md` when the summary includes the required decision, source-count, fact-count, changed-page, and `book_changed` markers
- Operational watch handling in `wiki extension persist` treats no-change and failed standing-watch cycles as operational records, not evidence progress, unless the result reports durable page or review changes
- Raw envelope materialization in `wiki extension persist` turns complete raw research envelopes into durable source/entity/concept/synthesis pages, including recovery from generic provider completion text when all required `raw/bootstrap/` artifacts exist
- Debug journaling in `wiki extension persist` appends a detailed classification entry to `wiki/history/debug-journal.md`, including artifacts, memory candidates, and explicit notes when a result was only administrative
- Town catalog export via `wiki extension catalog` returns a machine-readable town catalog record with id, purpose, workspace root, memory scope, tags, and skills
- `wiki extension summary` returns page/review counts plus Keeper/evidence counts and a compact state summary
- `wiki extension health` returns backlog, low-confidence claim, crowded-working-memory, and missing-evidence health signals for the book
- `wiki review list` enumerates pending review ids/kinds/status/titles
- Approving items via `wiki review approve` moves items from pending to approved, promotes approved changes into synthesis/claims/pages, updates linked evidence status, refreshes the synthesis map, and refreshes Keeper insights
- `wiki review approve` promotes approved query insights into cited entity/concept/source pages
- `wiki review reject` moves items from pending to approved with rejected status
- `wiki lint` detects orphan pages
- `wiki lint` detects pages missing from `wiki/index.md`
- `wiki lint` detects placeholder sections still left in `wiki/index.md`
- `wiki lint` detects source pages missing a raw-source link
- `wiki lint` detects time-sensitive stale wording with no explicit date markers
- `wiki lint` detects simple contradictory `X is Y` claims across pages
- `wiki lint` detects missing concept pages implied by existing content
- `wiki lint` detects weak synthesis/claim coverage for source pages
- `wiki lint` detects low-confidence claims that are not queued for review
- `wiki lint` detects review backlog growth from multiple active low-confidence claims
- `wiki lint` detects crowded Keeper memory
- `wiki lint` detects missing evidence capture when observations exist without evidence records
- `wiki lint` detects durable pages missing a MoonBook metadata block with `moonbook_type` and `review_status`
- `wiki lint` appends a lint pass to `wiki/log.md`
- `watch` performs an initial build, then polls for source/config changes
- `watch` supports `--dest-dir`
- `watch` supports `--open`
- `watch` accepts `--watcher poll|native`
- `watch --watcher native` currently falls back to the poll backend with an explicit notice
- `watch` rebuilds when files under `book.src/` or `book.toml` change
- `serve` and `watch` ignore paths matched by the book root `.gitignore`
- writes `book.json` manifest into the build directory
- `test` counts Rust fenced blocks in the loaded book
- `clean` removes the generated build directory and reports removal stats

## Config And Domain Model

Implemented config fields:

- `book.title`
- `book.authors`
- `book.src`
- `book.language`
- `book.multilingual`
- `book.description`
- `build.build-dir`
- `build.create-missing`
- `build.use-default-preprocessors`
- `rust.edition`
- dynamic `output.*` JSON access via `Config::read`
- dynamic `preprocessor.*` JSON access via `Config::read`
- `output.html.additional-css`
- `output.html.additional-js`
- `output.html.cname`
- `output.html.input-404`
- `output.html.site-url`

Implemented book model behaviors:

- `Book`, `BookItem`, `Chapter`, and `SectionNumber`
- depth-first item iteration
- flattened chapter enumeration
- draft chapters via `path = None`
- chapter display names with section numbers
- mutable chapter tree transforms via `for_each_mut` and `for_each_chapter_mut`

## SUMMARY.md Parsing

Implemented cases:

- top-level title from `# Summary`
- numbered chapters from `- [Title](path.md)` and `* [Title](path.md)`
- nested numbered chapters by indentation
- part titles from `# Part Name`
- separators from `---`
- separators preserved at nested chapter depth
- prefix chapters before numbered sections
- suffix chapters after numbered sections
- numbering continuity across separators and part titles
- empty destinations as draft chapters, for example `[Draft]()`
- duplicate chapter file detection anywhere in the summary
- HTML comment line skipping
- ignoring `## ...` subheaders instead of treating them as part titles
- absolute chapter paths loaded from disk and normalized back relative to `src/`

Implemented loader/preprocessor behaviors tied to summary data:

- chapter parents recorded in `parent_names`
- `README.*` chapter paths normalized to `index.*` for rendered output
- `source_path` preserved while the rendered path uses the normalized location
- optional creation of missing chapter files when `build.create-missing = true`

## HTML Shell And Navigation

Implemented page shell behaviors:

- offline **Search this Book** page generated from SUMMARY chapters, with local
  literal search, source excerpts, nested chapter links and paged results. See
  [Static book search](STATIC_BOOK_SEARCH.md)

- generated `index.html`
- generated chapter HTML pages
- static inline stylesheet
- sidebar table of contents
- current-page highlighting
- nested navigation lists
- part titles in sidebar
- separators in sidebar
- previous/next page navigation
- chapter breadcrumbs from `parent_names`
- relative navigation links from nested pages

## Markdown Rendering

Implemented block-level cases:

- ATX headings `#` through `######`
- paragraphs with line joining
- unordered lists
- ordered lists
- ordered list start numbers, for example `3. item` -> `<ol start="3">`
- nested unordered/ordered list hierarchies
- blockquotes with `> `
- horizontal rules from `---`
- fenced code blocks with language/modifier info strings
- GitHub-style pipe tables
- table alignment from `:---`, `:---:`, and `---:`
- raw HTML block passthrough

Implemented inline cases:

- emphasis with `*text*`
- strong with `**text**`
- emphasis with `_text_`
- strong with `__text__`
- nested strong+emphasis like `**_text_**`
- inline code spans
- inline links `[label](path.md#anchor)`
- reference-style links `[label]` plus `[label]: target`
- image syntax `![alt](path)`
- autolinks like `<https://example.com/>`
- footnote references `[^name]`
- raw inline HTML passthrough
- backslash escaping for inline text such as `\<escaped>`
- `.md -> .html` rewriting for local markdown links
- anchor preservation during link rewriting
- external URLs, `mailto:`, and fragment-only links left unchanged

## Heading And Anchor Behavior

Implemented heading behaviors:

- stable slug-based heading `id` generation
- duplicate heading disambiguation with `-1`, `-2`, ...
- heading self-links
- heading IDs derived from rendered inline text instead of raw markdown syntax
- heading slug generation preserves Unicode letters
- raw HTML comments inside heading text do not pollute slug generation

## Footnotes

Implemented cases:

- footnote definition extraction from chapter body
- footnote reference superscripts
- footnote section appended at end of rendered chapter
- backlink from footnote definition to reference
- footnote content rendered through the markdown renderer

## Assets

Implemented asset handling:

- markdown image sources collected from chapter content
- raw HTML `src` and `href` attribute values collected from chapter content
- local non-markdown assets copied from `src/` into the build directory
- relative asset references preserved in generated HTML
- configured `output.html.additional-css` files copied from the book root into the build directory
- configured `output.html.additional-js` files copied from the book root into the build directory

## HTML Config Extras

Implemented output.html extras:

- `input-404` custom input file selection, defaulting to `404.md`
- `input-404 = ""` to disable not-found output generation
- `site-url` base href injection for generated 404 output
- `cname` writing to a root `CNAME` file in the build output
- `additional-css` link tag injection into generated pages
- `additional-js` script tag injection into generated pages

## Code Blocks

Implemented code-block metadata:

- comma-separated code info parsing
- language class, for example `language-rust`
- modifier classes, for example `ignore editable`

Implemented MoonBook code-block rendering:

- Rust blocks render as playground blocks by default
- `noplayground` disables playground wrapping
- `editable` is preserved on Rust code blocks
- generic non-Rust hidden lines with default `~` prefix
- explicit hidden-line prefix via modifiers like `hidelines=!!!`
- Rust hidden-line processing for `#`-prefixed lines
- Rust escaping for `## ...` to visible `# ...`
- Rust pass-through for attribute lines like `#[attr]`
- hidden lines wrapped in `<span class="boring">`

## Raw HTML

Implemented raw HTML handling:

- raw HTML is preserved instead of escaped
- raw HTML `href` and `src` attributes participate in `.md -> .html` rewriting
- raw HTML `href` and `src` values participate in asset discovery/copying

## Rabbita Bookkeeper Operator

Implemented operator behavior:

- turns the Bookkeeper record/review surface into a visible Select → Authorize
  → Review → Verify journey.
- derives one ordinary-language next action from the durable Bookkeeper state.
- keeps raw mutation JSON, less-common operations and diagnostics behind an
  evidence/advanced-operations disclosure.
- treats missing named-human authority as a blocked state with an exact CLI
  recovery step instead of granting authority in the browser.
- exposes icon-led navigation with text labels, tooltips, keyboard focus,
  44-pixel controls, live outcome announcements and reduced-motion behavior.
- preserves the existing durable replay and governed mutation endpoints.

The focused journey assertion lives beside the Rabbita package. The complete
browser-to-durable-store scenario remains the release qualification in
`docs/qualification/UI_TO_UI_USE_CASES.md`.

## Known Non-Parity Areas

Not implemented yet:

- complete MoonBook theme system
- advanced search/theme configuration (the static chapter search is implemented)
- advanced print configuration and native PDF export. The bounded EPUB exporter
  is implemented as a dedicated native entrypoint
- live reload websocket for `serve`
- true native filesystem watcher backend
- stronger `book test` rendered-output behavior
- external preprocessors and renderers
- complete MoonBook config coverage
- complete markdown edge-case coverage
- redirect generation
- full built-in theme asset pipeline
- complete Rabbita parity with every built-book and skill-management surface

- Reader notebook includes explicit chapter read/unread tracking, a SUMMARY-ordered unread queue and browser-local resume. See [Reader notebook](READER_NOTEBOOK.md#track-reading-and-resume).
