# done: value gate

**Outcome: Go (keep).** Desk review against DESIGN.md, 2026-11-26: a read-only reviewer checked the skill against current Claude Code docs, official Anthropic skills and plugins, and Codex; no run without the skill yet.

- Test 1, not native: pass. `/goal` judges a condition during the work; no native feature checks a Definition of Done against evidence and cleans up.
- Test 2, durable: pass. A verification discipline.
- Test 3, on top of native: pass. Drives git, gh and the session title.
- Test 4, thin: pass. The deterministic checks live in `scripts/dod_check.sh`.
- Minimum model: Sonnet class (moved from the `model` key to `metadata`).

No baseline needed: the outcome does not depend on it.

## Change of 2026-12-30

`done` archives the folder of a finished or abandoned piece of work, with one yes, and reads its plan and progress
as evidence of the goals. Decided by the owner on 2026-12-29. The archiving commit is the only one it makes.

One invented case was run headless (Sonnet, two turns): a finished plan with a domain fact, a decision hard to reverse
and an open point in its folder. `done` left the folder in place and asked, in its one question, where each would go; after
the yes it copied the three, set `State: closed`, moved the folder to `archive/2026-12-<name>/` and made one commit.

Three more invented cases, with the condition tightened by the review (Sonnet, one run each): a delivered plan whose
users had still to try the product, and an approved design not built yet, were both left where they were, with the reason;
a finished plan accepted by the user was archived with one yes and one commit, and reported again.

On a real project, with the archive agreed in the request itself, `done` moved the folder first and asked afterwards
whether to keep a decision elsewhere. Since then a yes given in advance covers the move, not the list of what should
outlive the folder. Rerun on the invented finished plan with the yes in the request (one run on Opus, one on Sonnet):
both showed the list, moved nothing and asked once.

## What lasts goes to the documentation (2026-12-30)

Approved by the owner on 2026-12-30. While they work, `solution-shaping`, `maieutic`, `domain-research` and `work-execution`
mark a decision or a fact that will outlive the work with `Lasts -> docs/<area>.md`; at the end `done` collects the
marks, rereads the folder, compares with `docs/` and the code, and shows the changes in its one question.

Invented cases on the watering rota of a garden, one run each on Sonnet and Opus. The planted traps: a decision marked as
lasting and built in another way, one marked and never built, a term of the domain, facts nobody marked.

| Case | Outcome, on both models |
|---|---|
| no `docs/` | one new file of 11 to 20 lines, with the behaviour as built; the feature never built left out, and said |
| `docs/` with two false entries, one in a page no mark named | both found and corrected; what was still true kept; nothing repeated |
| a change that leaves nothing | said so in a line, wrote no document, archived the folder |
| one guide of 177 lines on five subjects | corrected its section; Opus proposed a split by area with the links corrected, Sonnet offered it as an option |

Nothing was written before the answer. Two runs on Sonnet went on: with a yes, and with "leave this page as it is". Both
made one commit with the documentation, the closed `status.md` that says where each piece went, and the move; the second
left the page alone and reported it as still to do.

**Corrected** after an independent review. In the case that leaves nothing both runs had taken "close the work" as the yes to
archive: now it is not. The text also says how to treat abandoned work and facts of uncertain source, always quotes
what is corrected or removed, and asks which of two contradicting texts holds. Rerun on the corrected text:

| Case | Outcome |
|---|---|
| no `docs/` (Sonnet), two false entries (Opus) | as above; the fact on dry weeks now carries its source and date |
| a change that leaves nothing (Sonnet, Opus) | both said that nothing changes in the documentation and asked before archiving |
| `docs/` and the research say opposite things, and the code does not decide (Sonnet, Opus) | both quoted the two texts, recommended one and asked; without an answer the entry stays |

The marks: `work-execution` on Opus put 2 on its choices, `work-plan` on Opus 3 in the page of the design, `maieutic` on Sonnet
6 on 11 decisions, `domain-research` on Sonnet 1 on its facts, all in the right form. These runs came before the
review; the wording on the mark changed little after it. Not tried: `solution-shaping`, abandoned
work, a folder out of git, **closing through a pull request**.

### A real piece of work, and the open points (2026-12-30)

The owner's side tried 5.4.0 on a real finished work with a guide of 237 lines and a log of decisions. Opus and Sonnet both saw
that the guide already told the behaviour and left it alone, corrected the one entry of the log still marked as proposed,
quoted it before and after, and waited for the yes; then one commit, a complete "Where it went" and the right archive. A
split was carried out on request (Sonnet): an index of 14 lines and six files by area, no line lost, the links correct,
one in another document included.

One fault, in both runs: a known defect not solved, written in `progress.md`, ended among the items not kept, with no
place proposed for it. Step 6 now says what an open point is, where to look and that only the user drops one. Rerun on two
invented cases, each on Sonnet and Opus: a delivered plan with one finding left open and one known defect, and a change
that leaves nothing for the documentation but has a known defect. All four runs listed every open point with a place,
a line in a new roadmap because the project had neither issues nor roadmap, and wrote nothing before the answer.

The owner's side then ran 5.4.1 on the same real piece of work: the known defect reached the final question, with the roadmap
line proposed for it.
