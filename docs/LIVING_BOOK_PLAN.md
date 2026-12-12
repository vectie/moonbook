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
