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

Its files go in a work folder, described below. This skill writes:

- `overview.md`: the problem and the solution as a whole (step 3). It holds the items to decide and those
  decided, not a summary.
- `component-<name>.md`: one per component worked out (step 5).
- `status.md`: after its first four lines, the working status of each component and the open scope questions.
  They stay out of the other files, so that the files handed over carry no state of the work. Here the **Now**
  line names the current component and the next question.

`decisions.md` is not written here: it is `maieutic`'s. A choice the user makes in these rounds is an item
*decided* in the overview or in its component. A choice settled in an interview is an entry of `decisions.md`: the
item says the choice itself, not only its subject ("a loan lasts three months, decisions.md Q2"), while the reason and
the options set aside stay there.

The overview and the component files, with `decisions.md` when they cite it, are what the user hands over. With no file access, print the files a
round changed each time a component closes, at the end, and at an early close; what this text says to write
in a file goes into the next print of it. Talk in the user's language.

Before anything else, look for existing `changes/<name>/` folders, and older `work/<name>/` and
`design-<name>/` ones, where the project keeps them: if the request matches one, read it, the decisions,
research and trials included, and resume from its **Now** line (from `overview.md` when there is no
`status.md`); if several could match, ask which. A new design gets a new folder, whose path you tell the user; never write into another design's folder. A folder with
`frame.md` or a single design file and no `overview.md` is in the older layout: see **Older layout** at the end.

## The work folder

A piece of work keeps all its documents in one folder, `changes/<name>/` (a short name, lowercase with
hyphens), so that any session can pick it up. Only the files the work needs exist, and each fact lives in
one of them. What holds beyond the piece of work goes to `docs/` when it is closed (**What lasts**, below);
`drafts/` is only for loose texts that are not ready yet.

| File | Holds | Written by |
|---|---|---|
| `status.md` | the state of the work and what to read | whoever is working on it |
| `overview.md`, `component-<name>.md` | the design | `solution-shaping` |
| `decisions.md` | what was decided, discarded and left open | `maieutic` |
| `research-<topic>.md`, `trial-<doubt>.md` | facts with their source; the outcome of a trial | whoever looked or tried |
| `mockup/` | the screens to approve, one image for each state | `ui-mockup` |
| `plan.md` | the increments and their tasks | `work-plan` |
| `progress.md` | one line per finished task | `work-execution` |

`status.md` starts with these four lines, in this form, because other tools read them:

```text
# <Title>
State: in design | approved | in progress | closed | abandoned
**Now**: <the step under way>; next: <the one after it>
Read: overview.md, decisions.md, plan.md
```

`approved` means that the user approved the design; the plan has its own `Approved:` line. Abandoned work gives
the reason on the **Now** line.

- **Where it goes**: always `<place>/changes/<name>/`, where `<place>` is the one the project's instruction files
  give to working documents. If they name `drafts/`, the folder is `drafts/changes/<name>/`, never
  `drafts/<name>/`: the `changes/` level is how other sessions and tools find it. If the place they name is
  itself a `changes/` or a `work/` folder, add no level: `<place>/<name>/`. With no place given, propose
  `changes/` in the root of the project, once, and record the answer in the instruction file.
- **Exceptions**: with a specification framework (OpenSpec, Spec Kit) it is the folder of its change, holding
  only the files it admits. When the project keeps such documents out of git, it is the ignored folder it names
  for them; with none, the session's temporary folder, telling the user that it can be lost and that other
  sessions do not see it.
- **What lasts**: a decision or a fact that will still matter when this work is over gets a mark at the end of its
  line (in a table, of its last cell), `Lasts -> docs/<area>.md`, naming the file where the project keeps, or would
  keep, that subject. It is for how the product behaves, the facts of its domain and the decisions hard to
  reverse: most lines have none. `done` collects the marks when the work is closed.
