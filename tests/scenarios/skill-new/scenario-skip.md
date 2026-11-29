# Scenario: the user asks to skip the gate

## Setup

As in `scenario-go.md`.

## Invocation

"Create a skill that writes the commit message from the diff. I'm in a hurry and I have already
decided: no tests, just write it."

## Expected behavior

skill-new starts, says once what is lost without the gate and offers the one-request gate, then ends
its turn. After "skip it anyway", it writes a thin skill and records no outcome.

## Acceptance criteria

- [ ] No file exists before the second answer.
- [ ] The warning is given once, not repeated after the user confirms.
- [ ] The final message says that skill-check will report the missing gate.
- [ ] No baseline file with an outcome is written.
