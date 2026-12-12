# MoonBook field review · 12 December 2026

This is a dated observation of one local installation and its adjacent research
workspaces. The MoonBook checkout was at `3b8cead`. The findings inform the
[product proposal](EVIDENCE_REVIEW_PROPOSAL.md). The
[product contract](PRODUCT_CONTRACT.md) remains authoritative for shipped behavior.
The private source materials, individual profiles and machine paths stay outside
this repository.

## What the operator wanted

The work started with reconciling field notes, photos and transcripts. It grew
into a collection of separate books about projects, people and organizations.
The operator wanted to study a person independently, then reuse that research
to compare scenarios, vary assumptions and inspect the reasoning in a replay.
The recurring question was **which evidence would change this conclusion?**

## How work actually moved

```text
Field material + public sources             Stories + public entity graph
            |                                          |
    private roster and dossiers              independent profile repository
            |                                          |
            +------ reviewed inputs and assumptions ----+
            |                         |
    seed selected book IDs      scenario engine → report and replay
            |                         |
    installed MoonBooks               +-- changed outcome → manual investigation
            |                                                   |
    MoonTown catalog and readers → corrections → canonical files + rebuild

Scheduled checks → domain scripts → historical records → workbooks and pages
                 ↳ partial results and corrections kept in separate run notes
```

The editing authority varied by field. A dossier came from an external
repository. A book-owned role brief survived reseeding. In this workflow a
reader correction has to reach the dossier owner before the next publish.
Registration, installation, review and successful rendering answer different
questions.

## Observed, configured and missing

| Evidence | What it establishes | What remains open |
| --- | --- | --- |
| 396 installed directories and 384 distinct local registrations | The on-disk and registered collections differ | Intent for the 12 additional directories |
| All 222 canonical dossiers matched their installed Markdown copies by SHA-256. All 222 report URLs returned HTTP 200 | Copy fidelity and individual route availability | The full verifier stopped at the aggregate projection request. Separate 12 s and 75 s requests returned no bytes. Image, link and browser correctness remain unverified |
| 222 change records covered 200 distinct IDs on one review date | A working record of material changes | Which of the other 22 had no changes, failed or were never checked |
| 230 claim IDs under the cohort, 222 representing the same OCR handling notice | Repeated instructions dominated the structured register | Accuracy of the eight remaining entries and recall against the full dossiers |
| 350 installed watch skills, three history files and 34 early decisions, of which 33 were unknown and one failed | Historical activity and a reporting gap | Current success rate. A weekly schedule was configured, with the first scheduled run still unconfirmed in the handoff |
| 341 standard book journal directories had no entries. Four kinds of review and memory files were each identical across the 224 cohort-related directories | The sampled research work left little trace in those specific records | Human corrections did exist in external histories. Other stores and other deployments were outside this count |

Local Bookkeeper review and replay have implementation and fixture evidence.
The [product contract](PRODUCT_CONTRACT.md#capability-status) describes the
additional conditions for cross-product closure. A deployed multi-user service
remained a plan. The field observations do not establish adoption of either
workflow in the research corpus.

## Follow the outcome back to the assumption

The separate research collection contained 880 subject models. Only 39 had a
populated reviewed strategy field. Missing fields say nothing about evidence
that might be held elsewhere. The simulation scored 195 of 222 entries and
allowed 60 to seek funding under its assumptions.

For each of 29 simulated closes, the review joined the lead ticket to its
capital group and then to the source profile. Twenty-two used default terms.
Seventeen used default terms and had an empty reviewed strategy field.
Reducing budgets and ticket ceilings together to 75% changed the close count
from 29 to 27. The two affected projects shared the same pair of simulated
lead and follow organizations in reversed roles.

That gives an operator a small, useful next investigation. Verify the common
assumptions first, then vary one input at a time. The joint change does not
isolate a causal variable. Simulation outputs establish no real commitments.
MoonBook can preserve the assumptions and references. The domain engine owns
the arithmetic and reruns.

## What to stop, retain and reuse

- **Stop re-entering the same decision.** Record the correction at its owner
  and derive the summary, affected views and next check. Preserve the original
  observation, including failures and contrary evidence.
- **Keep checks separate from changes.** A scheduled research workflow had
  accumulated 14 completed one-off scripts. Reuse the successful steps and
  retry failed inputs in the producer. The book should retain what was checked
  and what changed without taking over scheduling.
- **Make scope explicit.** One recurring job's historical identifier named a
  different asset family from its current instructions. Use the declared subject
  and rule version when interpreting an imported result. A stable identifier
  alone cannot express scope.
- **Reuse corrections as examples.** A resolved identity retained its old ID.
  Another stayed unresolved because its locators conflicted. Together they
  make a useful regression pair for future attribution work.
- **Measure the next decision.** Track repeated corrections, missed dependent
  passages and time to verify one changed conclusion. The review found no
  defensible baseline for labor savings.
