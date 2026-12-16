---
name: solution-shaping
description: >-
  Designs a solution together with the user, from its objectives down to its components, deciding nothing the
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

Needs a model of Opus class. On a less capable model, tell the user before going on: in trials on Sonnet the
design files ended with stale or contradicting items.

The design is yours to write and the user's to decide. What it produces is a **high-level design**: the
problem the solution answers and how the solution splits into components. It is not a requirements
specification and not an implementation plan.

It lives in a **design folder** of its own, `design-<slug>/`, where `<slug>` is a short name of the
solution in lowercase with hyphens (`design-farmers-market/`). The folder goes where the project's
instruction files place working documents; otherwise ask the user once where, and tell them the path. It
holds:

- `overview.md`: the problem and the solution as a whole (step 2). It holds the items to decide and those
  decided, not a summary.
- `component-<name>.md`: one per component worked out (step 4).
- `status.md`: the state of the work, kept apart so that the files handed over carry none of it: the
  working status of each component, the open scope questions and the **Now** line (the current component
  and the next question).

The overview and the component files are what the user hands over. With no file access, print the files a
round changed each time a component closes, at the end, and at an early close; what this text says to write
in a file goes into the next print of it. Talk in the user's language.

Before anything else, look for existing `design-*/` folders there: if the request matches one, read it and
resume from its **Now** line (a one-pass design has none: resume from `overview.md`); if several could match,
ask which. A new design gets a new folder; never write into another design's folder. A folder with `frame.md`
or a single design file and no `overview.md` is in the older layout: see **Older layout** at the end.

## Rules for every round

Without them a model asks many questions at once, mixes levels and absorbs new ideas into the open
component, and the user is lost.

1. **One level per round.** A round is either about the **overview** (objectives, who benefits, value,
   scope, constraints such as budget, deadlines and build or buy, the list of components) or about **one
   component**. Never both, and never two components.
2. **At most 5 questions, one per number.** Each numbered question holds a single question mark: "Who uses
   it, and who pays?" is two questions. Before sending a round, count the question marks; over 5, move the
   rest to a later round.
3. **A recommended answer for every decision question**; facts only the user knows are asked as facts.
   Facts the environment can answer, look up.
4. **Open each round with one line**: where we are (overview, or which component), what this round settles,
   what comes next.
5. **A new idea that changes scope, raised while a component is open, is not answered there.** Note it in
   `status.md` as an open scope question and put it to the user in the next overview round, at the latest
   when the component closes, with your recommendation. Do not design it into the component and do not
   dismiss it yourself. If it contradicts a decided overview item or a component's boundary, rule 6 applies
   instead.
6. **A fact or a decision that contradicts the overview, or the boundary of a component,** stops the
   component: go to an overview round, then reopen the components that depended on the changed item. A
   component the user accepts as it is gets an overview item marked *decided* that records the gap, and the
   component cites it.
7. **A round is one message: send it and wait.** Silence is not consent: an unanswered question stays open
   and comes back in a later round. "You decide" is consent: apply your recommendation and say so. With a
   question tool, the round's opening line goes in the message before it, each question with its
   recommendation becomes one question of the tool, and a lower limit of the tool wins over 5.

A round looks like this:

```markdown
**Overview round 2.** We are on the overview; this round settles scope; next, the first component.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
3. Should the timetable be published to parents? → Recommended: yes, read-only.
```

## Steps

0. **Small design: one pass.** When the request is one component with clear objectives and scope (a script,
   a single form, a small procedure), skip the overview rounds and the components: ask one round at most,
   then write the design in `overview.md` alone, with no `status.md`; steps 5 and 7 then apply to
   `overview.md` only. If the answers reveal several components or open objectives, go to step 1.
1. **Objectives first.** Before any component, ask about the objectives, who benefits and the value
   expected, and what is in and out of scope. Do not propose a structure, a solution or a phasing before the
   user has answered: offered first, it anchors the user and hides the objectives that would change it. When
   a design document already exists, ask the user whether it becomes the overview or a component before
   changing it.
