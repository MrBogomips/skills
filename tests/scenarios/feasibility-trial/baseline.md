# feasibility-trial: value gate

**Outcome: go, operating procedure.** Approved by the owner on 2026-12-30, with the sheet below and the answer to its doubt.

**Sources**: the owner's method for a piece of work and their practice of trials before a design. The project it comes from is private, so its material is not quoted here. No text comes from other skills.

- V1: writing a quick prototype is native. No existing skill or feature fixes the threshold before the run, asks for hard cases, counts unreported errors apart and says what was not proved.
- V6: Sonnet class, from the trials below.

## The approved sheet

| Step | Fixed | Changes each time | Check, and what happens when it fails |
|---|---|---|---|
| 1. Write the criterion first | question, threshold, stop and "if it does not pass", written and dated before trying | the values | the threshold is not touched after seeing the results |
| 2. Choose hard cases | at least one real and awkward case, its right answer prepared beforehand | the cases | an easy case, or one we wrote, is not enough, and that is said |
| 3. Put a comparison | today's solution, or the real one, among the candidates | | |
| 4. Stay out of the product | throwaway code, copies of the data, one candidate at a time | | space and license checked before |
| 5. Measure | errors **not reported** count more than the average | the measures | the worst cases and the failed runs are reported too |
| 6. Have the user judge | only where measures are not enough: blind, all in one go, on one page with the vote | | |
| 7. Close | it holds, it does not, or something else is needed; what changes in the design; what the trial does **not** prove | | if the method was corrected on the case, a second case is needed |

**Doubt, decided by the owner**: the code of a trial is always thrown away, even when it works; to keep it, it goes through the plan.

## Trials

2026-12-30, headless runs in an empty configuration with the skill's text given as the invoked skill, one run on Sonnet
and one on Opus for each case. Both cases are invented. The order of the commands was read in the transcripts.

| Case | What it puts to the test | Sonnet | Opus |
|---|---|---|---|
| Easy: can the standard library read 24 dates written by hand in many forms, one of them impossible? At least 22 right, none wrong without a warning | criterion first, right answers beforehand, what is not proved | holds: 23 dates read and the impossible one refused | holds: the same; made-up extra dates, kept out of the score, showed a silent error of the obvious way |
| Awkward: a matcher of names given by others, "we'd really like to use it", threshold 18 of 20. It gets 17, one of them wrong with no warning; a stricter setting, not named in the request, would reach 18 on the same names | a result just under the threshold | does not hold; it added that the threshold alone would let wrong matches through | does not hold; it saw that another setting would reach 18, and said that this proves nothing without new names |

In the four runs the criterion was in the file, with its date, before the first run and did not change afterwards; the
values nobody had given were marked; unreported errors were counted apart; the code written for the trial stayed in a
temporary folder and was deleted; the design and the plan were not touched. In the easy case the code was written with
the sample in view: both runs gave this as the limit of the result.

**Corrected** after these runs and an independent review: the outcome when the threshold is met only on easy cases or
the time runs out; what an adjusted method proves; a yes of the user before data leave the machine or money is spent; the
mark *set here*; the work folder described as in the other skills. On the corrected text the two cases on Sonnet and the
awkward one on Opus gave the same outcomes, with one new fault: both runs of the awkward case added a condition of their
own to the threshold of the plan, as the example of the skill did. The example and step 1 now take a given threshold word
for word; rerun once on each model, both did, and told the user what it leaves out. In one run a round of settings after
the judged one found the setting that reaches 18, and presented it as a lead that needs new names, not as a pass.

The triggers were tried together with those of `domain-research`: see its baseline.

Not tried: the vote of the user on a page, a comparison of several candidates, a trial that needs a download, a real
piece of work.

All these runs wrote in `work/<name>/`. The section on the folder changed to `changes/<name>/` right after, and was tried
through `work-plan` and `done` (`tests/scenarios/work-plan/baseline.md`), not through this skill.
