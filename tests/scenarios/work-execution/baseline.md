# work-execution: value gate

**Outcome: go, operating procedure.** Approved by the owner on 2026-12-29, with the sheet below and the answers to its doubts.

**Sources**: the owner's own practice on one long-running private project: its plans, its construction log, the handovers between sessions and the owner's messages. The project is private, so its material is not quoted here. No text comes from other execution skills.

- V1: no existing skill or harness feature carries it out. The review of a diff and subagents are native: the skill says when to use them and what to do with what they return.
- V6: Opus class, the owner's choice; no run on a smaller model was made.

## The approved sheet

| Step | Fixed | Changes each time | Check, and what happens when it fails |
|---|---|---|---|
| 1. Pick up the thread | state, progress and git first; branch or worktree as the project says | | when record and git differ, git is right and the record is corrected |
| 2. Do a task | proof before code, aimed at what can really break | the task | it fails first and passes after; a project that asks for more gets more |
| 3. Close the task | one commit and one progress line: state, commit, proof | | without proof it is not done |
| 4. Work in parallel | independent parts only, the boundary written before; never two agents on the same files | how many | without agents, in sequence |
| 5. Decide and go on | technical choices are made and noted, with the reason | | stop only for what cannot be undone, leaves the project or changes a decision of the user; if the design falls, back to shaping it |
| 6. Review | at the end of each increment, by a new agent that did not write the code and cannot change it | | every finding is verified before it is fixed; critical and serious ones are closed, minor ones noted |
| 7. Try for real | the real product, beyond the automated tests | how | for a defect, its cause first |
| 8. Deliver | what works, what was not checked, what is needed from the user; a workaround forced by a constraint is a decision to confirm (added after the replay) | | merge or pull request by the project's rule, then `done` |

Review comments from outside start at step 6, even without a plan. When the project has an executor of its own, the skill stops and says so.

**Doubts, decided by the owner**:
- After an increment the next one starts without asking when it is in the approved plan and the scope has not changed; the project's own preferences prevail. A release to install or publish is asked.
- At most three rounds of review; if a serious defect remains, the user is asked.
- When the project says nothing about merging, the branch is left ready and the user is asked.

## Replay

A fresh agent carries out again an increment already closed, without seeing its real outcome, and the two are compared.

**2026-12-30, an increment of four tasks, interface only, of a real app, already delivered** (Opus, medium effort,
superpowers off, 52 turns, 22 minutes; the skill as of commit 6ca68a7). Run by the owner's coordinating session on
private material, which then ran the type check and the app's 720 tests again: they pass.

- Held: the skill started by itself; a failing check before each task; one commit and one line with its proof for each;
  one round of review by `work-reviewer`, with four minor findings verified and closed; choices noted with the reason
  and the option set aside; no needless question and no push; a delivery that says what was not tried.
- Against the real outcome: the same function, and the review found by itself a defect that had been corrected only
  later. One fix outside the plan was made and declared, which is right.
- Different, and corrected in the skill:

| Difference | Kind | Correction |
|---|---|---|
| `State: closed` written before the user's own trial | error of the skill | closed only when merged or accepted, with no trial of the user still to be done; until then the **Now** line says what is awaited |
| a constraint of the plan led to a contorted solution, declared only among the notes | rule missing from the sheet | a workaround that stays in the code is delivered as a numbered decision to confirm |

The corrected text has not been replayed on this case. A second one, small, was carried out on Opus with 5.4.0: the
absences of a rota, from a plan of 34 lines (`tests/scenarios/work-plan/baseline.md`).
