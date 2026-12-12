# Review a source change in one MoonBook

The April policy said “Returns within 14 days.” The July edition gives online
orders 30 days and keeps the store rule. Which sentences need attention?

**Start with the sentence someone will act on.** In the local Rabbita book,
inspect a maintained page in Search or open its Research collection snapshot.
Select the exact wording in the page, then choose **Use selection as source**,
**Use selection as target** or **Use selection as edition**. Choose **Open
passage review**. For a comparison without a quote, the Search buttons
**Use as source** and **Use as edition** still fill just the paths. Static
Markdown reading needs none of these steps.

## What moves through the book

```text
Retained input → maintained source page → exact excerpt plus edition
                                                   │
                         scope + relationship + target wording
                                                   ↓
New edition → line comparison → recorded direct uses → possible downstream uses
                                        │                       │
                                  review shared uses ←──────────────┘
                                     /    |    \
                              keep     revise    defer
                                         |         ↳ revisit with a reason
                               local page or owner proposal
                                         ↓
                              confirmed page revision
                                         ↓
                           later outcome → next comparison
```

The ledger links **two maintained Markdown passages**. A raw attachment,
navigation link or automatic claim candidate alone creates no dependency.
An assistant can suggest a boundary or a counterexample. The reviewer chooses
the exact words, relationship, scope and editing owner. Matching a quotation
cannot establish whether the conclusion follows.

## Walk through the refund case

1. Choose **Cite a passage**. Check the selected excerpt and target
   sentence. Typed quotes skip the metadata header. For recognized imports
   MoonBook prefers the original extract over the generated summary. Select
   the exact occurrence in context when the wording appears twice.
   Enter the scope, including dates or units that affect the conclusion.
   Preview and confirm. Repeat for the counter rule and for any lesson that
   quotes the checkout sentence.
2. Choose the April source and July edition, then **Compare and find uses**.
   Inspect the line changes, candidate lines and recorded revision details.
   A moved passage may have new qualifications. Claims linked to the source are suggestions,
   separate from confirmed citations. At most 16 matching locations are displayed.
   The [comparison limits](PAGE_COMPARISON.md) also apply here.
3. Select the checkout use. Preview **Revise wording** with the July quotation,
   proposed sentence and reason. Review every citation shown for that sentence.
   Leave it for repair, retain it on the replacement or retire it. After
   changing a choice, choose **Preview updated choices** and confirm once. Check the counter use
   separately with **Keep with reason**. **Leave open** requires only a reason
   and keeps the earlier evidence in force.
4. For another owner's page, choose **Propose to owner**. Pass the proposed
   wording and expected revision to that owner through your usual channel.
   MoonBook sends nothing. **Verify returned page** checks the entire returned
   page against the proposal. If other wording changed too, defer and review
   the new text. No owner proposal changes the published dependency until
   confirmation. Decide the other citations when verifying the returned page.
5. Open **Show citations and history** after reopening the book. Check earlier
   reasons and record a later outcome. The local Learn, Apply and Research
   prompts use the same comparison. They help check examples, scope and
   disagreement. Publication still follows the existing
   [reader projection](READER_PROJECTIONS.md) and
   [named lesson review](REVIEWED_OUTCOME_LESSONS.md) workflows.

After an outside edit, select the citation in history and the existing
sentence on the target page. Choose **Use selection for repair**, give a
reason and preview **Reattach to current wording**. Confirm to update the
citation without writing the page. Retired and unresolved uses stay in
history and contribute no active support.

Direct uses are recorded against the chosen source. Downstream matches are
possible dependencies where one excerpt contains the other on the same page,
including earlier confirmed wording. Cycles stop at a previously visited use.
Unrecorded dependencies and paraphrases may be missed. An empty list never
certifies that a change is harmless.

## CLI and local API

Use `moonbook wiki passages <root> <request.json>` or POST JSON to
`/api/wiki/reviews/passages` on the local Book server. Paths start at
`wiki/` inside the selected book. A fresh checkout can use
`moon run --target native cmd/main -- wiki passages ./refund ./request.json`.

