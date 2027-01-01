---
summary: Finds why something fails before anything is changed, then fixes the cause where it starts and looks for it elsewhere, with a test that keeps it from coming back.
---

# root-cause

`root-cause` handles a bug, a failing test or unexpected behavior. It reproduces the failure and finds the cause before it changes any code. Then it fixes the cause, there and wherever else the same mistake was made, with a test for each fix. The report says what caused the failure, what shows it and what is not proved.

## Why

Agents are good at finding the cause of a defect, but they easily leave the same mistake behind elsewhere. In one of the three real defects we tried, all three agents working without the skill mentioned the repeated mistake and left it there; with the skill, all three fixed it. The skill makes looking for it a step: it makes the small fixes at once and proposes the others, with the reason.

A defect that cannot be reproduced gets no blind fix. A test that fails now and then is measured before and after the fix, instead of being run again until it passes.

## Installation

```bash
npx skills add MrBogomips/skills --skill root-cause
```

This installs the same skill that is included in the `bogoskills` plugin, under the name `root-cause` instead of `bogoskills:root-cause`.

## Usage

```text
/bogoskills:root-cause the total of the invoice is ten times too high
```

You get the fix, its test and the report. If you only ask why something fails, the skill stops at the cause and proposes the fix.

You rarely need to name it: the agent starts it by itself when you say that something does not work ("X doesn't work, fix it", "this test fails now and then"). It is not for a typo or for a defect whose cause has already been shown.

## Inputs and outputs

The skill reads the error, the logs, the code and its history, and works on copies of your data. It leaves the fixes and their tests in the code, including small fixes in files you did not mention, and a short report in the conversation. If it cannot reproduce a defect, it leaves at most something that will show the defect next time, such as a log line. When the defect belongs to an open piece of work, it adds a line to `changes/<name>/progress.md`; otherwise it creates no document. It commits only as you or your project ask.

## Requirements

- A model of Sonnet class or above.
- A shell, and what is needed to run the program and its tests.

## Limitations

- After three failed fixes it stops and discusses the design with you.
- It proposes, but does not make, any fix that is not small or that touches your data, another repository or a behavior that may be intentional.
- When the cause is outside your code, it shows the evidence and handles the case with a clear message; it cannot fix the cause.
- Not tried yet: the stop after three failed fixes, and a cause outside your code.

## Related skills

- **Pairs with**: [`work-execution`](../work-execution/README.md): for a defect that turns up while a plan is being carried out.
- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): find why a check fails, when the cause is not evident.
