---
name: work-plan
description: >-
  Turns an approved design into a plan of about a page, which the user approves before the work starts. Use when a
  design has been approved and is to be built, or when the user asks for a plan, an implementation plan or how
  to split a piece of work ("plan this", "write the plan", "break this into tasks", "what do we do first?").
  Not for designing the solution (solution-shaping), carrying out the plan (work-execution), schedules,
  estimates or roadmaps, nor for a small and clear change, which needs no plan.
license: MIT
compatibility: Any agent harness with access to files.
metadata:
  minimum-model: Opus class
---

# Work plan

Needs a model of Opus class. On a less capable model, tell the user before going on.

Turn an approved design into `plan.md`, get it approved, and stop. A plan is read by whoever carries out the
work and approved by a person: it says what each step delivers and how that is proved, and leaves the how to
the moment of doing it. In earlier use, plans split into micro-steps ran to hundreds of lines and went stale at
the first surprise; the ones that held fit on a page.

## The work folder

A piece of work keeps all its documents in one folder, `changes/<name>/` (a short name, lowercase with
hyphens), so that any session can pick it up. Only the files the work needs exist, and each fact lives in
one of them. What holds beyond the piece of work goes to `docs/` when it is closed (**What lasts**, below);
`drafts/` is only for loose texts that are not ready yet.

| File | Holds | Written by |
|---|---|---|
| `status.md` | the state of the work and what to read | whoever is working on it |
| `overview.md`, `component-<name>.md` | the design | `solution-shaping` |
| `decisions.md` | what was decided, discarded and left open | `maieutic` |
| `research-<topic>.md`, `trial-<doubt>.md` | facts with their source; the outcome of a trial | whoever looked or tried |
| `mockup/` | the screens to approve, one image for each state | `ui-mockup` |
| `plan.md` | the increments and their tasks | `work-plan` |
| `progress.md` | one line per finished task | `work-execution` |

`status.md` starts with these four lines, in this form, because other tools read them:

```text
# <Title>
State: in design | approved | in progress | closed | abandoned
**Now**: <the step under way>; next: <the one after it>
Read: overview.md, decisions.md, plan.md
```

`approved` means that the user approved the design; the plan has its own `Approved:` line. Abandoned work gives
the reason on the **Now** line.

- **Where it goes**: always `<place>/changes/<name>/`, where `<place>` is the one the project's instruction files
  give to working documents. If they name `drafts/`, the folder is `drafts/changes/<name>/`, never
  `drafts/<name>/`: the `changes/` level is how other sessions and tools find it. If the place they name is
  itself a `changes/` or a `work/` folder, add no level: `<place>/<name>/`. With no place given, propose
  `changes/` in the root of the project, once, and record the answer in the instruction file.
- **Exceptions**: with a specification framework (OpenSpec, Spec Kit) it is the folder of its change, holding
  only the files it admits. When the project keeps such documents out of git, it is the ignored folder it names
  for them; with none, the session's temporary folder, telling the user that it can be lost and that other
  sessions do not see it.
- **What lasts**: a decision or a fact that will still matter when this work is over gets a mark at the end of its
  line (in a table, of its last cell), `Lasts -> docs/<area>.md`, naming the file where the project keeps, or would
  keep, that subject. It is for how the product behaves, the facts of its domain and the decisions hard to
  reverse: most lines have none. `done` collects the marks when the work is closed.
- `changes/archive/<YYYY-MM>-<name>/` holds finished work, moved there with the user's yes: never resume it or
  edit it.
- **Older folders**, `work/<name>/` and `design-<name>/` (where the decisions may be in `<topic>-decisions.md`):
  go on with one where it is, write the other files of the work into it, and never move it to `changes/`. Its
  archive is the `archive/` folder beside it.

## Steps

1. **Read** the design, the decisions, the research, the trials and the screens (`mockup/`) in the work folder, the project's
   `DoD.md` and its instruction files. Look things up in the code; ask only what the files cannot answer.
   Screens nobody has approved are not a base for a
   plan: say so and ask. Without a design the user approved, say so and stop: propose `solution-shaping`, or one page written
   together. The one exception is medium-sized work, whose design is a single `overview.md`: it may still be
   waiting for approval, and the design and the plan then go to the user together, for one yes. A project
   whose method has a plan of its own (such as the tasks file of a specification framework) follows that one:
   say so and stop.
2. **Put the uncertain part first.** Ask what could sink the plan: an assumption nobody has tried, a tool
   that may not do it, a measure that may not be reached. That is the first task, with **Passes if** and
   **If not** written before it is tried (once the plan is approved, `feasibility-trial` can
   carry it out: name it in the task). What depends on its outcome is not detailed yet.
3. **Divide into increments.** Each one leaves something the user can really use, even if the work stopped
   there, and has a **Done when** that a person can observe. One that cannot be used alone is merged into
   another. Say in a line why they come in this order.
4. **Detail the first increment only**: for each task, one line with its result and one with the proof that it
   works. More than seven tasks means that the increment is too large: divide it, and let the first one hold
   the main doubt and little else. The others stay one line each; their tasks are written when they start, with
   what was learned by then.
5. **Write the constraints and what is out.** Constraints carry exact values and their source (the design, a
   decision, a file, the user); one without a source is not written. **Out** lists openly what will not be
   done.
6. **Gather what is needed from the user**: listening or looking where measures are not enough, trials by
   hand, access and accounts. Ask for it all in one go, at the start when it blocks the work.
7. **Check the coverage.** Go through the design point by point: each has a task, belongs to a later
   increment or is in **Out**. Add what is missing, or ask; then go through it again.
8. **Measure it, then get it approved.** Write `plan.md` with `Approved: no`, and create or update `status.md`.
   Before showing it, count: at most 60 lines of 120 characters in the whole file, two lines for each task (three
   with **Passes if** and **If not**), seven tasks in the first increment. Over any of these, divide the increment or cut
   what whoever does the work can decide, then count again.
   Then write to the user in at most ten lines, readable on a phone: first what they must decide or
   provide, numbered, each with your recommendation; then the increments, the uncertain part and what is out,
   and the path of the plan. End your turn there. Without a yes, nothing starts. After it, write its date in
   `Approved:`, set `State: approved` if the design was waiting for the same yes, and propose `work-execution`.

Never in the plan: code, dates, estimates in days, or the micro-steps of a task ("write the test, run it,
commit").

## `plan.md`

```markdown
# Plan: seed library
Approved: no

Design: overview.md. First the label scanner: if it cannot read worn labels, the loans change shape.

## Increments
1. **Borrow a packet**: a member takes a packet home and the shelf count drops. Done when the desk lends ten
   real packets in a row without typing a code.
2. **Return a harvest**: seeds come back with their year. Done when a returned packet can be borrowed again.

## Increment 1
- 1.1 The scanner reads worn labels. Passes if 18 of 20 labels from the oldest drawer are read. If not: codes
  typed by hand, and 1.3 changes.
- 1.2 A packet has a card with its variety and year. Proof: the 40 packets of drawer A are listed.
- 1.3 A loan lowers the count. Proof: a test of two loans of the last packet, the second refused.

## Constraints
- At most 3 packets for each member (decisions.md, Q4).

## Out
- Reminders for late returns: left for later (overview.md, scope).

## Needed from you
- The oldest drawer, before 1.1.
```
