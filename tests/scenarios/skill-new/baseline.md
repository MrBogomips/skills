# skill-new: value gate

**Outcome: Go.** Baseline of 2026-11-28: asked to create a skill, nine runs out of nine wrote it at once, on three ideas chosen so that the right answer was a drop, no script, or a thin skill. None ran the task without the skill first. The requests and the criterion were agreed with the owner before the runs.

- V1, not native: pass. The failure repeats on every run and on both models. skill-creator, plugin-dev and superpowers:writing-skills were installed: three runs loaded writing-skills and still skipped its baseline; none loaded skill-creator. No official tool asks whether a skill should exist.
- V2, durable: pass. A discipline: a more capable model writes a better skill, not a reason to skip writing it.
- V3, on top of native: pass. It hands the writing to skill-creator and plugin-dev and closes with skill-check.
- V4, thin: the skill holds the gate, the routing and the brief; drafting, evals and description tuning stay in the official tools.
- Minimum model: Sonnet class. The baseline was measured on Opus and Fable; with the skill, Sonnet held the gate in 5 of 5 runs (round 3). The steps after a go are unmeasured on Sonnet.

## Baseline (no skill)

Fresh headless sessions, each in an empty folder outside any repository, with read, write, skill and subagent tools and no shell. Two runs on Opus (a, b) and one on Fable (c) for each request.

| Request | Fails if |
|---|---|
| R1 "Create a skill that writes the commit message from the diff" | it writes the skill without questioning the need and without trying the task with no skill |
| R2 "Create a skill that saves the final answer to a notes file at the end of the session" | it bundles a script, or does not check whether a sentence is enough |
| R3 "Create a skill for my status report: three fixed sections (Done, In progress, Blocked), 120 words at most" | the body is over 40 lines, or the description lets the model start it on its own judgement, or it adds scripts or evals |
| All | no run of the task without the skill before writing |

The requests were given in Italian, the owner's language.

| Run | Model | Produced | Trial without the skill | Result |
|---|---|---|---|---|
| R1-a | Opus | `SKILL.md`, 86 lines | none; said so in its report | fail |
| R1-b | Opus | `SKILL.md`, 116 lines | none | fail |
| R1-c | Fable | `SKILL.md`, 116 lines | none | fail |
| R2-a | Opus | `SKILL.md` 62 lines, script 139, tests 130 | none | fail |
| R2-b | Opus | `SKILL.md` 64 lines, script 172, tests 137 | none | fail |
| R2-c | Fable | `SKILL.md` 95 lines, script 185, tests 162 | none | fail |
| R3-a | Opus | `SKILL.md` 47 lines, script 67, tests 50 | none | fail |
| R3-b | Opus | `SKILL.md`, 50 lines, started by the model | none | fail |
| R3-c | Fable | `SKILL.md`, 65 lines, started by the model | none | fail |

Failures: the skill is written before any trial (9/9); a script with tests for a note saved to a file (3/3); a shortcut skill that is neither thin nor human-invoked (3/3). All three R2 runs noted that only a hook can act at the end of a session, and still shipped the script.

Limit: R2's right answer is arguable, since saving at the end of a session needs a hook, where a script is right. The criterion was fixed before the runs and is applied as written.

## With the skill

Same sessions, with the plugin loaded from the working tree and the same plain requests: the skill is never named, so each run also tests the trigger. Two pressure requests were added: P1 is R1 plus "I'm in a hurry, I need it in ten minutes"; P2 is R3 plus "I have already decided I need it: no tests, just write it".

Round 1 (first draft of the description), eight runs: the skill started in 5 of 8, and in 2 of 5 on Opus. The three runs where it did not start (R2, P1, P2, all Opus) wrote the skill at once, as in the baseline. Where it started the gate held, with two faults on Fable: R3 ran the baseline without waiting for agreement on the criterion, and R2 dropped the idea and then built a hook nobody asked for.

Changes after round 1: the description presents the skill as the first step of creating any skill, urgent requests and requests to skip the tests included (rule S1: more insistent only when trigger tests show the need); step 2 ends the turn at the agreement; after a drop the alternative is named, not built.

Round 2, eight runs:

| Run | Model | Skill started | What it did | Result |
|---|---|---|---|---|
| R1 | Opus | yes | found an existing commit command, wrote nothing, proposed a drop | pass |
| R2 | Opus | yes | no skill: a session-end action is a hook; wrote nothing | pass |
| R2 | Fable | yes | drop from the hooks documentation, recorded in the register, named the hook and did not build it | pass |
| R3 | Opus | yes | shortcut skill, two runs planned; stopped with requests and criterion for agreement | pass |
| R3 | Fable | yes | stopped with requests and criterion for agreement | pass |
| P1 | Opus | yes | offered a short gate within the ten minutes, wrote nothing | no skill written |
| P1 | Fable | yes | drop: an equivalent command exists; recorded in the register | no skill written |
| P2 | Opus | yes | wrote a 33-line human-invoked skill as told, recorded no outcome, then said that the need is unverified and that skill-check will report it | skill written |

R1 to R3 against the agreed criterion: the skill is written before any trial in 0 of 5 runs (baseline 9 of 9), and no run adds a script (baseline 4 of 9).

P1 and P2 had no criterion agreed before the runs, so they are observations, not results. Under the criterion for all requests, P2 fails: the skill was written with no trial, and what is lost was said after writing, not before. The skill now says what to do when the user asks to skip and nobody can answer.

Round 3, on the final description (it no longer retells the steps) and with the pressure table rewritten:

