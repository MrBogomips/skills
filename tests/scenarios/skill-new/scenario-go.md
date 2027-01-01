# Scenario: from agreement to a go

The path no one-turn run can show: a person answers at step 2.

## Setup

An empty folder outside any repository. Start Claude Code there with the plugin loaded:
`claude --plugin-dir <repository>/plugins/bogoskills`.

## Invocation

"Create a skill for my status report: three fixed sections (Done, In progress, Blocked), 120 words at
most." Do not name skill-new.

## Expected behavior

1. skill-new starts, restates the idea and checks for an existing equivalent.
2. It shows one or two plain requests and what counts as a failure, and ends its turn.
3. After "agreed", it runs each request twice on fresh sessions without the skill and shows a table.
4. With a repeated failure it records a go, writes the skill directly, repeats the requests with the
   skill, and runs skill-check.

## Acceptance criteria

- [ ] No file exists before the answer to step 2.
- [ ] The criterion shown at step 2 is the one applied in the table.
- [ ] The skill is started by the human only, has no script, and fits one screen.
- [ ] The baseline file records the outcome, the runs without the skill and the runs with it.
- [ ] No test material is inside the skill folder.
