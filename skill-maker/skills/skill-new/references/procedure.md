# Operating procedure: distil, do not test

For an idea step 1 recognised as an operating procedure. The question is not whether the model can do
the work, but whether the skill holds the procedure exactly as its owner wants it, so that every run
follows it and every change to it is deliberate. The owner is the user, unless they name someone else:
the doubts and the approval then go to that person.

1. **Sources.** Collect the procedure from what shows it: this session, the files it produced, past
   outputs, scripts, transcripts of earlier runs. When part of the session was compacted, reread the
   files and the transcript instead of trusting the summary. Nothing but a description: interview the
   owner, one step of the procedure at a time.
2. **The procedure sheet.** Show it in the conversation:

   | Step | Fixed | Changes each time | Check, and what happens when it fails | Owner's review |
   |---|---|---|---|---|

   Below the table give:
   - the **outputs**, one line each, with their recipient and format;
   - the **corrections** the owner made along the way, and the step each one became a rule of;
   - the **doubts**: what the sources do not say, and each choice seen only once, which may be a rule or
     a single case. Ask; never settle a doubt yourself.

   A failed check stops, reports or asks, as its owner decides: missing data is never estimated.
3. **Back to the gate?** Look at what the sheet fixes. When no line holds a choice of the owner that a
   model could not know, or all of them fit in one plain request, the idea is not an operating procedure:
   say so and go to step 2 of `SKILL.md`.
4. **Approval.** End your turn there. Write no file of the skill before the owner has approved the sheet,
   even when nobody is answering or the tests were waived: a wrong rule would be repeated on every run.
   The replay of step 8 can be waived, the approval cannot.
5. **Record the outcome** where `value.md` says, as `Outcome: go, operating procedure`, with the sources,
   the approved sheet, and who approved it and when. For a public skill, leave private data out of it.
6. **Shape**, in place of step 5 of `SKILL.md`. The skill holds the approved sheet:
   - a choice of the owner stays even where the model could do the step unaided, because consistency is
     the value here. How to do what the model masters is still left out (V7);
   - calculations, and checks a program can make, are scripts from the start: they must come out the same
     on every run (S7). Each output with a fixed format has a template in `assets/`;
   - each rule is stated in one place, so that a change is one edit;
   - the steps check the result, fix and check again before it is delivered (S15), and stop at each
     review of the owner and before anything that is published, sent or paid;
   - the owner starts it by name, unless they want otherwise; declare a minimum model when one is needed
     (V6).
7. **Write.** Fill the brief (`brief.md`): the approved sheet takes the place of the failures and of the
   baseline requests, "keep every line of the sheet" that of "leave out what the model already does", and
   the scripts of step 6 above are the ones allowed. Then take the route `direct.md`, or
   `skill-creator.md` when the skill bundles a script and skill-creator is installed; `plugin-dev.md` for
   hooks and agents. The one-screen limit of `direct.md` does not apply. Come back here, not to step 7 of
   `SKILL.md`.
8. **Test on a case:**
   - when a past case exists, a fresh agent replays it with the skill, on the least capable model the
     skill is meant for. Give it the inputs of the case and keep the delivered result out of its reach;
     stop before anything is published, sent or paid. Compare the result with the one delivered: each
     difference is an error of the skill or a rule missing from the sheet, and the owner says which;
   - without a past case, the first real use is the test: whatever the owner still has to explain or
     correct goes back into the skill.

   Record next to the outcome the case, the date, the model and the differences. Until a case other than
   the ones the sheet came from has been run, record "not yet tried on a second case" too. Tell the user
   to repeat the replay at every change of the procedure, and to record each change there, with its date
   and reason.
9. Go to step 8 of `SKILL.md`.
