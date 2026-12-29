---
summary: Decides by trial whether a new skill should exist, distils your own operating procedures without a trial, then gets the skill written.
---

# skill-new

Takes a skill idea and first asks whether it should become a skill at all. It runs the task on fresh
agents without the skill, against a failure criterion you agree to beforehand, and ends in go, reshape
or drop. An operating procedure of your own is not tried: it is distilled into a sheet you approve.

After a go, the skill is written with only what the runs or the sheet call for, and checked with
`skill-check`.

## Why

Asked to create a skill, an agent wrote one at once in nine runs out of nine, on three ideas whose right
answer was a drop, no script or a thin skill: none tried the task without the skill first. skill-creator
and plugin-dev help write and test a skill, and neither asks whether it should exist. skill-new puts that
question first and answers it with runs, with drop as the default outcome.

A procedure only you know, such as a monthly report with its checks or the publication of a video, is
the exception: no model could pass that trial. There the value is that every run follows the same steps,
and that the procedure changes only when you decide.

## Usage

```text
/bogoskills:skill-new <the skill idea, in a sentence>
```

- A plain request starts it too: "create a skill that writes our release notes".
- When something you have already does the job, it says so and stops.
- **For most ideas**, you approve the test requests and what counts as a failure before anything runs. A go
  needs a failure that repeats, and the skill is then written thin. A drop comes with what to do instead.
- **For an operating procedure**, you approve its sheet instead: what is fixed, what changes each time, the
  checks and your reviews. Ask at the end of the session where the work was done, point to past outputs, or
  describe it and answer the questions. The skill keeps every choice you approved.
- To change a procedure, ask again: the skill is updated after the same approval.
- In a hurry, ask for the one-request gate. If you skip the gate, `skill-check` reports it. The approval of a procedure's sheet cannot be skipped.

## Inputs and outputs

The outcome is recorded with your project's test material, where its instruction files say or where you
agree: by default a go or reshape at the top of `tests/scenarios/<skill>/baseline.md`, and a drop as one
line in `tests/scenarios/dropped.md`. For an operating procedure, `baseline.md` holds the approved sheet. After a go, the new skill is written where your project keeps its
skills.

## Requirements

The `bogoskills` plugin, on a model of Sonnet class or above, and Python 3.9 or later for the closing
`skill-check`. skill-creator and plugin-dev are
recommended: see the [plugin README](../README.md#recommended-tools).

## Limitations

- The gate costs model usage: three runs of each test request, two for a shortcut skill, and as many again
  with the skill. A procedure costs the replay of a past case.
- Three runs do not catch a failure that happens once in ten.
- The routes through skill-creator and plugin-dev have not been tested yet, nor has distilling a procedure from the session
  where the work was done: the recorded runs started from files.
- Without skill-creator or plugin-dev the skill is written directly, with the manual tests of the
  rulebook.

## Related skills

- **Pairs with**: [`skill-check`](../skill-check/README.md): checks the new skill against the rulebook once it is written.
- **Pairs with**: [`skill-readme`](../skill-readme/README.md): drafts the public README of the new skill.
- **Workflow**: [Create a new skill](../../README.md#create-a-new-skill): decide by trial whether the skill should exist, or distil a procedure of your own, then get it written.