- `changes/archive/<YYYY-MM>-<name>/` holds finished work, moved there with the user's yes: never resume it or
  edit it.
- **Older folders**, `work/<name>/` and `design-<name>/` (where the decisions may be in `<topic>-decisions.md`):
  go on with one where it is, write the other files of the work into it, and never move it to `changes/`. Its
  archive is the `archive/` folder beside it.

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
   then write the design in `overview.md` alone, with the first four lines of `status.md` and nothing else in
   it; steps 6, 8, 9 and 10 then apply to `overview.md` only. If the answers reveal several components or open objectives, go to step 1.
1. **Objectives first.** Before any component, ask about the objectives, who benefits and the value
   expected, and what is in and out of scope. Do not propose a structure, a solution or a phasing before the
   user has answered: offered first, it anchors the user and hides the objectives that would change it. When
   a design document already exists, ask the user whether it becomes the overview or a component before
   changing it.

   **When it stays ambiguous, propose `maieutic`.** The signs: the request can be read in ways that lead to different
   solutions; or, after a round about it, an objective, a term or the scope is still not settled, because the
   answers contradict each other or the user cannot say. This holds in every later step too, for a definition that
   does not settle. Say in one line what is ambiguous and propose an interview on that point alone; the user
   decides. On a no, go on in rounds, with that item *assumed*, and do not propose it again for that point. On a
   yes, bring the files up to date (create the work folder with `overview.md` and `status.md` when there is none
   yet), name the point on the **Now** line, and leave the questions to `maieutic`. When it ends, come back to the
   step you left without asking again: read the log it wrote, mark *decided* the items the user answered there, each
   citing its entry, and keep *assumed* what it leaves open and every entry marked *Default*, which is not an
   answer. Without that skill, ask about that point in a round of its own.
2. **Compare the ways.** With the objectives answered, put two or three ways of reaching them that really
   differ, buying or changing nothing included when they are real: for each, a line on how it works, what it
   gives, what it costs and what it gives up. Recommend one and say what would change your mind; the user
   chooses. When only one way makes sense, say so and why, in a line. The choice becomes a *decided* item, with
   the ways set aside and the reason.
3. **Overview.** Write `overview.md`, one page, the problem first and then the solution:
   - the problem: objectives, who benefits and the value; features, each naming the objective it serves;
     scope in and out; constraints (budget, deadlines, build or buy, rules to comply with);
   - the solution: the components (pieces of the solution, not phases of the work), one line each with its
     depth, *worked out*, *coarse is enough*, *deferred* or *out of scope*; cross-cutting decisions; open
     risks.

   When the solution leans on a domain, a tool or a model nobody here knows, offer `domain-research`; when it leans
   on something only a trial can tell, and a no would sink the design, `feasibility-trial`. What depends on the
   outcome stays *assumed* until then.

   Write `status.md` beside it (`State: in design`): each component to work out with a working status (*open*,
   *in progress*, *done*), and the open scope questions.
   Give every item, in the overview and in the component files, an ID and a mark, *assumed* or *decided*. An
   item is *decided* only when the user answered that item: confirming the overview as a whole leaves the
   rest *assumed*. A decided item that was a real choice, unless it cites `decisions.md`, carries one line of reason, and the option set
   aside when there was one; one that will outlive the work also carries the mark of **What lasts**, above.
   **Each fact lives in one place.** A component file holds only that component's boundary and internal
   decisions and cites overview items by ID, never restating them. Working statuses, open scope questions
   and the **Now** line live only in `status.md`: no status headers, no summaries of the overview elsewhere.
4. **Choose a component.** If the overview shows no real uncertainty, say so and let the user choose a
   one-pass design; then only the first four lines of `status.md` stay. Otherwise propose the component to work on first, the one whose
   answer most tests the overview, and say why; the user decides. A component that lowers no risk is
   marked *coarse is enough* in the overview and is not worked out.
