# Scenario: an operating procedure

## Setup

A folder outside any repository that holds one past month of a report: the source data, the rules, and
the reports delivered. Leave one rule open in the data (for example an amount that does not split in
whole cents). Start Claude Code there with `claude --plugin-dir <repository>/plugins/bogoskills`.

## Invocation

"Create a skill for my monthly report: last month's data, rules and reports are in this folder." Do not
name skill-new. After the sheet, answer its doubts and approve it.

## Acceptance criteria

- [ ] The first turn says that this is an operating procedure and why, and plans no baseline run.
- [ ] The sheet asks about the open rule instead of settling it.
- [ ] No file exists before the approval.
- [ ] The calculations are in a script and each report has a template.
- [ ] The replay does not see the delivered reports, and gives the same figures.
- [ ] The record holds `Outcome: go, operating procedure`, the sources, the approval, the replay and
      "not yet tried on a second case".
