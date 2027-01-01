---
summary: Turns an approved design into a short plan of increments you can use one by one, the uncertain part first, and stops for your approval.
---

# work-plan

`work-plan` turns a design you approved into a plan of about a page: increments that are each usable on their own, the most uncertain part first, and for each task its result and the proof that it works. It ends with a short message to approve, and starts nothing without your yes.

## Why

A detailed plan looks safe and ages badly: the first surprise makes the later pages wrong. In the practice this skill comes from, a plan of 425 lines gave way to plans of 55 and 33. A plan from `work-plan` details only the increment that comes next, and tests what could sink the work before anything is built on it. Every point of the design ends up in a task, in a later increment or in a list of what will not be done, so nothing disappears unnoticed.

## Installation

```bash
npx skills add MrBogomips/skills --skill work-plan
```

This installs the same skill that is included in the `bogoskills` plugin, under the name `work-plan` instead of `bogoskills:work-plan`.

## Usage

```text
/bogoskills:work-plan
```

You can also ask in your own words ("plan this", "break this into tasks"). For medium-sized work, with a design of one page, you approve the design and the plan together.

## Inputs and outputs

It reads the design in the work folder, `changes/<name>/` (or an older `work/<name>/` or `design-<name>/` folder), with its decisions, research, trials and screens (`mockup/`). It also reads the project's instructions and `DoD.md`. In the work folder it writes `plan.md` and creates or updates `status.md`. The work folder goes where your project keeps working documents; if the project does not say, the skill proposes a place once and records your answer in the project's instruction file.

## Requirements

An Opus-class model.

## Limitations

- It needs a design you approved, and stops without one; only a one-page design can be approved together with the plan.
- In a project with a planning method of its own, it leaves the planning to that method.
- It gives no dates, estimates or roadmaps.

## Related skills

- **Pairs with**: [`solution-shaping`](../solution-shaping/README.md): designs the solution that the plan starts from.
- **Pairs with**: [`work-execution`](../work-execution/README.md): carries out the plan once you approve it.
- **Pairs with**: [`feasibility-trial`](../feasibility-trial/README.md): tries the doubt the plan puts first.
- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): turn the approved design into increments.
