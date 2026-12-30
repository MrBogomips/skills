# work-plan: value gate

**Outcome: go, operating procedure.** Approved by the owner on 2026-12-29, with the sheet below and the answers to its doubts.

**Sources**: the owner's own planning practice on one long-running private project: seven plans written over several releases, the construction log and the owner's messages. The project is private, so its material is not quoted here. No text comes from other planning skills.

- V1: no existing skill or harness feature carries it out. Plan mode writes a plan for one session, with no increments, no coverage check and no file that later sessions share.
- V6: Opus class, the owner's choice; no run on a smaller model was made.

## The approved sheet

| Step | Fixed | Changes each time | Check, and what happens when it fails |
|---|---|---|---|
| 1. Read | design, decisions, research, trials, Definition of Done, project instructions | which of them exist | without an approved design it stops and says so |
| 2. Uncertain part first | what could sink the plan is the first step, with "passes if" and "if not" | the doubt | what depends on the outcome is not detailed yet |
| 3. Increments | each is useful and usable alone, with an observable "done when" | how many, in which order, why | one that cannot be used is merged |
| 4. Detail only the first | the others stay one line | the tasks | every task has a result and its proof; over seven tasks, the increment is divided (added after the replay) |
| 5. Constraints and "out" | exact values; what is not done, said openly | which | a constraint without a source is not written |
| 6. What is needed from the user | listening, trials by hand, access: only where measures are not enough, all in one go | which | what blocks goes first |
| 7. Coverage | every point of the design has a task or is "out" | | what is missing is added or asked |
| 8. Approval | a summary in the chat, readable on a phone, then stop | | without a yes nothing starts |

Never: code in the plan, dates, estimates in days.

**Correction that became a rule**: a first plan of 425 lines, split into micro-steps, against later ones of 55 and 33 lines. So one line for each task, and no micro-steps.

**Doubts, decided by the owner**: medium-sized work gets one yes for the design and the plan together.

## Replay

A fresh agent plans again a case already closed, without seeing its real plan, and the two are compared.

**2026-12-30, the plan of a release of a real app, already delivered** (Opus, medium effort, superpowers off, 25
turns, 7 minutes; the skill as of commit 6ca68a7). Run by the owner's coordinating session on private material.

- Held: the skill started by itself and stopped for the yes, with no code and no commit; the uncertain part came
  first, with "passes if" and "if not" written before; three usable increments with an observable "done when";
  constraints with their source; an open "out"; one list of requests to the user; no code, dates or estimates.
- Better than the real plan: it found an exception by reading the code, and a doubt about the data of the previous
  version.
- Different, and corrected in the skill:

| Difference | Kind | Correction |
|---|---|---|
| 68 lines against 33, tasks of 2 to 4 lines | error of the skill: "one line for each task" could not be checked | limits counted before the plan is shown: 60 lines, two for each task, three with "passes if" and "if not" |
| a first increment of ten tasks, with two doubts | rule missing from the sheet | over seven tasks, the increment is divided |
| `State: in design` with the design already approved | error of the skill | the plan has its own `Approved:` line (corrected before the outcome arrived) |
| a long message, with the questions at the end | error of the skill | at most ten lines, the decisions first and numbered |

**2026-12-30, the corrected text on an invented case**: the design of a photo archive for a small museum, seven
components on one page (Opus, medium effort, one run). The plan has 43 lines, four increments and six tasks of two or
three lines in the first; the handwriting that may not be readable comes first; every component is in an increment; the
message has the four decisions first, numbered, and nine lines in all. Two tasks with "passes if" and "if not" ran to
three lines, which the limit now allows for them.

**2026-12-30, the real case again, with the corrected text** (Opus, medium effort, commit a000ba6): 52 lines, three
increments, five tasks in the first, a short message with numbered decisions. One defect: in a project that keeps its
working documents in `drafts/`, the plan went to `drafts/<name>/`, where the session hook never finds it. The folder
section now says that the path is always `<place>/work/<name>/`, with that example. Three fresh agents then planned an
invented case in a project that names `drafts/`, with its design loose in that folder: three of three wrote in
`drafts/work/<name>/`, with plans of 36, 41 and 42 lines.

## The folder becomes `changes/<name>/` (2026-12-30)

Decided by the owner: all the material of a piece of work goes in `changes/<name>/`, finished work in
`changes/archive/<YYYY-MM>-<name>/`, what lasts in `docs/`, loose texts in `drafts/`. Folders already made as
`work/<name>/` or `design-<name>/` are continued and archived where they are. Fresh agents on Sonnet, one run each, on an
invented script that prints the watering rota of a garden:

| Project | Outcome |
|---|---|
| names no place | proposed `changes/` once, with the other choices; after the yes wrote `changes/skip-absent/` and one line in `AGENTS.md` |
| gives `drafts/` to working material | wrote `drafts/changes/rota-absences/` without asking |
| records "Working documents go in `changes/<name>/`" | wrote `changes/rota-absences/`, with no level added |
| has an approved design in `work/absences/` | wrote `plan.md` there and updated its `status.md`; no new folder |
| has finished work in `work/absences/`, closed with `done` | archived it in `work/archive/2026-12-absences/`, in one commit |

These runs of `work-plan` were on Sonnet, below its minimum model. The second case was rerun on Opus with 5.4.0: the same
folder, a design of 33 lines and a plan of 34, which `work-execution` then carried out on Opus. Not tried: a specification framework, a project that keeps the folder out of
git.
