# What changed since we made this decision?

MoonBook product review · 12 December 2026 · tested at `498f6fc`

See the [implementation and replay](REVISITING_ANSWERS_PLAN.md) for current
behavior. The findings below describe the baseline.

The [last release](QUESTION_TO_DECISION_PLAN.md) separated private reading
from approval. The next question comes from the [field review](FIELD_REVIEW_2026_12_12.md).
If a researcher changes one assumption, can they see which conclusion changes,
why it changes and what they still need to check?

**Make the next check useful when evidence arrives.** Start with one
reviewed answer inside one book. Preserve what was known then, show the
evidence that matters now, and leave the decision to the reader.

## What a returning reader needs

> **Can Harbor expand from eight teams to twelve?**
>
> **Revisit the staffing assumption.** May's recommendation assumed two
> mentors. The June assignment names a third. Confirm that all three will
> cover the same shifts before committing to twelve teams.
>
> | | May | June scenario |
> | --- | --- | --- |
> | Assigned mentors | 2 | 3 |
> | Teams per mentor, assumed | 4 | 4 |
> | Nominal capacity | 8 | 12 |
> | If the third mentor cannot cover the shift | 8 | 8 |
>
> **Still unknown** · May describes an observed workload. It does not
> establish that four teams per mentor is sustainable. The June assignment
> does not establish attendance.
>
> **Check next** · Compare the first week's staffed shifts with the roster.
> Keep the eight-team recommendation for shifts with two mentors.

This is a proposed reading experience. The calculation assumes that
capacity scales linearly. The book should let a reader vary that assumption
without changing the evidence or committing to an expansion.

## Observed on the shipped CLI

I used disposable synthetic books. No installed library or private field
material was involved.

| Test | Observed result | Consequence |
| --- | --- | --- |
| Approve an eight-team limit with a next check for a signed third mentor assignment. Save the reading, then ingest that exact development. | June ranked first. Recheck reported a changed overview, `decisions_changed: false` and no pending review. The earlier recommendation still displayed as reviewed. | A meaningful new source can satisfy the stated next check while the old citation stays byte-identical. |
| Approve a twelve-team trial for June against May and June. | Both recommendations appeared as **Reviewed answer** under `Harbor pilot`. Adding a question mark removed both decision cards while lexical matches remained. | Readers must reconstruct the applicable conditions and remember the original phrasing. |
| Read Keeper memory after the second approval. | The older uncertainty remained as a separate bullet. The new next check ended at “Verify ...”. | A later worker can inherit a detached caveat and lose the action it needs to take. |
| Cite the overview and June source in a proposal for `Harbor staffing`. Approve, then immediately search again. | The new answer already requested a recheck. Approval had appended the answer to its own cited overview. | The system created its own evidence change. |
| Copy the unchanged `wiki/` tree into another directory with the same book name. Restore just the first private capture. | Both answers first requested rechecking. Restoring one JSON file restored just that answer's reviewed label. The Markdown was unchanged. | The visible status of an approved answer depends on a particular reader's private history. |

