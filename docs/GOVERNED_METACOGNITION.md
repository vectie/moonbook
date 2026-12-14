# Governed Bookkeeper Metacognition

MoonBook owns durable knowledge, reflection, and procedural memory. It does not
execute product work, validate robot hardware, accept simulation as physical
evidence, or grant authority.

## Private inquiry memory

MoonTown's explicit `discovery learn <book> raw/log.md --memory` grant uses a
separate path for choosing what is worth doing. A private reading is a
tentative experience. It cannot enter another Book, the shared wiki,
`keeper/MEMORY.md`, a group vote or a delivery queue through this path.

1. **Logic** identifies observed variables X, their effects and an outcome
   using only the unread observation. Blank input needs no model call.
2. **Comparison** retrieves the Book's previous quotes, explanatory weights,
   lessons, revisions and the last hypothesis with its falsifier. The reader
   assigns a new ordinal importance W to each frozen variable and records a
   comparison that can later be challenged. A past preference is excluded.
3. **Taste and intuition** depend on the combination of X, W and the Book's
   recent preferences. MoonTown makes the choice to act, wait or decline,
   names the direction and approach and records what could change the choice.
   The priority deltas describe this decision. They never update W directly.

The analogy to a neural network is functional. The same model reads each
stage. No provider weights are trained. Later observations test previous
hypotheses, including the possibility of rejecting them. The older gap
tracker below still diagnoses missing evidence, unresolved judgments and
missing execution. Its execution gap is independent of personal taste.

The CLI reads and validates one local observation log (at most 16 KiB).

```sh
moonbook wiki keeper recall ./book raw/log.md
moonbook wiki keeper consider ./book basis.json
moonbook wiki keeper remember ./book EV-... reading.json
```

`recall` returns the latest checkpoint and separate logic and comparison
prompts for its unread suffix. Only the first prompt goes to the first
reader. `consider` checks the quote, variables, parent and route before
returning personal context for the final reader. `remember` requires the
matching pending Book event and exact artifact digest. It saves the latest
12 episodes under `memory/inquiry/<source digest>.json` with a locked,
atomic replacement. Only the last three preference pairs go into the next
choice. The revision count includes earlier episodes outside the window.
Repeated acknowledgments are safe. Replacing a previously read line breaks
continuity. Grant withdrawal stops access without erasing the Book.

### What carries across a restart

An inquiry view now contains `experience.tendencies` and `experience.mood`.
Both are deterministic projections of the same private episodes, with no
additional model request or mutable personality file. Old v1 checkpoints
are readable. The owner grants access to one source at a time.

- Tendencies count actual act, wait and decline choices, and selections
  below the highest explanatory weight in the last 12 readings. A tie does
  not count as an override. Credit the preceding question only when the
  following reading names its exact parent and interprets new evidence as
  support, weakening or rejection. Counts are observations, never targets.
  They carry no type labels or instructions to conform.
- Mood uses the current comparison and up to three preceding verdicts with
  strength 8, 4, 2 and 1. Support raises confidence and excitement.
  Rejection lowers confidence and raises frustration and curiosity. Weakening
  has half the latter effect, rounded down. Consecutive open comparisons
  beyond the first add four fatigue units each. First and unrelated results
  provide no new impulse. Decay advances on observations, never on wall
  time, polling or restarts.
- These are shared simulation rules, not measured human emotions. The
  comparison is a model interpretation of a new observation. It is not
  proof that a suggested action was performed or worked. Only the choice
  reader sees these signals. It may disregard them. The stored view
  describes the resulting behavior counts and the mood **before** the
  choice. It cannot recursively count a choice as its own feedback.

### Research feedback

Keep three independent judgments in a personal history.

- **Belief** changes when evidence supports, weakens or rejects an explanation.
- **Exploration reward** recognizes a verified gain in understanding. A
  discriminating experiment can earn credit even when the forecast was wrong.
  The useful memory is the circumstance, method and observation that made
  the distinction possible. An idea, a surprise or an action count alone
  establishes no gain.
