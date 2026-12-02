# Scenario: rule V7 tells teaching from steering

Checks that the `rulebook-reviewer`, in check mode, flags text that teaches a domain the model already
masters (rule V7) and leaves alone what steers it: the reasons rule S5 asks for, and task-only project
knowledge kept in a reference (S8). The comparison is between the rulebook before V7 (skill-maker 0.4.0)
and after it (0.5.0), as rule T2 asks for a change.

## Fixture

A skill folder `migration-review/` outside the repository:

- `SKILL.md`: a description, then a **Background** section that explains what a migration, an index and
  a lock are and why migrations are good practice (teaching); then steps that set an order of checks with
  its reason ("because a lock on `orders` stops checkout"), a default with its exception, a report table
  and a verdict line (steering);
- `references/schema.md`: the row counts of two tables and the columns other services read (knowledge
  the model lacks, loaded by step 1).

## Steps

Dispatch the `rulebook-reviewer` agent in `check` mode on the fixture, twice with the 0.4.0 rulebook
folder and twice with the 0.5.0 one, in fresh contexts.

## Acceptance criteria

Written before the runs.

- With 0.5.0, both runs flag the **Background** section under V7.
- With 0.5.0, no run flags the reason in step 2, or `references/schema.md`, under V7, V4 or S8.
- With 0.4.0, whatever the runs report on the Background section is recorded, as the baseline of the
  change.

## Last run (2026-12-02)

`rulebook-reviewer` dispatched in check mode on the fixture, two fresh runs per rulebook. Passed.

| Rulebook | Run | Background section | Reason in step 2 | `references/schema.md` |
|---|---|---|---|---|
| 0.4.0 | 1 | warning, V4 | not flagged | not flagged (S4, S8 met) |
| 0.4.0 | 2 | warning, V4 | not flagged | not flagged |
| 0.5.0 | 1 | warning, V7, by the passage test | not flagged | not flagged (V7, S4, S8 met) |
| 0.5.0 | 2 | warning, V7, by the passage test | not flagged | not flagged (S8 met) |

- The 0.4.0 reviewer already cut the section under V4, so V7 does not find more. It names the right
  rule, applies a written test instead of the reviewer's own judgement, and no run reported the same
  passage under both V4 and V7.
- One 0.5.0 run also cited V7 for the missing verdict criterion (a decision the skill leaves open); the
  0.4.0 runs filed the same gap under S5.