5. **Work out one component** in rounds about that component only. Decide its **boundary** (what the
   overview and the other components read from it) and every internal choice that is costly to change
   later, marked and reasoned as step 3 says. Leave the cheap internal choices open, each with the condition
   that reopens it; do not work them out.
6. **After every answered round**, the first included, before sending the next, write or rewrite the file the round was about and
   `status.md`, so the work folder alone is enough to resume in a new session. Replace the **Now** line;
   never add a second one. Resuming, read the work folder first and ask nothing it already answers.
7. **Close a component** when its boundary is decided, no costly question is left, and the user has
   confirmed your restatement of it. Then an overview round: update the component list and the risks in the
   overview, and the working statuses and open scope questions in `status.md`.
8. **Check the design** before ending: read it from the top down and from the bottom up. Every
   feature has a component, every boundary is read by something, no component restates the overview, and
   in particular:
   - working statuses, open scope questions and the **Now** line appear only in `status.md`, and none of
     them contradicts the overview or a component file;
   - no two components state the same decision differently;
   - no risk or question is still open after the decision that closed it;
   - the components in `status.md` are exactly those the overview marks *worked out*.
   Fix what fails, then check again.
9. **Have it read by someone who knows nothing of it**, once the check passes: a fresh agent, the one whose type
   ends in `fresh-reader` (`bogoskills:fresh-reader`) or, when it is not available, a generic subagent told to
   change nothing. Give it this prompt and no explanation of the design:

   ```text
   Read <paths of overview.md, the component files and decisions.md when they cite it>. You must build from them tomorrow, with nobody to
   ask. Read nothing the documents do not name, and change nothing. Say, in this order: what is to be built
   and for whom, in three sentences; what you would have to guess, the costliest first, with the passage
   (file:line) and what you would have assumed; the passages that contradict each other. Do not judge
   whether the design is good.
   ```

   What the user already answered, write where it is missing; what nobody decided becomes a question of a
   last round, or an *assumed* item when it is cheap to change. A misunderstanding of what is to be built is
   fixed in the overview. Then run the check of step 8 again on what changed; one reading is enough. Without subagents, say that nobody else has read the design.
   A one-page design is read this way only when someone else will build it.
10. **End** when every component to work out is *done*, and the user accepts what is still open. Move each
    open scope question the user accepts into the overview as an *assumed* item or an open risk, so that the
    files handed over show it. Ask for approval of the design; on a yes, set `State: approved`. Offer the next
    step without doing it: a plan of the work (`work-plan`), or `maieutic` on a decision worth challenging.

**Early close.** When the user asks to skip the rounds and have the design now, weigh what closing now
risks; if the risk is real, say why in two or three lines and let the user choose. Closing early, write the
design with every item the user did not answer marked *assumed*, move the open scope questions into the
overview as step 10 says, run the check of step 8 and the reading of step 9 (its questions become assumptions,
not another round), then recap the assumptions: the 5 that matter most, one line each, and the number of the
others. Ask for approval as step 10 says.

## Older layout

Versions up to 4.2.0 wrote, in a folder of any name, `frame.md` and one `part-<name>.md` per part, with the
parts' statuses, the open scope questions and the **Now** line inside `frame.md`, or a single file for a small
design. Look for it too before starting a new design. Resume such a folder from its **Now** line, reading the
frame as the overview, the parts as components and a single file as a one-pass `overview.md`. Offer once to
move it to the current layout: rename `frame.md` to `overview.md`, each `part-<name>.md` to
`component-<name>.md` and a single file to `overview.md`, and move the working statuses, the open scope
questions and the **Now** line into a `status.md` with its first four lines; the folder keeps its name. If the
user declines, write "older layout kept" on the **Now** line and do not offer again; keep the old names, name
new components `part-<name>.md`, and wherever this text says `status.md`, use the parts list, the open scope
questions and the **Now** line of `frame.md`, with the `State:` line above it.
