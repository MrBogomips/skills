---
name: root-cause
description: >-
  Finds why something fails before anything is changed, then fixes the cause where it starts and looks
  for it elsewhere, with a test that keeps it from coming back. Use before any fix, for a bug, a failing or flaky test, a
  crash, a wrong result or any behavior nobody expected, also when the request is only to fix it ("X doesn't
  work, fix it", "why does this fail?", "this test fails now and then", "it worked yesterday"). Not for a typo, or
  for a cause that evidence has already shown.
license: MIT
compatibility: Any agent harness with access to files and a shell.
metadata:
  minimum-model: Sonnet class or above
---

# Root cause

Needs a model of Sonnet class or above. On a less capable model, tell the user before going on.

**No fix before you know, from evidence, why it happens.** A fix aimed at the symptom hides the defect or moves it,
and leaves the same mistake wherever else it was made. When evidence has already shown the cause, start from step 5.

## Steps

1. **Look.** Read the whole message and the logs. Find out since when it happens and what changed: commits,
   versions, data, settings. Write the symptom in one line, with its conditions: what was expected, what happens,
   where. Work on a copy of the user's data, never on the original, and ask before a trial that sends, spends or
   touches a shared system. Note which changes were there uncommitted: later you undo only your own edits, never
   by restoring a whole file or the tree.
2. **Reproduce it**, in the smallest way that still fails. If it fails only now and then, look for the condition that
   provokes it and count how many times out of how many: follow
   [references/intermittent.md](references/intermittent.md). If it does not fail at all, try the conditions listed
   there before you give up (**When to stop**). Forcing a condition counts only when it gives the symptom that was
   reported, and something shows that the condition was there.
3. **Trace it back** from where it shows to where it starts: follow the wrong value upstream until you find the
   point that receives it right and passes it on wrong. A similar case that works helps: list every difference.
   With several components, look at what goes in and out of each before suspecting any of them.
4. **Try one hypothesis at a time.** Say it so that it can be wrong: "it is X, because of Y; if so, I will see Z".
   Change one thing to check it, then undo it whatever it showed: the fix comes later. If Z does not appear, make a
   new hypothesis from what you saw. When the user only asked why, stop here: report the cause and the fix you
   propose.
5. **Write the test that fails** because of that cause, before the fix, and check that it fails for that
   reason and no other. Where the project has no tests, use a command that shows the failure and keep its output.
6. **Fix it where it starts**: one fix, with no other improvement beside it. An extra check further down is worth
   adding only where the wrong data can arrive by another road. A fix that changes the user's data, another
   repository or a behavior somebody wanted is proposed with its reason, not made; so is the repair of data the
   defect has already spoiled.
7. **Look for the same cause elsewhere.** This is the step most often skipped, or reduced to a mention. Put the
   cause in words that do not name the place ("the size is read before the file is complete"), then search for it:
   the same call, copies of this code, the other paths that produce or read the same data. Read each candidate.
   - Same cause and a small fix: fix it now, with a test of its own that failed first. The request to fix the
     defect covers it.
   - The fix is not small, or is one of those step 6 only proposes: propose it, with the reason, and leave it.
8. **Verify**: the symptom you started from, in its own conditions; the project's tests; for a failure that comes and
   goes, the count again, with the runs the reference asks for. If the symptom is still there, undo the fix and go
   back to step 3: that is one failed fix. At the end remove what you added to look (logs, probes, copies) and
   check that, compared with where you started, only the fixes and their tests are left.

## When to stop

- **It cannot be reproduced.** Do not fix blindly, not even the likeliest cause. Say that the cause is not known,
  what you tried and which hypotheses are left. Add what would show it next time (a log line, a clearer message),
  or propose it when it changes what users see, and ask for the detail that would help most.
- **Three fixes have failed** (the trials of step 4 do not count). Stop: the mistake is probably in the way the
  thing is built, not in a detail. Tell the user what each attempt showed and discuss the design before a fourth.
- **The cause is outside** (the network, the system, somebody else's service). Say what evidence shows it, and handle
  the case with a clear message instead of a workaround that hides it; propose the message when it changes what users
  see.

## What it leaves

- The fixes and their tests, in the code. Commit only when the project, the user or the plan under way asks for it;
  otherwise say that nothing is committed.
- When the defect belongs to an open piece of work with a folder of its own, one line in its
  `changes/<name>/progress.md`: the symptom, the cause, where it was fixed, and what is still open (a place only
  proposed, a cause not found). A fact that holds beyond that work ends with `Lasts -> docs/<area>.md`. A defect
  with no such folder does not get one.
- A short report to the user:

```text
Cause: <why it happens, and where it starts; or: not known, with the hypotheses left>
Evidence: <what showed it; how often it failed before and after>
Fix: <what changed, and the test that failed first; or: none, and what will show it next time>
Elsewhere: <every place examined: fixed, proposed with the reason, or not affected>
Not proved: <what is still an assumption, and what would confirm it>
```

Never leave out the last two lines: when there is nothing, say where you looked.
