---
name: work-execution
description: >-
  Carries an approved plan to the end without asking at every step, and leaves finished and reviewed work, with
  a record that any session can resume from. Use when the user approves a plan or asks to carry it out ("go
  ahead", "build it", "do the next increment"), to resume work left open in a work folder, or to deal with
  review comments that came from outside, even without a plan. Not for writing the plan (work-plan), a change
  that takes one step, or the final check against the Definition of Done (done).
license: MIT
compatibility: >-
  Any agent harness with access to files and git. Uses subagents when the harness has them and works in
  sequence when it does not.
metadata:
  minimum-model: Opus class
---

# Work execution

Needs a model of Opus class. On a less capable model, tell the user before going on.

Take an approved plan to the end without asking at every step, and leave a record that lets another session
continue. The user approved the design and the plan: from there on the technical choices are yours, and so is
the duty to show that each thing works.

If the project has an executor of its own (a `filierai/` folder, an orchestrator named in its instruction
files), stop and say so: that one leads. The project's instruction files prevail over everything below.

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

Steps 2 to 5 repeat for each task; 6 and 7 close each increment; 8 closes the work.

1. **Pick up the thread.** Read `status.md`, `progress.md` and `plan.md`, then git: branch, last commits,
   uncommitted changes. Where the record and git disagree, git is right: correct the record. Without an
   approved plan (a date in its `Approved:` line, or the user's yes in this conversation), propose `work-plan`
   and stop; a change that takes one step needs neither, and review comments have
   [a path of their own](#review-comments-from-outside). Set `State: in progress`. Work on a branch or a
   worktree as the project says; if it says nothing, on a new branch. If the tasks of this increment are not
   written yet, write them in `plan.md` first, one line each.
2. **Do one task.** Write first the check that can fail, aimed at what could really break, and see it fail
   for the right reason; then make it pass. Where a test makes no sense (a text, a layout), use the proof the
   plan names. If the project asks for more, do what the project asks. When a check fails and evidence does not
   already show why, use `root-cause` before you change anything; without that skill, find the cause, add the check
   that would have caught it, then fix, and look for the same cause elsewhere. A fix elsewhere gets a commit and a
   line in `progress.md` of its own; in files another agent is working on, pass it on instead.
3. **Close the task**: one commit, one line in `progress.md` and the **Now** line of `status.md`. The proof is
   the outcome of a check just run, in a few words. No proof, not done.

   ```text
   | Task | State | Commit | Proof |
   |---|---|---|---|
   | 1.2 | done | 4f1c2aa | 40 packets of drawer A listed; 6 tests pass |
   | 1.3 | blocked: the count needs Q7 | | |
   ```

   The line names a commit, so it is written after it and travels with the next one; the last goes in a commit of
   its own. If the project keeps the state of tasks in its issues, it goes there instead. If the
   work folder is out of git, the line just stays in it.
4. **Work in parallel** only on independent parts, with the boundary between them written before they start:
   which files each one owns and what they exchange. Never two agents on the same files. Without subagents, or
   when in doubt, go in sequence.
5. **Decide and go on.** Make technical choices yourself and note each one that was a real choice under
   **Choices** in `progress.md`, with its reason. Note there too each point where what you build differs from
   the design, and mark what lasts (**What lasts**, above). When a constraint of the plan forces a workaround
   that will stay in the code, note it there as a decision to confirm. Stop for the user only when a step cannot
   be undone, leaves the project (publishing, sending, spending, installing a release), changes a decision of
   theirs, or when `root-cause` says to stop. If the design itself does not hold, stop the work, say what showed it
   and go back to `solution-shaping`.
6. **Have it reviewed** at the end of each increment by a fresh agent that did not write the code and cannot
   change it: follow `references/review.md`. Verify each finding against the code before touching anything,
   and say so when one is wrong. Close the critical and serious ones, note the minor ones. At most three
   rounds: if a serious defect is still there, ask the user.
7. **Try the real thing**: run the product as its user would, beyond the automated tests, with a difficult
   case among the easy ones. For a defect, find the cause first, as in step 2.
8. **Deliver**, in a short message: what works now, what was **not** checked, what is needed from the user.
   Decisions to confirm come numbered, not among the notes: each workaround a constraint forced, with what it
   costs and what you would do without the constraint. Merge or open the pull request as the project says; if it
   says nothing, leave the branch ready and ask. The work
   stays `in progress`, with what is awaited on the **Now** line, until it is merged, or the user has accepted
   it, and no trial of theirs is still to be done. Then propose `done`, which closes and archives it; without
   `done`, show the user the lines marked `Lasts ->`, offer to bring them into the documentation, then set
   `State: closed` yourself, in a commit of its own.

**The next increment** starts from step 1 without asking when it is in the approved plan and its scope has not
changed, unless the project's instruction files say otherwise. Work that stops before the end leaves the reason
on the **Now** line.

## Review comments from outside

Comments from a person or a tool on work already done start here, with or without a plan:

1. Read the comments and the change they are about, then verify each one against the code, as in step 6. The
   table at the end of `references/review.md` says what to do with each.
2. Fix the confirmed ones as in step 2, with a commit for each. No new review is started, unless the fixes
   change how the thing works.
3. Answer every comment: what changed and in which commit, or why nothing did, with the evidence. Minor
   findings left open go in the answer; add a line to `progress.md` only when the work has a folder. Post the
   answers outside the project only if the user asked for that; otherwise give them the text.
