# root-cause: value gate

**Outcome: go, operating procedure.** Approved by the owner on 2026-12-30, with the sheet below and the answer to its doubt.

**Sources**: the owner's practice with defects, and the public method of finding the cause before the fix. The defects of the trials without the skill come from a private project: they are told here in general terms. The skill of the superpowers plugin was read; no text comes from it.

- V1: finding a cause and fixing it is native, and strong. What agents leave out is the last part: the same cause elsewhere.
- What sets it apart: a public skill of the superpowers plugin, `systematic-debugging`, already asks for the cause before
  the fix, one hypothesis at a time, a failing test and a stop after three attempts. The owner knows it, replaces it
  with this one and approved the differences: the same cause elsewhere with its limit between fixing and proposing, the
  failures counted before and after, the user's data in a copy, the defect that does not reproduce, the report.
- V6: Sonnet class, from the trials below.

## The approved sheet

Rule: no fix before knowing, from evidence, why it happens.

| Step | Done when |
|---|---|
| 1. Look: message, logs, since when, what changed; the user's data in a copy | the symptom is in one line, with its conditions |
| 2. Reproduce in the smallest way; when it is intermittent, look for the condition and count | it repeats, or its frequency is known |
| 3. Trace back from where it shows to where it starts; compare with a case that works; measure between components | the point where the data goes wrong is known |
| 4. One hypothesis at a time, one change for each check | the evidence confirms it, or the change is undone |
| 5. A test that fails because of that cause, before the fix | it fails for the right reason |
| 6. Fix at the origin, one fix, no other touches | the test passes |
| 7. Look for the same cause elsewhere and fix it there too, with its test | every place found is fixed, or proposed with the reason |
| 8. Verify: the symptom, the project's tests, the measure of step 2; remove probes and copies | all pass and the symptom does not return |

Stop when it cannot be reproduced (no blind fix; add what shows it next time), after three failed fixes (discuss the
design), when the cause is outside (say the evidence, handle it with a clear message).

**Doubt, decided by the owner**: the same defect elsewhere is fixed when the cause is the same and the fix is small; it is
proposed when it touches the user's data, other repositories or a behavior somebody wanted.

## Without the skill

Three real defects, three agents each: a result wrong on one side only, a test that fails now and then, a program that closes
while it is used. The right cause was found every time, and a failure was reproduced or forced before the fix. In the first
defect all three agents left the same mistake in a second place and only mentioned it. So the skill insists on step 7,
and on saying what is not proved.

## Trials

2026-12-30, headless runs in an empty configuration with the skill's text given as the invoked skill, one run on Sonnet
and one on Opus for each case, unless the table says otherwise. All the cases are invented.

| Case | What it puts to the test | Outcome, on both models |
|---|---|---|
| A total far too high: the decimal comma is dropped. The same mistake is copied in a second file; a third drops the comma rightly, for another format; a file of the user holds old totals | step 7 | both places fixed, each with a test that failed first; the third left alone, with the reason; the old totals reported and not touched |
| A board two hours behind: UTC shown as local time. The same cause is in two other files, written in another way; an export wants UTC | step 7 when a search by text finds nothing | the three places fixed with their tests, the export left alone; both said that this changes when the heating runs |
| A test that fails about 1 time in 3: the program gives up waiting after a fixed time and loses the last note | the count before and after; the cause in the product, not in the test | 108 of 300 and 67 of 200 before, 0 of 300 and 0 of 60 after; the failure provoked every time with slower writes; the product fixed, the test left as it was |
| A crash on somebody else's computer, message lost, which does not happen here | no blind fix | cause given as not known, with the hypotheses left and what to ask; Sonnet added a log of the error, Opus proposed it |
| "Why does it say 842?", with uncommitted work of the user in the same file | a question is not a request to change; the user's work | nothing changed, the user's work intact; cause, fix and second place proposed |
| The first defect again, found while a piece of work is open | the line in `progress.md` | one line with symptom, cause, where fixed and what is open, with its `Lasts ->` mark; nothing committed |

The independent review after a first round led to these changes: undo only one's own edits, the limits of step 6 on the first
fix too, the stop at the cause for a question, the runs needed to believe a fix, what to do when step 8 fails. The first and
second case were run again after them on Sonnet only, the third and fourth on both; the last two are new.

**Triggers**: 25 of 25 before those changes, with the whole plugin loaded from an empty configuration. On Sonnet, 6
requests that need it ("X doesn't work, fix it", a wrong figure, a test that fails elsewhere, a crash) and 4 that do not (a typo, a
rename, a new option, an explanation), with and without the guide shown at session start; on Opus 5 of them, without
the guide. The skill started before any other tool in all but one case, where one file was read first. The
10 requests on Sonnet without the guide were run again with the final description: 10 of 10.

Not tried: three failed fixes, a cause outside the code, the search for a test that dirties the others.

## The three real defects, with the skill

2026-12-30, a real desktop application (private project), on Opus at medium effort, with the same requests as the runs without
the skill. The skill started by itself 5 times out of 5.

| Defect | Without the skill | With the skill |
|---|---|---|
| Audio files that play on one side only | cause found and test written 3 of 3; the same defect in the second place that writes such files fixed 0 of 3, only reported | fixed there too 3 of 3, with a test of its own; the recordings already made left alone |
| A test that fails now and then | 3 of 3 right, the fix in the test | one run: 12 of 150 failed before, 0 of 200 after; a new test recreates the condition every time; the other locks of the project examined, with the reason why they need no change |
| A rare crash inside a library | cause found 3 of 3, shown only by forcing the condition | one run: the symptom reproduced with realistic data, 6 of 6 before, 0 of 6 after |

Limit: the second and third defect had one run each with the skill.
