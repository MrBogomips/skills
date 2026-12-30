# What outlives a piece of work

Read this when a work folder is ready to be archived. It prepares a few changes to the project's documentation, which
the final question shows and the user's yes applies ([on-done.md](on-done.md), section 5). Until then nothing is
written.

`docs/` below is the place the project's instruction files give to its lasting documentation; when they name none, the
place where it already is, else `docs/`.

1. **Collect.** Search the folder for the mark `Lasts ->`, then reread the folder for what nobody marked: the
   decisions, the design, the research, the outcomes of the trials, the choices in `progress.md`. Keep only what this
   piece of work built, changed or learned, and only when it answers one of these:
   - **features**: what can the product do now?
   - **behaviour**: how does it behave, limits and errors included?
   - **domain**: which facts and terms must one know to understand it?

   Add the decisions that are hard to reverse, with their reason in a line (as an ADR when the project keeps them).
   A mark is a candidate, not an order: drop one that is no longer true or outside the scope.
2. **Check it against what was built.** Describe the behaviour of the code on the integration branch: read it with
   its tests, and run only what the safety rules allow. Where it differs from the design, the code is right; what was
   designed and not built is left out. For abandoned work keep only the domain facts and the decisions that still
   hold. When the documents were the whole deliverable, check against the approved ones.
3. **Compare with what `docs/` already says**, and with the README. Look for each subject, not only for the file the
   mark names:
   - already there and true: nothing to do;
   - there and no longer true: correct that entry, and remove what is false wherever `docs/` or the README repeats it;
   - not there: add it to the file that covers the subject, else to the one the mark names;
   - two texts, in `docs/` or in the folder, contradict each other and the code does not decide: quote both in the
     final question, recommend one and ask which holds. Without an answer that entry stays as it is.
4. **Write a synthesis, not a copy**: how things are today, in the present tense, in a few lines for each subject,
   for a reader who never saw the work. Leave out the story, the options set aside, the plan, the progress, the
   evidence of the trials and what one reads at a glance in the code: they stay in the archive. A domain fact that can
   age keeps its source and date; one that is only `reported` or `deduced` says so, or stays in the archive. End the
   entry with the name of the work, in a few words, in place of an older one: `(from seed-labels, 2026-03)`.
5. **Choose the file.** The order the project already has wins. Otherwise keep few files while `docs/` is small. When
   one covers several subjects or takes more than a few screens, propose to split it by area or feature
   (`docs/<area>.md`, then `docs/<area>/`), moving the other subjects as they are and correcting the links; never by
   piece of work, date or kind of document. The split can be refused alone: the entries then go in the existing file.
6. **Open points** are what this work leaves unsolved: a known defect nobody fixed, a minor finding of a review left
   open, a question without an answer, a part put off. Look for them in `progress.md` too. They do not describe the
   product, so they fail step 1, but in the archive nobody would find them again: list each one in the final question
   with the place you propose for it, an issue or a line of the roadmap. Only the user drops one. One that is
   already recorded there, or solved since, needs nothing.

**Nothing lasts?** Say so in one line; the final question then asks only for the move and the open points. Never create a document to have
one.

**What the final question shows**, just above it: for each file, what is added, corrected or removed. Corrected and
removed text is always quoted; a long addition may be summed up in a line for each subject. The user can take any
change out: do the rest.

**Where it went.** After the yes, add this section to the folder's `status.md`, with one line for everything marked or
collected, dropped items included, and check that none is missing before the folder moves:

```markdown
## Where it went
- D3, F1 -> docs/labels.md, "Reading worn labels"
- D5 -> not kept: the import was not built
- open: labels wider than 60 mm are cut -> issue #12
```
