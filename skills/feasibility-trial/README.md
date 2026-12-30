---
summary: Tries a doubt that could sink a design with throwaway code, against a threshold written beforehand and on hard cases, and says what the trial does not prove.
---

# feasibility-trial

`feasibility-trial` settles, with throwaway code, one doubt that could sink a design. The threshold is written before the first run, the cases include awkward ones, and the candidates are compared with what you use today or with the real thing. One file gives the outcome, its numbers, what changes in the design and what was not proved.

## Why

A quick experiment can succeed for the wrong reasons: the cases are easy, or the bar moves once the numbers are in. Here the threshold does not move, and a result just under it does not hold. Errors nobody is warned about count more than the average, and the worst cases are reported with the rest. The code is thrown away even when it works, so a trial never becomes the product by accident.

## Installation

```bash
npx skills add MrBogomips/skills --skill feasibility-trial
```

This installs the same skill included in the `bogoskills` plugin, under the name `feasibility-trial` instead of `bogoskills:feasibility-trial`.

## Usage

```text
/bogoskills:feasibility-trial can the scanner read our oldest labels?
```

You can also ask in your own words ("try it before we build on it", "which of these two is good enough?"). Where measures are not enough, such as a voice or an image, you judge the results yourself, blind and all at once, on one page.

## Inputs and outputs

It reads the design and the plan in the work folder, `changes/<name>/`, and takes the threshold from them; when they have none, it sets one and marks it as its own. It writes `trial-<doubt>.md` there: the criterion with its date, the cases, the results, the outcome (holds, does not hold, something else is needed) and what is needed to repeat the trial. It adds the file to the list in `status.md` and does not change the design or the plan: it tells you what should change. With no work folder yet, it creates one where your project keeps working documents; if the project does not say where, it proposes a place once and records your answer.

## Requirements

- A model of Sonnet class or above.
- A shell, and whatever the candidates need to run.

## Limitations

- The outcome is worth what the cases are worth: with none that is real and hard, it cannot say that the solution holds.
- It is not for testing code that ships, or for a first version to keep.
- It keeps no code: what is worth keeping becomes a task of the plan.

## Related skills

- **Pairs with**: [`work-plan`](../work-plan/README.md): puts the doubt first in the plan, with its threshold.
- **Pairs with**: [`domain-research`](../domain-research/README.md): answers first what a page can answer.
- **Workflow**: [Design, plan and build](../../README.md#design-plan-and-build): try what could sink the design.
