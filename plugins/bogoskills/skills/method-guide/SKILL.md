---
name: method-guide
description: >-
  Says which skill to start from for a piece of work and when to stop for the user: size the work first, then
  design, plan, carry out and close, with one folder for its documents. Use at the start of work in a harness
  that does not show this guide by itself, or when the user asks how work is done here, which skill comes
  next, which skill writes or reads a file, or what work is open ("where were we?", "what's open?", "which skill do I use?"). Not for doing the
  work itself: each step has a skill of its own.
license: MIT
compatibility: Any agent harness with access to files.
---

# Method guide

In Claude Code the bogoskills plugin shows this guide at the start of every session, with the open work. If
it is already in your context, do not repeat it: go to the section that answers the question, by default **Open work**. A project turns it off with the line
`Bogoskills guide: off` in its `AGENTS.md` or `CLAUDE.md`; then follow the guide only if the user asks for it.

## The guide

How work is done here. The instructions of the user and of the project come first; a project with a method
of its own (OpenSpec, Spec Kit, FilierAI) follows that one.

Size the work first. Small and clear: do it, check first, verify, no documents. Anything else gets a work
folder with all its documents, `changes/<name>/` inside the project's place for working documents (`drafts/` ->
`drafts/changes/<name>/`), or in its root when it names none. To resume work, read its `status.md` before
anything else.

Start from:
- something new to build or change, not clear yet -> solution-shaping, which proposes maieutic on a point that stays ambiguous
- a domain, a tool or a model you do not know well -> domain-research, before the design
- a decision to challenge -> maieutic
- a doubt that could sink the design -> feasibility-trial
- the steps of a user flow, undecided -> ui-prototype
- screens to approve -> ui-mockup
- an approved design -> work-plan
- an approved plan, open work to resume, review comments -> work-execution
- a bug, a failing test, anything unexpected -> root-cause, before any fix
- "is it done?", closing -> done
- stopping for a while -> pause
- passing the work on -> handoff

Stop for the user twice, for the design and for the plan; once for both when the work is medium-sized. Then go
on to the end, and stop only for what cannot be undone, leaves the project, or changes a decision of theirs.
Say that something is done only with the evidence of a check just run, and say what was not checked.

## How the skills connect

[`references/skill-map.json`](references/skill-map.json) lists, for every skill of this plugin and the two for
screens, who starts it, the files it creates, updates
and reads, the skills it calls and those that come next, each with its reason. Read it only to answer a question
about that ("who creates `status.md`?", "what comes after the plan?"), and answer from it, not from memory. Search it instead of
reading it whole: `artifacts` gives the key of each file, and `skills.<name>` uses those keys under `creates`, `updates`
and `reads`. `calls` names a skill that this one uses, proposes or goes back to before its own work is finished; `next`,
one that usually follows when it is.

## Skills that are not installed

Skip a line whose skill is not available, and do that step with what the harness offers.

## Open work

Look for `status.md` in the `changes/<name>/` folders of the project, inside the place its instruction files give
to working documents (`drafts/changes/<name>/`, for example), leaving out `changes/archive/`; older work is in
`work/<name>/` and `design-<name>/`. For each, give the name, the state and the **Now** line, the most recently
changed first.
