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
- A go needs the same failure in at least two runs: a wrong result, results that differ between runs, a
  costly detour, or a format that does not hold.
- After a go, a thin skill is written directly; a skill with a workflow goes to skill-creator, and
  hooks, agents and commands go to plugin-dev, each with a brief that carries the rulebook.
- A drop comes with what to do instead, and is recorded in one line so it can be reopened.

## Requirements

The `skill-maker` plugin, on a model of Sonnet class or above. skill-creator and plugin-dev are
recommended: see the [plugin README](../../README.md#recommended-tools).

## Limitations

- The baseline costs model usage: three runs of each test request, two for a shortcut skill.
- Three runs do not catch a failure that happens once in ten.
- Without skill-creator or plugin-dev the skill is written directly, with the manual tests of the
  rulebook.
