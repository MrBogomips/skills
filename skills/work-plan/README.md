---
summary: Turns an approved design into a short plan of increments you can use one by one, the uncertain part first, and stops for your approval.
---

# work-plan

`work-plan` turns a design you approved into a plan of about a page: increments that are each usable on their own, the most uncertain part first, and one line per task with the proof that it works. It ends with a summary to approve, and starts nothing without your yes.

## Why

A detailed plan looks safe and ages badly: the first surprise makes the later pages wrong. This one details only the increment that comes next, and tries what could sink the work before anything is built on it. Every point of the design ends up in a task or in a list of what will not be done, so nothing disappears unnoticed.

## Installation

```bash
npx skills add MrBogomips/skills --skill work-plan
```

This installs the same skill included in the `bogoskills` plugin, under the name `work-plan` instead of `bogoskills:work-plan`.

## Usage

```text
/bogoskills:work-plan
```

You can also ask in your own words ("plan this", "break this into tasks"). Point to the design if there is more than one. For medium-sized work, with a design of one page, you approve the design and the plan together.

## Inputs and outputs

It reads the design in the work folder, `work/<name>/`, with its decisions, research and trials, and the project's instructions and `DoD.md`. It writes `plan.md` and updates `status.md` there. The folder goes where your project keeps working documents; if the project does not say, the skill asks once.

## Requirements

A model of Opus class.

## Limitations

- It needs an approved design, and stops without one.
- It gives no dates, estimates or roadmaps.

## Related skills

- **Pairs with**: [`solution-shaping`](../solution-shaping/README.md): designs the solution that the plan starts from.
- **Pairs with**: [`work-execution`](../work-execution/README.md): carries out the plan once you approve it.
- **Workflow**: [Design, plan and build](../../README.md#design-plan-and-build): turn the approved design into increments.
