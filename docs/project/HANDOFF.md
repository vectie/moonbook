# MoonBook Engineering Handoff

## 2026-12-25 · Visible notes in research recall

The optional `visible` list in `wiki recall-notes` contains the owner's
receipt IDs already represented by evidence cards. Exclude those IDs before
ranking. Compare trimmed title and body as a pair, keeping revised content
eligible. The station still verifies the selected source and opens it on
demand. The index does not grant visibility or delete original pages.

## Question-directed note recall

`wiki recall-notes REQUEST.json` ranks a newest-first index containing
`question` and `notes` with `id`, `title` and `text`. It returns matching
IDs and removes repeated title/text pairs. Chinese questions use overlapping
two-character terms. The caller supplies only the current owner's visible
notes and verifies the selected source receipts before exposing any text.
An empty ranking means no lexical match. Keep the original Book intact.

## 2026-12-20 · Research readback

Use `wiki source-receipt ROOT wiki/sources/PAGE.md` to verify the retained
reference and SHA-256 after ingest. The generated claims register can outgrow
the single-page read limit. A large register leaves lexical ranking while claim
reviews remain available through the review context. Ordinary unreadable
sources still fail a scan. A failed CLI query now exits nonzero.

## 2026-12-15 · Research retention

Keep research receipts bound to the local committed forecast, source prefix and model route. Changed input invalidates recall. Group discovery participation and an individual's verified method regression are separate observations. Neither belongs in the first variable extraction step.

This note records the repository entry points, verification commands, and operational constraints needed to continue work safely in `vectie/moonbook`.

## 2026-12-14 · Experience and feedback

- Keep [exploration and method review](../GOVERNED_METACOGNITION.md#research-feedback) separate. A rejected hypothesis may come from an excellent test. The current mood fields share inputs, so never use them as independent reward and loss labels.

- A new verdict evaluates the previous hypothesis. Attribute it to that exact parent. Preserve open and unrelated observations as unscored. Recompute the short state from committed comparisons and count only prior choices in the next decision prompt. A second independent state file can double count on retry.
- Keep the individual evidence, mood and preferences out of public messages. See [the reconstruction rules](../GOVERNED_METACOGNITION.md#what-carries-across-a-restart).

## 2026-12-14 · Inquiry recall

- A pending result or a line in `keeper/WORKING.md` does not prove that the next researcher can remember it. Check `wiki keeper recall` from a new Town after reauthorizing the original Book and raw log. Expect no unread text, an unchanged revision and no new provider work.
- Keep past quotations **and** past comparisons out of variable extraction. Recall both at comparison time. The final choice can change the preferred action without rewriting the evidence. A changed prefix, foreign Book, wrong parent or modified pending reading cannot advance the old chain. See [the memory contract](../GOVERNED_METACOGNITION.md#private-inquiry-memory).

## Entry Points

Start from [../../moon.mod](../../moon.mod) to inspect module metadata and dependencies (`preferred_target = "native"`). Primary CLI commands (`book`, `wiki`, `skill`, `pack`, `agent`, `doctor`, `build`, `serve`, `watch`) live under `cmd/main/`, while focused suite adapters and utilities live in `cmd/epub/`, `cmd/verify/`, `cmd/moonbook_adapter/`, `cmd/moonflow_adapter/`, `cmd/moonflow_attestor/`, `cmd/policy_artifact_adapter/`, and `cmd/outcome_lessons/`. The Rabbita operator console lives under `ui/rabbita-book/` and mounts at `/apps/moonbook/` when serving a workspace.

Key reference documents cover product and verification boundaries:

- [../PRODUCT_CONTRACT.md](../PRODUCT_CONTRACT.md) defines maturity, Bookkeeper Three-Gap rules, and release gates.
- [../ARCHITECTURE.md](../ARCHITECTURE.md) and [../SYSTEM_ARCHITECTURE.md](../SYSTEM_ARCHITECTURE.md) document module layout, data flow, and package boundaries.
- [../RESPONSIBILITY_AND_TESTABILITY.md](../RESPONSIBILITY_AND_TESTABILITY.md) maps each package to its proportional test obligations.
- [../CLI_AND_LAYOUT.md](../CLI_AND_LAYOUT.md) lists CLI commands and workspace output paths.
- [../PORTABLE_TOWN_HANDOFF.md](../PORTABLE_TOWN_HANDOFF.md) covers MoonTown portable handoff behavior.

## Build and Verification Commands

Run all commands from the repository root (`/Volumes/Vectie/Codespace/moonbook`).

### Routine Check and Native Test Suite

```sh
moon check
moon test --target native --strip -j 2
```

Use `--strip -j 2` for routine native runs and release-gate checks. Stripping skips expensive native debug-symbol generation in the large `wiki` package while executing identical assertions, and `-j 2` prevents concurrent compilation of large native test drivers. Omit `--strip` only when debugging a native stack trace.

### Refreshing Snapshots, Interfaces, and Formatting

```sh
moon test --target native --strip -j 2 --update
moon info && moon fmt
```

Inspect `.mbti` diffs after `moon info` to confirm that public package interfaces changed only when intended.

### Targeted Package Verification

```sh
moon test summary
moon test driver
moon test html
moon test wiki --target native --strip -j 2
moon test bookkeeper
moon test bookkeeper_store
```

Selecting a single `wiki/*.mbt` file still builds the package-wide whitebox and internal test drivers, so keep `--strip` on focused `wiki` runs too.

### Scripted Browser, Reader, and Smoke Checks

Additional regression tests live under `scripts/`:

```sh
node --test scripts/browser-inline.test.mjs
node --test scripts/reader-notebook.test.mjs
node --test scripts/static-search.test.mjs
node --test scripts/whole-book.test.mjs
node --test scripts/lesson-rehearsal.test.mjs
scripts/test-lesson-comparison.sh
scripts/fresh-suite-extension-smoke.sh
```

## Operational and Development Notes

MoonBook must build and run as a standalone checkout without sibling MoonClaw, MoonTown, or MoonDesk source trees. Set `MOONBOOK_MODULE_ROOT` only when a built executable cannot infer the checkout containing `ui/rabbita-book`.

Keep `moon.mod` as the root module manifest and avoid recreating legacy `moon.mod.json` files. Keep `cmd/*` roots thin so domain rules stay inside cohesive packages (`wiki/`, `bookkeeper/`, `bookkeeper_store/`, `flow_attestor/`), and split `ui/rabbita-book/main/` modules by operator responsibility.

Authority and promotion boundaries stay strict across CLI and UI surfaces. The browser cannot install reviewer authority, so missing authority must remain a blocked state with a CLI recovery command. Bookkeeper and MoonWiki never auto-promote capabilities, and no handoff receipt authorizes execution or activation.

Raw sources (`raw/`), accepted wiki truth (`wiki/`), authored source sites (`site/`), and generated projections (`book/site/generated/`) remain distinct directories. Seeded `SKILL.md` files come from `seed/` templates and stay readable before any runtime executes.

Ordinary Bookkeeper review and replay recovery pass local L2 checks. Cross-product L3 closure, integrated Leaf/runtime/browser qualification, and remaining release gates are tracked in [../PRODUCT_CONTRACT.md](../PRODUCT_CONTRACT.md) and [../qualification/UI_TO_UI_USE_CASES.md](../qualification/UI_TO_UI_USE_CASES.md).

Before changing the compiler toolchain or skipping test coverage during a slowdown investigation, record `moon version --all`, the exact test command, elapsed time, and peak memory.
