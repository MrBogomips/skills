# Route: skill-creator

For a skill with a workflow, a bundled script, or a description the model must pick on its own.
skill-creator drafts, runs the skill against test cases with and without it, and tunes the description.
It has no value gate and makes tests optional: the gate is already passed, and here the tests are not
optional.

1. Hand the brief (`references/brief.md`) to skill-creator as the intent. It replaces skill-creator's
   own interview: answer its questions from the brief, and ask the user only what the brief leaves open.
2. Tell it to keep its workspace and its test cases outside the skill folder. When it ends, move any
   test material it left inside the skill to the project's test material (T7).
3. Use its comparison of runs with and without the skill as step 7 of `SKILL.md`, with the baseline
   requests as the test cases. Where the output is a matter of taste, the comparison is the user's
   judgement of paired outputs, and only structure and format are asserted (T2, T3).
4. Run its description tuning only for a skill the model picks on its own. Afterwards put the
   description back in the third person (a "Use when" clause may stay), restore the "not for" clause,
   cut it to 200 words and 1024 characters, and run the trigger tests once more (S1, T4).
5. When it proposes a script because the test runs kept writing the same helper, that is the evidence
   rule S7 asks for: accept it. Refuse a script proposed for a reason step 5 does not list.
6. Do not use its validator or its packager as the check: `skill-check` is the check (step 8).
7. Go back to step 7 of `SKILL.md`, or to step 8 of `procedure.md` for an operating procedure. skill-creator tests the quality of an output, not whether a rule
   survives pressure: the pressure runs of a discipline skill are made there.
