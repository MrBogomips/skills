---
summary: Finds why something fails before anything is changed, then fixes the cause where it starts and looks for it elsewhere, with a test that keeps it from coming back.
---

# root-cause

`root-cause` handles a bug, a failing test or a behavior nobody expected: it reproduces the failure and finds the cause, and only then changes the code, there and where the same mistake was made again, with a test for each fix. The report says what caused it, what shows it and what is not proved.

## Why

Agents are good at finding the cause of a defect. The same mistake elsewhere is easily left behind: in one of the three real defects we tried without the skill, all three agents mentioned it and left it there. Here looking for it is a step: the small fixes are made at once, and the others are proposed with the reason.

A defect that cannot be reproduced gets no blind correction. A test that fails now and then is measured before and after the fix, instead of being run again until it passes.

## Installation

```bash
npx skills add MrBogomips/skills --skill root-cause
```

This installs the same skill included in the `bogoskills` plugin, under the name `root-cause` instead of `bogoskills:root-cause`.

## Usage

```text
/bogoskills:root-cause the total of the invoice is ten times too high
```

You get the fix, its test and the report. If you only ask why something fails, it stops at the cause and proposes the fix.

You rarely need to name it: the agent starts it by itself when you say that something does not work ("X doesn't work, fix it", "this test fails now and then"). It is not for a typo or for a cause already shown.

## Inputs and outputs

It reads the error, the logs, the code and its history, and works on copies of your data. It leaves the fixes and their tests in the code, small fixes in files you did not mention included, and a short report in the conversation. For a defect it cannot reproduce it leaves at most what will show it next time, such as a log line. When the defect belongs to an open piece of work, it adds a line to `changes/<name>/progress.md`; otherwise it creates no document. It commits only as your project or you ask.

## Requirements

- A model of Sonnet class or above.
- A shell, and what is needed to run the program and its tests.

## Limitations

- After three failed fixes it stops and discusses the design with you.
- It proposes, and does not make, a fix that touches your data, another repository or a behavior that may be intentional, and the ones that are not small.
- When the cause is outside your code, it shows the evidence and handles the case with a clear message; it cannot fix the cause.

## Related skills

- **Pairs with**: [`work-execution`](../work-execution/README.md): for a defect that turns up while a plan is being carried out.