- **Method loss** concerns an identifiable defect in the way evidence was
  collected or interpreted. Correct the comparison, scope or claim that
  caused the defect. A sound negative result, a refusal to speculate and a
  lack of resources incur no penalty.

The inquiry log stores verdicts and decisions. With explicit retention enabled,
`wiki keeper research <root> <batch>` records separate, scoped observations
linked to previously committed forecasts. Comparison and final choice can
recall those observations. Leave missing reviews unassigned. In particular,
curiosity and frustration currently co-vary by construction. Neither their
difference nor a ratio of confirmed to challenged hypotheses is a meaningful
reward. No training loss or personality score is computed here.

## Three-gap loop

Every Bookkeeper reflection may produce:

- an information gap when required evidence is missing or stale.
- a cognition gap when the importance, consequence, or conflict of an
  observation is unresolved.
- an execution gap when the next governed action is known but absent.

`moonbook bookkeeper reflect` and `bookkeeper reconcile-flow` persist these
gaps into `memory/gaps/graph.json`. Nodes deduplicate by requirement and gap
kind, retain their first and latest reflection identities, and become resolved
only through a later reflection. An execution gap is invalid unless it includes
at least one proposed action.

Belief updates are folded into `memory/beliefs/index.json`. Supporting and
contradicting evidence remain separate. Consequence links and invalidation
triggers make it possible to reopen research when a dependency, source, or
requirement changes.

## Procedure learning

Accepted observations and exact MoonFlow acceptance receipts may create
procedure candidates. A candidate must declare applicability, steps,
verification, failure modes, counterexamples, invalidation triggers, and
evidence. One success remains a candidate. Two distinct accepted reflections
with the same stable procedure identity promote it, or an explicit review
receipt can promote it with:

```text
moonbook bookkeeper promote <book-root> <reflection-id> <review-receipt-ref>
```

This prevents one lucky run from becoming habit. Reuse must stop when an
invalidation trigger fires, and the counterexamples explain what would have
caused rejection.

## Native plan revision

When evidence invalidates an assumption, Bookkeeper compiles an immutable
`moonbook.plan-revision-proposal.v1` and a
`moonbook.plan-revision-lineage.v1` record:

```text
moonbook bookkeeper propose-revision <book-root> <request.json>
```

The input identifies the parent and proposed revision, invalid assumption,
reason, evidence, changed declarations with old/new criteria, and unchanged
declarations. The output is written under
`flow/revisions/<revision>/`. Revision identities are idempotent and fail closed
if reused with different content. MoonFlow consumes the proposal to migrate
only revalidated checkpoints. MoonBook never rewrites the parent history.

## Operator/status surface

```text
moonbook bookkeeper metacognition <book-root>
```

The status contract returns the gap graph, belief index, and procedure learning
index as one inspectable projection. It is intended for MoonDesk and autonomous
planning, not as a substitute for the underlying durable files.

## Spatial-reference learning

MoonMold reference studies enter a MoonBook through:

```text
moonbook bookkeeper record-spatial <book-root> <study.json>
```

The study must keep direct observations, inferred hypotheses, and unknowns in
separate fields. Declare whether scale is measured, user-declared, inferred, or
unknown, and link workspace-relative sources, derived artifacts, and transform
records. MoonBook verifies that every reference exists inside the book before
recording the study under `research/spatial/`.

Study identities are immutable: an exact repeat is an idempotent read of the
existing record, while reusing the identity with different content fails.

Known unknowns remain explicit boundaries and do not by themselves prevent
learning a bounded method. Unknown scale or unknowns explicitly marked as
blocking compile to an information gap and cannot produce trusted procedural
memory. A complete study may only produce a procedure candidate. It
still needs repeated accepted evidence or explicit review before promotion.
The stored procedure describes how to interpret and reproduce the model, not a
claim that a styled model is engineering-ready, simulation evidence, or safe to
manufacture.
