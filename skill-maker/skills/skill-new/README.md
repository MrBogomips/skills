---
summary: Decides by trial whether a new skill should exist, then gets it written thin with the official authoring tools.
---

# skill-new

Takes a skill idea and first asks whether it should become a skill at all. It runs the task on fresh
agents without the skill, against a failure criterion you agree to beforehand, and ends in go, reshape
or drop. After a go it gets the skill written with only what the runs showed missing, and closes with
`skill-check`.

## Why

Asked to create a skill, an agent wrote one at once in nine runs out of nine, on three ideas whose right
answer was a drop, no script or a thin skill: none tried the task without the skill first, and every run on a "save a note" idea
added a script of over a hundred lines with tests. skill-creator and plugin-dev help write and test a
skill, and neither asks whether it should exist. skill-new puts that question first and answers it with
runs, with drop as the default outcome, and then uses those tools for what they do well.

## Usage

```text
/skill-maker:skill-new <the skill idea, in a sentence>
```

- You approve the test requests and what counts as a failure before anything runs.
- A go needs the same failure in at least two runs.
- After a go, the skill is written thin, directly or through skill-creator or plugin-dev, with a brief
  that carries the rulebook.
- In a hurry, ask for the one-request gate. If you say to skip the gate, the skill is written thin with
  no recorded outcome, and `skill-check` reports the missing gate.
- A drop comes with what to do instead, and is recorded in one line so it can be reopened.

## Inputs and outputs

The outcome is recorded with your project's test material, where its instruction files say or where you
agree: by default a go or reshape at the top of `tests/scenarios/<skill>/baseline.md`, and a drop as one
line in `tests/scenarios/dropped.md`. After a go, the new skill is written where your project keeps its
skills.

## Requirements

The `skill-maker` plugin, on a model of Sonnet class or above. skill-creator and plugin-dev are
recommended: see the [plugin README](../../README.md#recommended-tools).

## Limitations

- The baseline costs model usage: three runs of each test request, two for a shortcut skill.
- Three runs do not catch a failure that happens once in ten.
- The routes through skill-creator and plugin-dev have not been tested yet.
- Without skill-creator or plugin-dev the skill is written directly, with the manual tests of the
  rulebook.

## Related skills

- **Pairs with**: [`skill-check`](../skill-check/README.md): checks the new skill against the rulebook once it is written.
- **Pairs with**: [`skill-readme`](../skill-readme/README.md): drafts the public README of the new skill.
- **Workflow**: [Create a new skill](../../../README.md#create-a-new-skill): decide by trial whether the skill should exist, then get it written.
