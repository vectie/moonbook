# MoonBook Architecture

MoonBook combines a MoonBit-native static book toolchain, a persistent wiki workspace, a governed Bookkeeper acceptance boundary, and portable agent packaging inside one module (`vectie/moonbook`). Detailed per-file breakdowns live in [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md), while ownership rules and release gates live in [PRODUCT_CONTRACT.md](PRODUCT_CONTRACT.md) and [EXECUTABLE_BOOK_BOUNDARY.md](EXECUTABLE_BOOK_BOUNDARY.md).

## Module Dependencies

The root `moon.mod` declares a native-preferred MoonBit module (`preferred_target = "native"`). Its five external imports cover shared suite conventions (`vectie/moonlib`), document extraction such as DOCX parsing (`vectie/moonleaf`), async and filesystem primitives (`moonbitlang/async` and `moonbitlang/x`), and archive packaging for EPUB and agent bundles (`hustcer/fzip`).

## Package Structure

Packages under the repository root separate rendering, wiki maintenance, governance, and UI concerns.

| Package | Responsibility |
| --- | --- |
| `core/` | Book data model and `book.toml` configuration decoding |
| `summary/` | `SUMMARY.md` parsing, chapter numbering, separators, and draft entries |
| `driver/` | Book initialization, loading, preprocessing, manifest writing, and build orchestration |
| `html/` | Chapter HTML rendering, navigation shells, asset rewrites, offline search, and print views |
| `page_compare/` | Line-level diffing across maintained pages |
| `native_wenyu_import/` | Local structured collection import into book workspaces |
| `wiki/` | Workspace bootstrap, ingest, query, review queues, lint, standing-watch, skills, Skill Hub, and site projections |
| `keeper/` | Bounded working memory (`keeper/MEMORY.md`, `USER.md`, `WORKING.md`, `POLICY.md`, `INSIGHTS.md`) and health snapshots |
| `reader_projection/` | Public `moonbook.reader_projection.v1` contract for Learn, Apply, and Research views |
| `bookkeeper/` | Deliverable candidates, typed decisions, immutable accepted bundles, outcome linkage, Three-Gap assessments, and non-applying receipts |
| `bookkeeper_store/` | Native append-only journal, deterministic restart replay, human-authority grants, atomic snapshots, and UI projection state |
| `policy_artifact_store/` | Policy artifact persistence and local verification fixtures |
| `flow_attestor/`, `packhost/` | Schema identity, digest checks, and non-activating handoff boundaries for MoonFlow and extension packs |
| `agent/` | Content-addressed `.moonbook-agent` (`moonbook.agent_bundle.v1`) pack, inspect, verify, diff, merge, import, upgrade, and rollback |
| `cmd/main/` | Primary CLI (`book`, `wiki`, `skill`, `pack`, `agent`, `doctor`, `build`, `serve`, `watch`) |
| `cmd/*` adapters | Thin entrypoints for `epub`, `verify`, `moonbook_adapter`, `moonflow_adapter`, `moonflow_attestor`, `policy_artifact_adapter`, and `outcome_lessons` |
| `ui/rabbita-book/` | Rabbita browser application mounted at `/apps/moonbook/` during `serve` |
| `internal/` | Shared filesystem, path, local HTTP server, and polling-watcher helpers |

Eight focused integration test packages (`chapter_connections_tests/`, `chapter_outline_tests/`, `epub_export_tests/`, `local_import_tests/`, `local_projection_tests/`, `notebook_tests/`, `static_search_tests/`, and `whole_book_tests/`) cover end-to-end book and reader workflows.

## Data and Control Flow

### Static Book Build and Serve

1. `cmd/main` loads `book.toml` through `core/` and hands control to `driver/`.
2. `summary/` parses `SUMMARY.md`, normalizes `README.md` paths to `index.*`, and validates chapter uniqueness.
3. `html/` renders chapters, offline search assets, and `__moonbook/print.html`, then copies authored `site/` files into `book/site/`.
4. For wiki workspaces, `wiki/` emits generated marketing, journal, course, reader, and skill views under `book/site/generated/` and compiles `ui/rabbita-book/` into `<build-dir>/apps/moonbook/`.
5. Running `serve` binds a local HTTP server that hosts static pages at `/`, mounts the Rabbita operator console at `/apps/moonbook/`, and handles Bookkeeper API requests under `/api/bookkeeper/**`.

### Raw-First Wiki Maintenance

1. External workers or local imports stage immutable evidence under `raw/` and `raw/bootstrap/`.
2. Running `wiki ingest` materializes durable pages under `wiki/sources/`, `wiki/entities/`, `wiki/concepts/`, and `wiki/synthesis/`, sending low-confidence or contested items to `wiki/reviews/pending.md`.
3. Subsequent `wiki query`, `wiki review`, and `wiki lint` runs update synthesis summaries, approved records, and Keeper memory without mutating raw evidence.
4. Standing-watch checks compare new evidence against the current baseline and append decision records to `wiki/history/standing-watch.md`.

### Bookkeeper Three-Gap Closure

1. External deliverables and observed outcomes enter through `moonbook/bookkeeper.outcome.submit@0.1.0` and close internally via `moonbook/bookkeeper.outcome.close@0.1.0`.
2. `bookkeeper/` and `bookkeeper_store/` append intent, execution, and outcome gaps to the journal and refresh `.moonbook/bookkeeper/ui-state.json`.
3. Named human reviewers inspect and decide queued items through the CLI or Rabbita console.
4. Approved capability proposals emit versioned, non-activating handoff receipts for MoonFlow and MoonCode. No receipt grants automatic execution or promotion.

## Boundaries and Public Interfaces

MoonBook owns accepted book truth, source provenance, wiki pages, review history, projections, seeded `SKILL.md` templates under `seed/`, and Bookkeeper records. External MoonSuite products hold separate responsibilities: MoonClaw executes bounded agent tasks and writes raw research envelopes, MoonTown schedules recurring and cross-book work, MoonDesk renders desktop editing surfaces, MoonFlow evaluates reviewed proposals in canary or shadow mode, MoonCode performs reviewed code changes, and MoonGate observes runtime telemetry.

Suite consumers read typed file contracts instead of scraping rendered HTML:

| File path | Contract |
| --- | --- |
| `state/state.json`, `book/site/generated/book-state.json` | `moonbook.book_state.v1` snapshot |
| `book/knowledge/{manifest,graph,pages}.json`, `book/site/generated/knowledge-bundle.json` | `moonbook.knowledge_bundle.v1` knowledge export |
| `book/site/generated/reader-state.json` | `moonbook.reader_projection.v1` reader views |
| `.moonbook/bookkeeper/ui-state.json` | `moonbook.bookkeeper.ui.v1` operator projection |
| `*.moonbook-agent` | `moonbook.agent_bundle.v1` portable agent archive |

Optional runtime packs (`moonclaw`, `moontown`) install through `moonbook wiki enable <extension>` and never become hard dependencies of core book builds. For CLI usage and directory layouts, see [CLI_AND_LAYOUT.md](CLI_AND_LAYOUT.md). For verification ownership by package, see [RESPONSIBILITY_AND_TESTABILITY.md](RESPONSIBILITY_AND_TESTABILITY.md).
