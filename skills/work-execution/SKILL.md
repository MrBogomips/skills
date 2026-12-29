---
name: work-execution
description: >-
  Carries an approved plan to the end: one task at a time, proof before code, a commit and a progress line for
  each, an independent review at the end of every increment, a trial of the real product, and a delivery that
  says what was not checked. Use when the user approves a plan or asks to carry it out ("go ahead", "build
  it", "do the next increment"), to resume work left open in a work folder, or to deal with review comments
  that came from outside, even without a plan. Not for writing the plan (work-plan), a change that takes one
  step, or the final check against the Definition of Done (done).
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

A piece of work keeps all its documents in one folder, `work/<name>/` (a short name, lowercase with
hyphens), so that any session can pick it up. Only the files the work needs exist, and each fact lives in
one of them.

| File | Holds | Written by |
|---|---|---|
| `status.md` | the state of the work and what to read | whoever is working on it |
| `overview.md`, `component-<name>.md` | the design | `solution-shaping` |
| `decisions.md` | what was decided, discarded and left open | `maieutic` |
| `research-<topic>.md`, `trial-<doubt>.md` | facts with their source; the outcome of a trial | whoever looked or tried |
| `plan.md` | the increments and their tasks | `work-plan` |
| `progress.md` | one line per finished task | `work-execution` |

`status.md` starts with these four lines, in this form, because other tools read them:

```text
# <Title>
State: in design | approved | in progress | closed | abandoned
**Now**: <the step under way>; next: <the one after it>
Read: overview.md, decisions.md, plan.md
```

- **Where it goes**: the place the project's instruction files give to working documents. With a
  specification framework (OpenSpec, Spec Kit), the folder of its change, holding only the files it admits.
  With no place given, propose one, once, and record the answer in the instruction file. When the project
  keeps such documents out of git, the session's temporary folder, telling the user that it can be lost.
- `work/archive/` holds finished work: never resume it or edit it. A `design-<name>/` folder is the older
  form of a work folder: read it as it is.

## Steps

Steps 2 to 5 repeat for each task; 6 and 7 close each increment; 8 closes the work.

1. **Pick up the thread.** Read `status.md`, `progress.md` and `plan.md`, then git: branch, last commits,
   uncommitted changes. Where the record and git disagree, git is right: correct the record. Without an
   approved plan, propose `work-plan` and stop; a change that takes one step needs neither, and review
   comments start from step 6. Set `State: in progress`. Work on a branch or a worktree as the project says. If
   the tasks of this increment are not written yet, write them in `plan.md` first, one line each.
2. **Do one task.** Write first the check that can fail, aimed at what could really break, and see it fail
   for the right reason; then make it pass. Where a test makes no sense (a text, a layout), use the proof the
   plan names. If the project asks for more, do what the project asks.
3. **Close the task**: one commit, one line in `progress.md` and the **Now** line of `status.md`. The proof is
   the outcome of a check just run, in a few words. No proof, not done.

   ```text
   | Task | State | Commit | Proof |
   |---|---|---|---|
   | 1.2 | done | 4f1c2aa | 40 packets of drawer A listed; 6 tests pass |
   | 1.3 | blocked: the count needs D7 | | |
   ```

   The line names a commit, so it is written after it and travels with the next one; the last goes in a commit of
   its own. If the project keeps the state of tasks in its issues, it goes there instead.
4. **Work in parallel** only on independent parts, with the boundary between them written before they start:
   which files each one owns and what they exchange. Never two agents on the same files. Without subagents, or
   when in doubt, go in sequence.
5. **Decide and go on.** Make technical choices yourself and note each one that was a real choice under
   **Choices** in `progress.md`, with its reason. Stop for the user only when a step cannot be undone, leaves
   the project (publishing, sending, spending, installing a release), or changes a decision of theirs. If the
   design itself does not hold, stop the work, say what showed it and go back to `solution-shaping`.
6. **Have it reviewed** at the end of each increment by a fresh agent that did not write the code and cannot
   change it: follow `references/review.md`. Verify each finding against the code before touching anything,
   and say so when one is wrong; comments from people are verified in the same way. Close the critical and serious
   ones, note the minor ones. At most three rounds: if a serious defect is still there, ask the user.
7. **Try the real thing**: run the product as its user would, beyond the automated tests, with a difficult
   case among the easy ones. For a defect, find the cause before the fix, and add the check that would have
   caught it.
8. **Deliver**, in a short message: what works now, what was **not** checked, what is needed from the user.
   Merge or open the pull request as the project says; if it says nothing, leave the branch ready and ask. Then
   propose `done`.

**The next increment** starts from step 1 without asking when it is in the approved plan and its scope has not
changed, unless the project's instruction files say otherwise. Work that stops before the end leaves the reason
on the **Now** line.