2. **Overview.** Write `overview.md`, one page, the problem first and then the solution:
   - the problem: objectives, who benefits and the value; features, each naming the objective it serves;
     scope in and out; constraints (budget, deadlines, build or buy, rules to comply with);
   - the solution: the components (pieces of the solution, not phases of the work), one line each with its
     depth, *worked out*, *coarse is enough*, *deferred* or *out of scope*; cross-cutting decisions; open
     risks.

   Write `status.md` beside it: each component to work out with a working status (*open*, *in progress*,
   *done*), the open scope questions, and the **Now** line.
   Give every item, in the overview and in the component files, an ID and a mark, *assumed* or *decided*. An
   item is *decided* only when the user answered that item: confirming the overview as a whole leaves the
   rest *assumed*. A decided item that was a real choice carries one line of reason, and the option set
   aside when there was one.
   **Each fact lives in one place.** A component file holds only that component's boundary and internal
   decisions and cites overview items by ID, never restating them. Working statuses, open scope questions
   and the **Now** line live only in `status.md`: no status headers, no summaries of the overview elsewhere.
3. **Choose a component.** If the overview shows no real uncertainty, say so and let the user choose a
   one-pass design; then remove `status.md`. Otherwise propose the component to work on first, the one whose
   answer most tests the overview, and say why; the user decides. A component that lowers no risk is
   marked *coarse is enough* in the overview and is not worked out.
4. **Work out one component** in rounds about that component only. Decide its **boundary** (what the
   overview and the other components read from it) and every internal choice that is costly to change
   later, marked and reasoned as step 2 says. Leave the cheap internal choices open, each with the condition
   that reopens it; do not work them out.
5. **After every answered round**, before sending the next, rewrite the file the round was about and
   `status.md`, so the design folder alone is enough to resume in a new session. Replace the **Now** line;
   never add a second one. Resuming, read the design folder first and ask nothing it already answers.
6. **Close a component** when its boundary is decided, no costly question is left, and the user has
   confirmed your restatement of it. Then an overview round: update the component list and the risks in the
   overview, and the working statuses and open scope questions in `status.md`.
7. **Check the design folder** before ending: read it from the top down and from the bottom up. Every
   feature has a component, every boundary is read by something, no component restates the overview, and
   in particular:
   - working statuses, open scope questions and the **Now** line appear only in `status.md`, and none of
     them contradicts the overview or a component file;
   - no two components state the same decision differently;
   - no risk or question is still open after the decision that closed it;
   - the components in `status.md` are exactly those the overview marks *worked out*.
   Fix what fails, then check again.
8. **End** when every component to work out is *done*, and the user accepts what is still open. Move each
   open scope question the user accepts into the overview as an *assumed* item or an open risk, so that the
   files handed over show it. Offer the next step without doing it.

**Early close.** When the user asks to skip the rounds and have the design now, weigh what closing now
risks; if the risk is real, say why in two or three lines and let the user choose. Closing early, write the
design with every item the user did not answer marked *assumed*, move the open scope questions into the
overview as step 8 says, run the check of step 7, then recap the assumptions: the 5 that matter most, one line
each, and the number of the others.

## Older layout

Versions up to 4.2.0 wrote, in a folder of any name, `frame.md` and one `part-<name>.md` per part, with the
parts' statuses, the open scope questions and the **Now** line inside `frame.md`, or a single file for a small
design. Look for it too before starting a new design. Resume such a folder from its **Now** line, reading the
frame as the overview, the parts as components and a single file as a one-pass `overview.md`. Offer once to
move it to the current layout: rename `frame.md` to `overview.md`, each `part-<name>.md` to
`component-<name>.md` and a single file to `overview.md`, and move the working statuses, the open scope
questions and the **Now** line into `status.md`; the folder keeps its name. If the user declines, write "older
layout kept" on the **Now** line and do not offer again; keep the old names, name new components
`part-<name>.md`, and wherever this text says `status.md`, use the parts list, the open scope questions and
the **Now** line of `frame.md`.