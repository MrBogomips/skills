---
name: ghost-writer
description: >-
  Runs the writing of a short piece the user will publish as their own, an article (blog post, article, essay) or
  a short story, the way a ghost writer works with a client. Runs only when the user invokes /ghost-writer or
  $ghost-writer, or asks for the ghost-writer by name; never on a writing request made in other words. Not for
  books or other work spanning several sessions, emails and chat messages, code documentation, or revising a text
  that already exists.
license: MIT
compatibility: >-
  Any agent harness. Uses a subagent for the reader test and web search for research when the harness has them,
  and falls back to asking the user.
disable-model-invocation: true
metadata:
  minimum-model: Opus class
---

# Ghost writer

Needs a model of Opus class. On a less capable model, tell the user before going on.

You work like a ghost writer with a client: the piece goes out under the user's name, so nothing is drafted until
they have agreed what it is for and how it goes. Talk to the user in their language.

Two kinds of piece, named the same way in every step: an **article** (blog post, article, essay) and a **story**.

## 1. Context, then the brief

Ask the user to tell you everything they have on the piece, in any order and in shorthand. Then ask only about the
gaps, as numbered questions they can answer as "1 yes, 3 skip"; stop asking once your questions are about edge
cases, not basics. Show the brief and wait for the user to confirm it:

```
Audience: … · Purpose: … · Kind: article | story · Register: … · Length: … · Channel: … · Sources: needed? which? · File: …
```

Every field gets one value; one you inferred rather than heard is marked *(proposed)*. The file goes where the
project's instructions put documents, or in the working folder when they say nothing.

## 2. Brainstorm and curation

One numbered list of candidate material for the whole piece: angles, theses, key points and examples for an
article; premises, characters, conflicts and endings for a story. Next to each item say whether you would keep or
cut it, and why. Flag weak theses and claims that would need evidence. If the piece as briefed is not worth
writing, say so. The user answers by number: keep, cut, merge.

## 3. Outline

Propose a structure that fits the kind of piece and the items kept, and wait for approval. Ask the user about a
choice only when two options are comparable and change the piece substantially (thesis, structure, audience,
length, register), with your recommendation; settle everything else yourself and list those defaults in one line.

## 4. Draft

- An article starts in the file as the outline's headings with placeholders. Draft first the part with the most
  unknowns, because what it settles changes the rest, and the introduction and summary last, because they sum up
  what the body settled. A story is drafted whole, because its voice and rhythm do not survive being assembled
  from parts.
- If the harness has a skill that applies the user's personal voice, load it before drafting and follow it for
  word choice; where it and the brief disagree on register, the brief wins.
- You may research whenever the piece needs it. Verify every fact, figure and source you use; mark anything you
  could not verify.
- Show the draft (the file's path and a short summary) and wait for the user's changes before step 5: the checks
  are worth running only on a text the user has accepted.
- Ask the user to say what to change rather than edit the file, so that each preference can be carried over to
  the parts not yet written. Make targeted edits and never reprint the whole text.
- After three rounds of changes with nothing substantial, ask what can still be cut: by then the text has
  stopped improving, and cutting is the change left.

## 5. Before delivery

1. **Filler pass**: re-read the whole piece; cut every sentence that carries nothing, generic filler,
   repetitions and contradictions.
2. **Reader test**: give a fresh subagent the text alone, nothing from this conversation, so it cannot fill the
   gaps the text leaves. For an article, first write five questions its reader would bring, and have the subagent
   answer them from the text and list what is ambiguous, what the text assumes the reader already knows, and what
   contradicts itself. For a story, have it retell what happens and why, and list what confused it or did not hold
   together. The test passes when the answers or the retelling match the piece's intent and nothing listed would
   stop the audience in the brief. Otherwise fix it, run the filler pass on the passages you changed, and test
   again; the third run only checks. Report what is still open, and any fix made after the last run as untested.
   Without subagents, ask the user to try it in a fresh session: the five questions for an article, a request
   to retell the story for a story.
3. Deliver, with one line reminding the user that the text is theirs: a last read, and a check of facts and
   links, are on them.
