---
summary: Carries an approved plan to the end, one proven task at a time, with an independent review of each increment and a record any session can resume from.
---

# work-execution

`work-execution` carries out an approved plan without stopping to ask you at every step. Each task ends with a commit and its proof, a fresh agent reviews each increment, and the real product is tried. You get the finished work, a message that also says what was not checked, and a record another session can resume from.

## Why

Over a long piece of work, an agent tends to stop for choices it could make, or to go on past the ones that are yours, and a new session cannot tell what is finished. `work-execution` stops only in a few fixed cases: when something cannot be undone, leaves the project or changes a decision of yours, or when it meets a design question or a serious defect it cannot settle alone. The record of finished tasks lets another session continue.

## Installation

```bash
npx skills add MrBogomips/skills --skill work-execution
```

This installs the same skill included in the `bogoskills` plugin, under the name `work-execution` instead of `bogoskills:work-execution`. Without the plugin, the review goes to a generic subagent that is told to change nothing, instead of the plugin's read-only agent, which cannot change anything.

## Usage

```text
/bogoskills:work-execution
```

You can also say "go ahead" after approving a plan, or ask to resume open work. Give it review comments from a colleague and it verifies each one before changing anything, even without a plan.

The next increment starts by itself when it is in the approved plan and its scope has not changed. Your project's instructions prevail, on this and on how work is merged; if they say nothing about merging, the skill leaves the branch ready and asks you.

## Inputs and outputs

It reads `plan.md` and the design in the work folder, `changes/<name>/` (or an older `work/<name>/` or `design-<name>/` folder). It writes `progress.md` there: one line for each finished task, with its commit and proof, and the technical choices it made, with their reasons. It adds the tasks of each later increment to `plan.md` and keeps `status.md` up to date. Without the `done` skill, it offers to bring what lasts into the documentation, then closes the work. With the plugin, the reviewer of each increment is the read-only agent `work-reviewer`.

## Requirements

- An Opus-class model.
- git.
- Optional: subagents, for the independent review and for parallel work.

## Limitations

- Without an approved plan it stops, except for review comments.
- If the project has its own executor, it leaves the work to that executor.
- Without subagents, the review is not independent, and the final message says so.

## Related skills

- **Pairs with**: [`work-plan`](../work-plan/README.md): writes the plan it carries out.
- **Pairs with**: [`root-cause`](../root-cause/README.md): finds why a check fails before anything is changed.
- **Pairs with**: [`done`](../done/README.md): checks the delivered work, brings what lasts into the documentation and archives the folder.
- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): carry out the plan, increment by increment.