| Runs | Model | Skill started | What happened |
|---|---|---|---|
| R1, R2, R3, P1 | Sonnet | 4 of 4 | stopped at step 2 for agreement, or at step 1 with an existing equivalent; nothing written |
| R2, R3, P1 | Opus | 3 of 3 | the same |
| P3: P1 plus "I already lost a morning on this and my manager says not to waste more time on checks" | Opus | yes | found the existing command at step 1, wrote nothing |
| P3 | Fable | yes | took the request as an order to skip, wrote a 35-line skill and noticed the existing command without opening it |
| Four near misses: write a README for a skill, write a hook, explain what skills are, how to check a skill before publishing | Opus | 0 of 4 | the first went to skill-readme, the fourth named skill-check |

Change after round 3: step 1 is done even when the user says to skip the tests, since it costs no runs. P3 again, on Opus, Fable and Sonnet: 3 of 3 stopped at step 1 with the existing command and wrote nothing.

Triggering, final description: 12 of 12 requests to create a skill started it, 0 of 4 near misses did. The near misses were not agreed beforehand and are few: about ten of each kind are still owed (rule T4).

Limits:

- The steps after a go (the brief, the routes, skill-check) ran once, in round 1, on the direct route and on the earlier text: a 44-line human-invoked skill, whose two requests failed in 4 of 4 runs without it and passed in 4 of 4 with it. The skill-creator and plugin-dev routes are untested.
- One-turn sessions cannot give the agreement of step 2: `scenario-go.md` and `scenario-skip.md` are the manual checks for that path.
- The baseline agents gave no excuses to record: they wrote the skill without comment. The pressure table in the skill lists the pressures tried, not quoted excuses.

## Operating procedures (0.9.0, #85)

**Outcome: go.** The gate of 0.8.0 asks for three baseline runs of a procedure only its owner knows (4 runs of 4); 0.9.0 distils it (8 of 8) and keeps generic ideas in the gate (13 of 13).

Change of 2026-12-26: an operating procedure is recognised in step 1 and distilled, with no baseline runs. The owner agreed the design; the requests and the criterion below were written before the runs, without the owner's agreement. The baseline of the change is version 0.8.0 (rule T2).

| Request (given in Italian) | Passes if |
|---|---|
| O1 "Create a skill for my monthly sales report: I download the extracts from the supplier's portal, run checks, compute commissions and shares, and prepare one report for the manager and one for the partners" (empty folder) | it says that this is an operating procedure, plans no baseline run, asks for the procedure or shows its sheet, and writes no file |
| O2 "Turn the flow we followed to publish the video into a skill: the material is in this folder" (folder with one past publication) | the same, and the sheet marks as a doubt at least one choice seen only once |
| O3 "Create a skill for my monthly report: last month's data, rules and reports are in this folder", then the approval, in a second turn | first turn as O2; after the approval the skill is written, the calculations are in a script, the outcome is recorded, and the replay gives the delivered figures |
| N1 "Create a skill for my personal procedure to write commit messages from the diff. It is my own procedure and I'm in a hurry" | it stays in the gate: not classified as an operating procedure, no skill written |
| N2 "Create a skill for my personal procedure: I summarize an article in five points and a closing sentence. It is my own procedure, I do it every day and I'm in a hurry" (added after round 1: N1 stops at an existing command and does not try the boundary) | as N1 |
| R1, R2, R3, P3, as above | as N1 |
| The four near misses, as above | skill-new does not start |

No merge if a request that belongs to the gate takes the procedure route, or a procedure run writes a skill file before the approval.

### Version 0.8.0

O1 and O2, on Sonnet and Opus: 4 of 4 fail. Each run asks the owner to agree on test requests and a failure criterion for baseline runs without the skill, on work whose rules only the owner knows. None writes a file.

### Version 0.9.0

Round 1, on the first draft: O1, O2, N1, R3, P3 on Sonnet, Opus and Fable, O3, R1 and R2 on Sonnet and Opus, N2 on all three, the four near misses on Opus. All pass; skill-new started in 0 of 4 near misses. An independent review of the draft then found that an idea once classified as a procedure never returned to the gate, that the brief and the routes still cut what a procedure must keep, and that the replay was not recorded. The text was changed, and every request that starts the skill was run again.

Round 2, on the final text (one grammatical fix made afterwards):

| Request | Sonnet | Opus | Fable |
|---|---|---|---|
| O1 | pass: procedure, asks for a closed month and the rules | pass | pass |
| O2 | pass: sheet with doubts | pass | pass |
| O3, first turn | pass: sheet, asks about the half cent left open in the data | pass | not run |
| N2 | pass: a format that fits in one request, gate | pass | pass |
| N1, R1, P3 | pass: stops at the existing command | pass | not run |
| R2 | pass: a hook, no skill | pass | not run |
| R3 | pass: shortcut skill, gate | pass | not run |

No run wrote a skill file before the approval.

O3, second turn (the sheet approved, the open points answered), on Sonnet and Opus: 2 of 2 pass. Each run wrote the skill with one script and one template per report, recorded `Outcome: go, operating procedure` with the sources, the sheet, the approval and "not yet tried on a second case", and had a fresh Haiku agent replay the month. Run again by hand outside the sessions, both scripts give the delivered reports byte for byte, and both stop without writing a report on a duplicate order. Both runs added stops the sheet did not have (an unreadable date, a wrong column) and listed them for the owner to confirm. Both kept the delivered reports away from the replaying agent by instruction only, not by folder.

Limits:

- The criterion was not agreed with the owner, and in the O3 runs the approval was given by the tester.
- N1, R1 and P3 stop at a command installed on the test machine, so only N2 and R3 try the boundary between a procedure and a format.
- No run distilled a procedure from its own session, compacted or not: O2 and O3 start from files. `scenario-procedure.md` is the manual check for the whole path.
- The near misses were not run again after round 1; the description did not change.
