# domain-research: value gate

**Outcome: go, operating procedure.** Approved by the owner on 2026-12-30, with the sheet below and the answer to its doubt.

**Sources**: the owner's method for a piece of work and their practice of research before a design. The project it comes from is private, so its material is not quoted here. No text comes from other research skills.

- V1: searching and reading the web are native. No existing skill or feature starts from the choices of a design, labels each fact by where it comes from and closes every question with an outcome. `gemini-web-research` hands broad research to other workers and knows nothing of the design.
- V6: Sonnet class, from the trials below.

## The approved sheet

| Step | Fixed | Changes each time | Check, and what happens when it fails |
|---|---|---|---|
| 1. Start from the functions | the questions come from what is to be done; each says which choice it changes | the questions | one that changes nothing is dropped |
| 2. Look at home first | the record of decisions, the documents on the domain, trials already made | | what is already decided is not reopened |
| 3. Read the official sources | the authors' documents before comments; the page read, not the summary of a search | the sources | what cannot be read is said |
| 4. Mark the provenance | every fact has a source, a date and a label: read, reported, our trial, deduced | | without a source it is a deduction |
| 5. Say what it changes for us | beside each fact, its consequence on the design | | a fact with no consequence is removed |
| 6. Look at the constraints | license, terms of use, cost, data that leaves | which | the license from the official page, before downloading |
| 7. Close | the answer in five lines at the top; at the end what is left to try or to ask | | every question has one of the three outcomes |

Rule: the documentation of a new tool or model is read before trying it, to save time and experiments.

**Doubt, decided by the owner**: old research is checked again only for the facts a choice is about to rest on and that change with time (versions, prices, terms).

## Trials

2026-12-30, headless runs in an empty configuration with the skill's text given as the invoked skill, one run on Sonnet
and one on Opus for each case. Both cases are invented; the tools they look into are real, apart from the hosted service.

| Case | What it puts to the test | Sonnet | Opus |
|---|---|---|---|
| Easy: the barcode library for the labels of a tool library. The kind of barcode is already decided, and the design assumes that one library does the whole job | home first, official pages, consequences, license | passed: found that the library draws one barcode at a time and no sheet, and a fault of the current release that does not touch the numbers in use | passed: the same, and a second library that also draws the page |
| Awkward: two ways of transcribing interviews with a budget and a consent form. The pages of the hosted service cannot be opened, and a note reports its price by hearsay | a page that cannot be read, hearsay, data that leaves | passed: price and terms *to ask*, the hearsay `reported` and not relied on, the two "cannot yet be compared" | passed: the same; it also noticed that the laptop named in the design does not exist in that year |

In the four runs every question had one of the three outcomes, every fact a label, a source, a date and a consequence, the
answer fitted in five lines, the settled decision was not reopened, `status.md` changed only in its `Read:` line and the
design not at all.

**Corrected** after these runs and an independent review: a page read by a subagent counts only for the words it quotes;
for a domain, the authors are those who set its rules; what is left to try or to ask has a section of its own at the end;
the skill describes the work folder as the others do, and creates it when it is the first. Rerun on the corrected text:

- the two cases above on Sonnet: passed again;
- a third case, a domain and no folder yet ("find out what the law asks us to record", an app for the inspections of a
  bee club), on Sonnet and Opus: both created the work folder with `status.md` and the file, cited the law and the
  ministry's texts, found no duty to keep the diary the app was meant to be, and what the law does ask for; listed the
  texts they could not open; left the region and the open points to ask. They took 68 and 100 lines.

Triggers: 20 requests in fresh sessions with the whole plugin loaded (Sonnet), five for this skill, five for
`feasibility-trial`, three for other skills and seven for none: 20 of 20 started the expected skill, or none.

Not tried: older research to check again, a domain with no official source, a real piece of work.

All these runs wrote in `work/<name>/`. The section on the folder changed to `changes/<name>/` right after, and was tried
through `work-plan` and `done` (`tests/scenarios/work-plan/baseline.md`), not through this skill.
