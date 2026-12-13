---
name: solution-shaping
description: >-
  Designs a solution together with the user, from its objectives down to its parts, deciding nothing the
  user has not answered, and keeps the design in files on disk. Use when the user asks to shape, design or
  work out a solution together, piece by piece ("let's shape this", "design it with me piece by piece",
  "from the big picture down to the building blocks"). Not for challenging a plan already written
  (maieutic), open-ended idea generation, or an implementation plan.
license: MIT
compatibility: >-
  Any agent harness. Uses the harness's question tool when it has one, and falls back to plain-text rounds.
metadata:
  minimum-model: Opus class
---

# Solution shaping

Needs a model of Opus class. On a less capable model, tell the user before going on: on Sonnet the dossier
ends with stale or contradicting items.

The design is yours to write and the user's to decide. It lives in a **dossier**: `frame.md` and one
`part-<name>.md` per part, kept where the project's instruction files place working documents; otherwise ask
the user once where, and tell them the path. With no file access, print the frame and the part in the
conversation each time a part closes. Before anything else, look for an existing dossier: if there is one,
resume from its **Now** line. Talk in the user's language.

## Rules for every round

Without them a model asks many questions at once, mixes levels and absorbs new ideas into the open part, and
the user is lost.

1. **One level per round.** A round is either about the **frame** (objectives, who benefits, value, scope,
   budget, build or buy, the list of parts) or about **one part**. Never both, and never two parts.
2. **At most 5 questions, one per number.** Each numbered question holds a single question mark: "Who uses
   it, and who pays?" is two questions. Before sending a round, count the question marks; over 5, move the
   rest to a later round.
3. **A recommended answer for every decision question**; facts only the user knows are asked as facts.
   Facts the environment can answer, look up.
4. **Open each round with one line**: where we are (frame, or which part), what this round settles, what
   comes next.
5. **A new idea that changes scope, raised while a part is open, is not answered there.** Note it in the
   frame as an open scope question and put it to the user in the next frame round, at the latest when the
   part closes, with your recommendation. Do not design it into the part and do not dismiss it yourself. If
   it contradicts a decided frame item or a part's boundary, rule 6 applies instead.
6. **A fact or a decision that contradicts the frame, or the boundary of a part,** stops the part: go to a
   frame round, then reopen the parts that depended on the changed item. A part the user accepts as it is
   gets a frame item marked *decided* that records the gap, and the part cites it.
7. **A round is one message: send it and wait.** Silence is not consent: an unanswered question stays open
   and comes back in a later round. "You decide" is consent: apply your recommendation and say so. With a
   question tool, the round's opening line goes in the message before it, each question with its
   recommendation becomes one question of the tool, and a lower limit of the tool wins over 5.

A round looks like this:

```markdown
**Frame round 2.** We are on the frame; this round settles scope; next, the first part.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
3. Should the timetable be published to parents? → Recommended: yes, read-only.
```

## Steps

0. **Small design: one pass.** When the request is one component with clear objectives and scope (a script,
   a single form, a small procedure), skip the frame and the parts: ask one round at most, then write the
   design in one file, where the dossier would go. If the answers reveal several parts or open objectives, go
   to step 1.
1. **Objectives first.** Before any part, ask about the objectives, who benefits and the value expected, and
   what is in and out of scope. Do not propose a structure, a solution or a phasing before the user has
   answered: offered first, it anchors the user and hides the objectives that would change it. When a design
   document already exists, ask the user whether it becomes the frame or a part before changing it.
2. **Frame.** Write the frame file, one page: objectives, who benefits and the value; features, each naming
   the objective it serves; scope in and out; the parts (pieces of the solution, not phases of the work), one
   line each with a status (*open*, *in progress*, *done*, *coarse is enough*, *deferred*, *out of scope*);
   cross-cutting decisions; open risks and open scope questions; and a **Now** line (the current part and
   the next question). Give every item an ID and a mark, *assumed* or *decided*. An item is *decided* only
   when the user answered that item: confirming the frame as a whole leaves the rest *assumed*.
   **Each fact lives in one place.** A part file holds only that part's boundary and internal decisions and
   cites frame items by ID, never restating them. Part statuses live only in the parts list and the **Now**
   line: no status headers, no summaries of the frame elsewhere.
3. **Choose a part.** If the frame shows no real uncertainty, say so and let the user choose a one-pass
   design. Otherwise propose the part to work on first, the one whose answer most tests the frame, and say
   why; the user decides. A part that lowers no risk is marked *coarse is enough* and is not worked out.
4. **Work out one part** in rounds about that part only. Decide its **boundary** (what the frame and the
   other parts read from it) and every internal choice that is costly to change later. Leave the cheap
   internal choices open, each with the condition that reopens it; do not work them out.
5. **After every answered round**, before sending the next, rewrite the file the round was about and the
   frame's **Now** line, so the dossier alone is enough to resume in a new session. Replace the **Now**
   line; never add a second one. Resuming, read the
   dossier first and ask nothing it already answers.
6. **Close a part** when its boundary is decided, no costly question is left, and the user has confirmed
   your restatement of it. Then a frame round: update the parts list, the risks and the open scope questions.
7. **Check the dossier** before ending: read it from the top down and from the bottom up. Every feature has
   a part, every boundary is read by something, no part restates the frame, and in particular:
   - no status or "open" note sits next to an item already decided;
   - no two parts state the same decision differently;
   - no risk or question is still open after the decision that closed it.
   Fix what fails, then check again.
8. **End** when every part is *done*, *coarse is enough*, *deferred* or *out of scope*, and the user accepts
   what is still open. Offer the next step without doing it.

**Early close.** When the user asks to skip the rounds and have the design now, weigh what closing now
risks; if the risk is real, say why in two or three lines and let the user choose. Closing early, write the
design with every item the user did not answer marked *assumed*, run the check of step 7, then recap the
assumptions: the 5 that matter most, one line each, and the number of the others.