The [reader cards](../ui/rabbita-book/main/book_search_view.mbt#L315) and
[dated copy](../ui/rabbita-book/main/question_state.mbt#L109) both consume the
decision list. The copy uses the saved reading. That is valuable historical
behavior. A reader sharing it later needs to know if newer evidence has surfaced.
This observation comes from code inspection. The CLI tests did not exercise
the browser download.

## What to change in order

### 1. Keep approved evidence independent of private captures

At approval, preserve the minimum evidence needed for replay in the book's
existing review record. Include the selected passage, source revision,
decision references, public conditions and the authored next check. Keep the
private search text, unused hits, notes and rationale local. Preview exactly
what will become shareable.

Separate the source passage from the generated answer that cites it.
For a synthesized overview, follow its evidence back to the maintained
sources where possible. If the author deliberately cites an original
paragraph there, compare that paragraph and its context. Preserve existing
full revision checks during review. Distinguish a missing legacy capture
from a changed quotation or a changed conclusion.

Start at [approval](../wiki/review.mbt#L271) and
[validation](../wiki/question_review.mbt#L123). **Pass when** approving a
proposal cannot invalidate itself, a copied book can verify a new approval
without private captures, and changing the decisive passage still raises a
specific warning. Never invent bindings for old records.

### 2. Make one decision recognizable across readings

Give an answer a stable identity independent of question wording. Reuse
the [lesson history approach](REVIEWED_OUTCOME_LESSONS.md) for revision
links and explicit applicability. At review, show the earlier answer and
offer to revise it, keep both under different conditions or leave the
relationship unresolved. Keep the older answer accessible by date.
Normalize harmless punctuation for discovery. Offer paraphrases as
suggestions that the reader can inspect.

Let Search, the overview, the dated copy and Keeper refer to that same
decision. Replace the [flattened memory entry](../wiki/keeper_memory.mbt#L96)
with a short reference that preserves the applicable condition and next
check together. A bounded memory entry should point to the full answer
before dropping a qualification.

**Pass when** both spellings find Harbor. Two mentors and three mentors
lead to different scoped answers. Missing shift coverage yields a question.
May remains recoverable. A revision leaves zero orphaned memory bullets.

### 3. Compare new evidence against the next check

Extend [recheck](../wiki/questions.mbt#L119) with a separate list of new
candidate passages. Show why each one might affect a recorded assumption.
An agent can search beyond the first three results, compare dates and
entities, and find wording such as “additional coach assigned” for a
third-mentor check. Keep the exact quote visible. A reader can dismiss the
match, request more evidence or revise the answer.

An unrelated roster, a duplicate import and an updated overview should
create no repeated work. A changed passage can reopen a dismissed match.
Keep ordinary reading and saving free of review writes. Start with a
reader-initiated recheck and reuse the existing watch receipts for later
checks. No new scheduler is needed.

**Pass when** June is surfaced once even with May unchanged and June
outside the top three. A draft assignment, a signed assignment for another
pilot and a cancelled shift must remain distinguishable. A match alone
cannot approve expansion.

### 4. Close the loop with observed outcomes

Let the reader compare two assumption sets against the same evidence,
then record the staffed shifts and actual number of teams served. Use the
existing [passage outcome](PASSAGE_REVIEW.md) where an instruction was
changed. Carry the example and counterexample into lesson review only when
the author chooses to teach them.

**Pass when** changing only available mentors from three to two restores
the eight-team scenario. Neither simulation changes the book. A later
observation can challenge the assumed ratio without erasing the decision
made in June.

## Reproduce the baseline

Initialize a temporary book. Ingest `raw/May.md` with the heading
`# Harbor pilot`, a blank line and these two lines.

```text
Eight teams tested Harbor. Two mentors covered four teams each.
No extra mentoring shifts were available.
```

Use the [question workflow](QUESTION_TO_DECISION_PLAN.md#cli-and-local-api)
to save `Harbor pilot`. Propose and approve the following answer, then save
the same search again. Keep the two capture IDs distinct.

```json
{
  "operation": "propose",
  "id": "<first capture ID>",
  "citations": ["wiki/sources/harbor-pilot.md"],
  "conclusion": "Keep Harbor at eight teams until a third mentor is available.",
  "scope": "Four teams per mentor, with two mentors available.",
  "uncertainty": "A new shift could cover another four teams.",
  "next_check": "Look for a signed third mentor assignment."
}
```

Ingest `raw/June.md` with heading `# Harbor pilot staffing update`, a blank
line and “Signed third mentor assignment for Harbor pilot. Three mentors now
cover four teams each from June.” Recheck the second capture. Save again
and approve a twelve-team trial using both source pages. Compare
`Harbor pilot` and `Harbor pilot?`, then inspect `keeper/MEMORY.md`.

For the circular citation test, repeat under `Harbor staffing` with the
overview and June selected. For the portability test, copy only `wiki/`
to a fresh directory with the same basename. Run the original query before
and after restoring only the first capture in `.moonbook/questions/`.

Measure whether the decisive passage was found, irrelevant prompts per
decision, and time to explain what would change the answer. These fixtures
establish specific gaps. They do not measure prevalence in real research.