Assume the April and checkout files contain these sentences exactly once.

```json
{
  "operation": "cite",
  "source": "wiki/sources/april.md",
  "excerpt": "Returns within 14 days.",
  "target": "wiki/concepts/checkout.md",
  "sentence": "Return in 14 days.",
  "scope": "online",
  "kind": "assertion",
  "relation": "supports",
  "owner": "local"
}
```

Run the command once. Inspect `preview`, including both page digests. Copy
the complete returned `expected_digest` into the same request as an additional
string field. Run again to save. Repeating that confirmed request returns
`replayed: true`. A changed book, input page, decision or ledger requires
a fresh preview. The original approved submission can still be acknowledged
without applying the change twice.

For a selected range send the excerpt field plus two companion strings.
For example, `sentence_offset` is a zero-based decimal UTF-16 offset in the
complete page, including its header and original line endings.
`sentence_snapshot` is the complete Markdown at selection time. These pairs
also work for `excerpt`, `new_excerpt` and the `replacement` of a repair.
The local server checks both the snapshot and the range. If the page
changed, inspect it again. Only the excerpt and location are retained in
the anchor.

Compare against July without saving anything. The `suggestions` array lists
candidate claims from register links.

```json
{
  "operation": "impact",
  "source": "wiki/sources/april.md",
  "edition": "wiki/sources/july.md"
}
```

Use the exact `direct[].entry.id` from that response. Inspect the prior entry
and proposed change, then confirm with the new preview's digest.

```json
{
  "operation": "revise",
  "id": "<citation id>",
  "edition": "wiki/sources/july.md",
  "new_excerpt": "Online orders from July have 30 days.",
  "replacement": "Online orders from July have 30 days.",
  "reason": "July online window"
}
```

When the preview response includes `peers`, send a top-level field named
`peer_<citation id>` for each choice with value `retain`, `retire` or
`unresolved` (default). Preview again and use the returned digest for those
exact choices. For an owner proposal make the choices on `confirm`.

| Operation | Additional fields | Effect |
| --- | --- | --- |
| `history` | Optional `id` filters events | Current citations and historical snapshots |
| `metadata` | `source` | Show inferred header and available raw binding without writing |
| `impact` | `source`, `edition` | Compare and trace active citations |
| `cite` | As above, optional `reason` | Register one use |
| `keep` | `id`, `reason`, `edition`, `new_excerpt` | Update evidence, keep the sentence |
| `revise` or `propose` | Same as keep plus `replacement` | Edit locally or record a pending handoff |
| `repair` | `id`, `reason`, existing `replacement`, optional `edition` with `new_excerpt` | Reattach without changing a page |
| `retire` | `id`, `reason` | End the dependency and preserve history |
| `confirm` | `id` | Verify exact returned text |
| `defer` or `outcome` | `id`, `reason` | Leave open or record what happened |

Statement kinds are `assertion`, `calculation`, `inference`, `assumption` and
`question`. Relationships are `supports`, `contradicts` and `assumes`. The
reviewer declares `local` or `external` ownership. Local edits are limited to
body text on pending or undeclared concept, entity, method and synthesis
pages, excluding the claims register. An interrupted edit keeps its proposal
for verification. Check history before retrying.

## What stays private

The local server and CLI can read `.moonbook/passages.json`. The v1 ledger
contains excerpts, reasons, page and quotation hashes, line numbers, optional offsets
and event times. Entries written before offsets were introduced still load. It is plain text. Restrict access to the book and back it up accordingly.
The first save creates local ignore rules when `.moonbook/.gitignore` is
absent. Check existing ignore rules before sharing the whole directory.
The knowledge bundle does not include the ledger. Any wording you put in
a maintained page, including a new source page, can be published.

No global index, scheduler, cross-book routing or approval authority is
required. This workflow leaves the scope of the [product contract](PRODUCT_CONTRACT.md)
unchanged.
