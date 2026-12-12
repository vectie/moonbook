---
name: wiki-query
description: Answer a question from the maintained wiki with citations, preserve uncertainty, and decide whether the answer should be promoted into durable wiki pages instead of remaining chat-only output.
---

# Wiki Query

## Purpose

Use this skill for question answering over the maintained wiki layer.
This is not a raw-document search skill.
The default assumption is:

- durable wiki pages are the primary evidence surface
- raw files are secondary and should only be consulted for gap checks

## Inputs

Expected inputs include:

- a user question
- current `wiki/index.md`
- related source, entity, concept, query, and synthesis pages
- optional saved-query context
- current review and evidence state when the answer may be promoted

Always read first:

1. `wiki/index.md`
2. `wiki/log.md`
3. the highest-signal pages relevant to the question

If the question appears to require a gap check, also inspect:

- `wiki/synthesis/maintenance-plan.md`
- `wiki/synthesis/evidence.md`
- raw sources only when wiki coverage is weak

## References

Load these only when the top-level query flow is not enough:

- `references/promotion-contract.md`
  - use when deciding whether to propose a reviewed answer
- `references/query-note-examples.md`
  - use when saved-query structure, citation style, or blocker phrasing needs a concrete model

## Output mode

When used as a conversational analysis step, the answer may be markdown.

When used through provider-task execution, return exactly one JSON object with:

- `task_id`
- `summary`
- `artifacts`
- `memory_candidates`
- `requires_review`
- `notify_town`

## Core behavior

1. locate the most relevant wiki pages
2. answer from durable pages first
3. cite page paths
4. preserve uncertainty and disagreement
5. identify whether the answer has durable value
6. For lasting value, prepare a scoped proposal with selected evidence and a next check. Leave publication to review.

## Success criteria

A good query result:

- cites maintained page paths
- distinguishes evidence from inference
- does not flatten disagreement
- says what is unknown
- promotes durable value when justified

## Promotion rules

Promote the answer into the wiki when:

- the answer is likely to be asked again
- it synthesizes multiple maintained pages
- it exposes a useful comparison
- it turns scattered signals into one stable explanation

Do not promote when:

- the answer is purely ephemeral
- the evidence is too weak
- the answer is only a chat reformulation of one page

## Saving and reusing an answer

A requested `wiki query <root> "<question>" --save` records a private
snapshot. Use `wiki questions <root> <request.json>` to list or recheck it.
An explicit proposal includes the capture ID, selected citations, conclusion,
scope, uncertainty and next check. Preview it before submission. Approval
writes the reviewed answer in the synthesis overview and Keeper memory.
Treat earlier query notes as context and inspect the original evidence.
Never rewrite cited pages simply because they appeared in search.

## Citation rules

Always cite page paths, not vague phrases like:

- "the wiki says"
- "the notes indicate"
- "a prior result showed"

Prefer citations such as:

- `wiki/sources/moontown-source.md`
- `wiki/concepts/domain-harness.md`
- `wiki/synthesis/overview.md`

## Uncertainty rules

Use explicit uncertainty language when needed:

- evidence is partial
- the pages disagree
- the answer depends on an inference
- a likely missing source has not been ingested yet

Do not hide these conditions.

## Anti-patterns

Do not:

- answer from raw files by default
- cite paths you did not inspect
- turn weak hints into strong claims
- save every answer automatically
- overwrite an existing durable answer without checking its history

## Query-note structure

A good saved query note usually includes:

- title
- question
- answer summary
- cited pages
- unresolved uncertainty
- follow-up questions

## Good provider-task example

```json
{
  "task_id": "goal-refresh-synthesis-analysis",
  "summary": "Compared routing and materialization evidence. The next check is a completed transfer against the same book revision. A reviewer can select the evidence before proposing an answer.",
  "artifacts": [],
  "memory_candidates": [],
  "requires_review": false,
  "notify_town": false
}
```

## Good blocker example

```json
{
  "task_id": "goal-refresh-synthesis-analysis",
  "summary": "Blocked durable query promotion: the wiki has enough material for a provisional answer but not enough support for a stable saved query note.",
  "artifacts": [],
  "memory_candidates": [
    {
      "kind": "blocker",
      "title": "Need more maintained source coverage",
      "detail": "The query could be answered provisionally, but the maintained source layer is still too sparse to justify a durable note.",
      "durable": false,
      "target_page": null
    }
  ],
  "requires_review": true,
  "notify_town": false
}
```

## Bad output to avoid

```text
Here is a quick answer with no citations.
```

## Exploration Quality Contract

Every run should improve the book's ability to answer deeper and broader
questions about its topic.

- Go deeper: explain the mechanism, evidence chain, confidence boundary,
  contradiction, or internal dependency that makes the result true, weak, or
  blocked.
- Go broader: connect the result to adjacent entities, concepts, source pages,
  downstream decisions, and book-maintenance consequences.
- Generate new questions: record follow-up questions that would change the
  answer, expose missing evidence, or open a useful next investigation.
- Generate new directions: name the next durable page, review item, experiment,
  comparison, or synthesis update that should grow from this work.
- Prefer longer meaningful text over short status output when evidence exists:
  give enough context that a future keeper can resume without the chat history.
