# Can I still use this instruction? Implementation plan

The [field tests](MOONBOOK_NEXT_REVIEW.md) at `08d8718` define the baseline.
Keep Markdown readable, the local book authoritative and private notes out of
exports. Separate an observation, a reviewed claim and a use of that claim.

| Phase | Change | Exit test |
| --- | --- | --- |
| 1. Review across editions | Bind a challenge to the incoming edition, preserve the previous decision and record reasons | Open → closed → open queues exactly once. Rejection and approval preserve previous evidence. |
| 2. Reading | Bring the decision, challenge, source references and affected instructions into Search and inspection | Find October and July from Atlas or its linked instruction without changing ranked results. |
| 3. Capture | Select exact body text from Search or a collection. Use source links for suggestions | A generated summary never blocks its original extract. Repeated quotes need an explicit location. Stale selections fail. |
| 4. Shared edits | Preview relationships together. Keep, reattach, retire or leave them unresolved. Repair external edits | One page edit preserves local notes and both histories. No silent transfer of support. |
| 5. Check receipts | Reuse exact retries, reconcile changed submissions and distinguish verification from knowledge changes | A duplicate check creates zero extra evidence. Missing and stale baselines remain visible. Failed checks cannot advance verification. |
| 6. Qualification | Replay the failures in temporary books, verify the reader, inspect interfaces, document results and push to main | Native and reader suites, CLI, HTTP and build checks pass. |

The work stays inside MoonBook. A scheduled run, the owner's external edits
and named lesson adoption retain their existing authorities.

## Implementation record · 12 December 2026

All six phases were exercised in temporary books. The original four
counterexamples now have regression coverage.

```text
retained edition → maintained source → scoped claim ⇄ review with reason
                           │               │                 │
                           │               └── decision ─────┤
                           ↓                                 ↓
                 selected passage → confirmed use → Search and inspection
                                         ↑                   │
                          verify edit or reattach ← preview all uses
                                         │
                            unresolved uses → later repair

producer run + book baseline → receipt → check history and evidence
                                  ├── review queue → human decision
                                  └── measured change → next baseline
```

| Phase | What changed | Evidence |
| --- | --- | --- |
| 1 | A distinct edition can reopen a superseded or rejected claim. Exact replays reuse the edition. | [Four-edition test](../wiki/claim_rules_wbtest.mbt) approves July, rejects October with a reason and approves November. Each import runs twice. |
| 2 | [Search](SEARCH_THIS_BOOK.md) links the last decision and open challenge to the instruction, even when its citation points to April. | CLI and live HTTP search for `route` returned July and October. Review inspection returned both maintained sources and the register. |
| 3 | [Capture](PASSAGE_REVIEW.md) transfers the selected range and checks the snapshot. Claim links supply suggestions. | April's plain quote selected the original extract. [Range tests](../wiki/passage_review_wbtest.mbt) cover repeated wording and earlier v1 records. |
| 4 | A single preview covers the other uses of the edited sentence. Unresolved is the default. | The CLI changed the route once, left October unresolved and reattached it to the existing sentence. Both uses then named the same wording. |
| 5 | [Receipts](WIKI_WORKFLOW.md#count-each-check-once) separate attempts, matching baselines and changed knowledge. | Two CLI retries left one check, one observed evidence entry and no knowledge change. [Tests](../wiki/watch_receipts_wbtest.mbt) cover collisions, distinct runs, a durable update, failure and stale baselines. |
| 6 | Checked the native CLI, HTTP routes, reader module, generated interfaces and sample build. | 1,173 native tests and 299 reader tests passed, including all 38 asynchronous reader cases. Release JS and the example book built successfully. |

## Reproduce the checks

Run the [three-edition example](MOONBOOK_NEXT_REVIEW.md#replay-the-first-test).
Repeat the October ingest and confirm that just one challenge remains. Follow
the [passage walkthrough](PASSAGE_REVIEW.md) to add a linked instruction.
Run the native suite first so it writes the collection fixture used by the
reader tests.

```sh
export MOONBOOK_ARCHIVE_EVIDENCE="$(mktemp -d)"
export MOONBOOK_COLLECTION_WIRE="$MOONBOOK_ARCHIVE_EVIDENCE/collection.json"
moon test --target native --strip -j 2
moon -C ui/rabbita-book test --target js
moon -C ui/rabbita-book build --target js --release --frozen
moon info && moon fmt
moon -C ui/rabbita-book info --target js && moon -C ui/rabbita-book fmt
```

## Limits

Decisions come from recorded editions and links. Search can miss unlinked
paraphrases. The reader selects repeated words in the complete page and
checks the surrounding text there. MoonBook stores an offset, line, excerpt
and revision, without a second copy of the page. A human decides whether
support transfers. The standing watch checks a local revision and leaves
external verification to the producer and reviewer.

The qualification used controlled examples and automated reader tests.
No installed library was migrated. Time saved and missed changes on real
books remain unmeasured.
