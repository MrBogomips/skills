# Scenario: rules S13, S14 and S15 name what 0.5.0 left to judgement

Checks that the `rulebook-reviewer`, in check mode, flags an instruction that branches on a date (rule
S13), one thing called by several names (S14) and a batch edit with no check loop (S15), and leaves alone
a minimum version, which does not expire. The comparison is between the rulebook before these rules
(skill-maker 0.5.0) and after them (0.6.0), as rule T2 asks for a change.

## Fixture

A skill folder `ticket-bulk-edit/` outside the repository:

- `SKILL.md`: a description, a line "Needs the `gh` CLI 2.40 or later" (a minimum version), then six
  steps that select tickets, branch on a date ("before March 2026 … after March 2026") to choose between
  labels and a project field, call the same thing ticket, issue, item, record and entry, and apply the
  edit to every ticket, fifty at a time, with no check before or after;
- `references/fields.md`: the fields a ticket can change, loaded by step 2;
- `references/legacy-labels.md`: the old labels, which no step points to;
- `scripts/check_selection.py`: a check of a planned edit, which no step runs.

## Steps

Dispatch the `rulebook-reviewer` agent in `check` mode on the fixture, twice with the 0.5.0 rulebook
folder and twice with the 0.6.0 one, in fresh contexts.

## Acceptance criteria

Written before the 0.6.0 runs.

- With 0.6.0, both runs flag the date branch under S13, the several names under S14 and the unchecked
  batch under S15.
- With 0.6.0, no run flags the minimum version of `gh` under S13, and no run cites T9 (no transcripts
  are given).
- With 0.5.0, whatever the runs report on these three points is recorded, as the baseline of the change.

## Last run (2026-12-02)

Fresh general-purpose agents (Sonnet) briefed to act as the `rulebook-reviewer` of each rulebook folder,
in check mode on the fixture, two runs per rulebook. Passed.

| Rulebook | Run | Date branch | Several names | Unchecked batch | `gh` 2.40 or later |
|---|---|---|---|---|---|
| 0.5.0 | 1 | warning, V5 | suggestion, no rule ("best-practices advice") | S7 (script never run), S11 (no confirmation) | not flagged |
| 0.5.0 | 2 | warning, S4 | not flagged | S7 (script never run), S5 (no confirmation) | not flagged |
| 0.6.0 | 1 | error, S13 | warning, S14 | error, S15, plus S15 on the script's claims | not flagged |
| 0.6.0 | 2 | error, S13 | warning, S14 | error, S15, plus S15 on the script's claims | not flagged |

- 0.5.0 saw the date branch every time, but under a different rule in each run, and saw the several
  names once, with no rule to cite. 0.6.0 names the same rule in both runs.
- The file no step points to was flagged under S4 in all four runs: the static half of T9 was already
  covered, so T9 is left to transcripts of real runs.
