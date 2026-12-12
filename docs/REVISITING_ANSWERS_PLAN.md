# Revisit a decision when the evidence changes

The [Harbor experiment](MOONBOOK_REVISITING_ANSWERS.md) at `498f6fc`
defines the starting point. A reviewed answer should survive copying the
book. Reading and simulation stay free of writes. Changes to guidance
require human review.

| Phase | Work | Exit test |
| --- | --- | --- |
| 1. Independent evidence | Preview exact passages and store their revisions with the review. Separate authored evidence from generated answers. | Copy just the wiki, remove the private capture and check the answer. A changed passage is distinct from a missing source. Approval leaves its own evidence valid. |
| 2. History | Bind revisions to an earlier decision. Distinguish replacement, coexistence and unresolved relationships. Keep one bounded Keeper reference per active version. | Punctuation finds the same answer. May remains readable after June. No detached caveat survives a new revision. |
| 3. Reconsideration | Compare the recorded next check against passages beyond the search window. Give each match a disposition. | June surfaces once. Different projects, repeated imports and dismissed text do not create repeated work. Changed text can return. |
| 4. Scenarios and outcomes | Compare capacity assumptions against one decision, then separately record observations and revisit linked instructions. | Three mentors at four teams yield twelve, two yield eight. Simulation changes no book state. Observations retain the original reasoning. |
| 5. Qualification | Replay the examples, test native and reader paths, check interfaces and publish. | Document results and limits here. |

Keep the current CLI, local HTTP host, Markdown, review authority and lesson
adoption process. Reuse existing watch and passage records.

## What the reader does

1. Search for **Harbor pilot**. Save the result privately. Select May's
   source, write the conclusion, scope, uncertainty and next check, then
   inspect the proposed public wording and quote. Submit it for review.
   Approval checks the captured revisions and claim context again.
2. Save a reading after approval. Once June arrives, reopen that reading
   under **Saved questions**. Choose **Recheck against the current book**.
   The original reading stays intact. A passage can matter even when
   the cited May page and reviewed decision are unchanged.
3. Read the quote, matched terms and scope. **Investigate further** marks
   the match locally. **Dismiss this match** hides that version of the
   passage. **Save with this passage** starts a fresh reading with the quote
   selected, even when the page fell outside the search results.
4. Choose **Use this answer** to compare assumptions or propose a change.
   A revision retires the selected answer from current guidance. Choose
   coexistence when two conditions apply, or leave the relationship unresolved.
   **Compare versions** shows the earlier evidence and any local observations.
5. Compare the alternatives, then preview what actually happened. Saving
   that observation leaves the approved text untouched. If an existing
   passage use cites the same words on the same page, preview its outcome
   separately. The [passage workflow](PASSAGE_REVIEW.md) still controls
   that write. [Teaching or adopting a lesson](REVIEWED_OUTCOME_LESSONS.md)
   is a separate editorial decision.

## Data flow and ownership

```mermaid
flowchart TD
  S[Maintained source pages] --> Q[Search]
  Q -->|Save| P[Private reading]
  P -->|Select passages and public wording| R[Pending review]
  S -->|Verify revisions and claims| R
  R -->|Approve| A[Approved Markdown with passage evidence]
  A --> H[Version history]
  A --> G[Current guidance in overview and Keeper]
  G --> Q
  A -->|Next check| C[Reader recheck]
  P --> C
  S --> C
  W[Latest watch receipt] --> C
  C -->|Follow a passage| P
  A --> T[Compare assumptions]
  T -->|Confirm observation| O[Private outcome]
  O --> H
  O -->|Preview separately| U[Passage outcome review]
```

A copied `wiki/` can check new approvals. The record contains a decision ID,
the earlier review link, a capture ID, public claims by reference and digest,
and each selected quotation with its page revision and paragraph digest.
After approval, an edit elsewhere on the page can leave the passage valid.
A missing source, a changed passage and changed surrounding text give
different warnings. Generated approved insights are excluded when choosing
overview evidence. Cite the underlying source for a generated conclusion.
Legacy records keep their original checks and may still need a private capture.

The raw operator Markdown can contain review reasons. Inspect it before
copying it to others. The standard published approval chapter omits both
the reason and the machine record. A dated text download uses public
decision fields at capture time. New private readings and observations
live in `.moonbook/questions/` and `.moonbook/decisions/` respectively.
They are local, unencrypted files. Back them up separately if needed.

## Requests

Use `moonbook wiki questions <root> <request.json>` or post the same object
to `/api/wiki/reviews/questions` on the local host. Start with the
[May example](MOONBOOK_REVISITING_ANSWERS.md#reproduce-the-baseline).

| Operation | Inputs and result |
| --- | --- |
| `propose` | Add `public_question` to replace private wording. If omitted, the saved question becomes the public title. Optional `quotes` maps captured paths to exact, unique passages of up to 2,048 characters. Inspect the suggested passage for each blank. Resubmit with `expected_digest` to queue it. |
| `history` | Provide `review_id` of any version. Inspect `versions`, newest first, including superseded records. |
| `recheck` | Provide capture `id`. Check `attention_required`, `changed`, `current_decisions`, `related`, `candidates`, `last_watch`, `outcomes` and `linked_uses`. This reads the book without writing. |
| `dismiss`, `investigate`, `follow` | Send the exact `review_id` and `candidate` from one match. Follow returns a fresh capture ID and the selected quote. |
| `scenario` | Compare count × rate against one review. Supply whole numbers as decimal strings from 0 through 1,000,000. An omitted `alternative_rate` keeps the initial rate. |
| `outcome` | Add `observed_count`, `observed` and `observation` to the scenario request. Preview, then resubmit with `expected_digest`. Difference is actual total minus the alternative estimate. Exact retries reuse the observation. |
| `events` | Supply `review_id` to inspect private dispositions and observations for that version. |

For a second proposal, use the fresh capture ID, add `previous` with the
prior review ID and set `relationship` to `revise`, `coexist` or `unresolved`.
Write the applicable conditions explicitly. A title suggestion never binds
two decisions by itself.

```json
{
  "operation": "scenario",
  "review_id": "<June review ID>",
  "assumption": "Teams served per staffed mentor",
  "base": "3",
  "rate": "4",
  "alternative": "2"
}
```

## Qualification and limits

All five phases passed the checks on 12 December 2026. The native suite
passed 1,186 tests. The reader passed 304 tests, including 38 asynchronous
cases. The frozen release build passed. Generated interfaces stayed unchanged.
See the [native cases](../wiki/decision_wbtest.mbt) and
[reader cases](../ui/rabbita-book/main/question_wbtest.mbt).

The disposable Harbor CLI replay found one June match, retained May in
history, left one current Keeper entry and verified June after copying
only `wiki/`. The local HTTP comparison returned 12 and 8. Two mentors
served six teams in the synthetic observation, two below the alternative.
The rebuilt static book contained the approved conclusion and omitted the
private observation and machine record.

Recheck scans maintained source lines once per request across the current
answers. It looks for a subject word in the title or line and two terms
from the next check, or one if only one remains. It recognizes a small
English vocabulary and flags some tentative or negative wording. It can
miss paraphrases, non-English phrasing and evidence spanning lines.
Dates, scope and exceptions require inspection. Rechecking is manual.
The latest book watch provides context only. The comparison assumes
linear scaling. These fixtures do not measure accuracy on a real library.
