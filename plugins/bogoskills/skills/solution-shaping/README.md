---
summary: Designs a solution with you from an idea or a draft, level by level, in files on disk; you keep scope and decisions.
---

# solution-shaping

`solution-shaping` designs a solution with you, from an idea or a draft, level by level. It draws the objectives out of you, compares the ways to reach them, writes a one-page overview, then works out each component: its boundary and costly choices. You get a high-level design to hand over, not a requirements spec.

## Why

Asked to design something together, an agent settles things for you. In our trials it built new scope ideas into the design or dismissed them without asking, asked for decisions without recommending an option, and mixed big-picture and detail questions in one round. A short instruction in the prompt fixed part of this. With the skill, new scope ideas were left to the person and every decision had a recommendation in all six runs that tested this; rounds kept to one level in 16 runs of 18, over four versions of the skill.

## Use cases

### Shape a software platform

**Context:** You run twelve physiotherapy clinics and want one platform for booking, clinical records and billing.

**Action:** Ask "let's shape this platform together, piece by piece".

**Result:** An overview of objectives and components you confirmed, then one file per component, worked out in the order you chose.

### Design a scheme that is not software

**Context:** You plan a membership scheme for a farmers' market, and new ideas keep coming up as you talk.

**Action:** Ask to design it with you from the big picture down.

**Result:** Each new idea is parked as an open scope question for you to decide, not built in.

## Installation

```bash
npx skills add MrBogomips/skills --skill solution-shaping
```

This command installs the same skill that the `bogoskills` plugin includes, under the name `solution-shaping` instead of `bogoskills:solution-shaping`.

## Usage

Ask in your own words, or invoke `/bogoskills:solution-shaping` with the plugin in Claude Code, followed by the idea or the path of a draft:

```text
/bogoskills:solution-shaping a membership scheme for our 35-stall farmers' market
```

The skill first asks about objectives and scope, or resumes a design already on disk. It then compares two or three ways of reaching the objectives. When the request, or a definition, stays ambiguous, it says so and proposes an interview with [`maieutic`](../maieutic/README.md) on that point; then the design goes on from where it was. Rounds come as numbered questions, in plain text or through the harness's question tool:

```markdown
**Overview round 2.** We are on the overview; this round settles scope; next, the first component.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
```

Say "you decide" to take a recommendation; a question you leave unanswered comes back later. To stop early, ask for the design now. If that is risky, the skill says why and lets you choose. When it closes the design, it marks the unanswered items as assumed and recaps the main assumptions.

## Inputs and outputs

The skill reads the material you point to and the facts it can look up. Each design gets a work folder, `changes/<name>/`, holding `overview.md` (problem and solution), one `component-<name>.md` per component, and `status.md` (state and next step). A small design is `overview.md` and the few lines of its status. The design cites what an interview settled in `maieutic`'s `decisions.md`.

The folder goes where your project keeps working documents, or in a place the skill proposes once and records. Without file access, the skill prints the files.

A later session asks nothing the folder already answers. A design in an older `work/<name>/` or `design-<name>/` folder is resumed where it is.

Before you approve the design, a fresh agent (`fresh-reader`, with the plugin) reads it knowing nothing else and says what it would have to guess, if your harness has subagents (for a one-page design, only when someone else will build it).

## Requirements

- Model: Opus class. On a less capable model the skill warns you before going on: in our trials on Sonnet the design folder of a complex design ended with stale or contradictory items.

## Limitations

The skill is not for challenging a plan already written (use `maieutic`), for open-ended idea generation, or for writing an implementation plan. It offers a next step without taking it. Rounds are limited to five questions, but the limit is not always held when sub-questions are counted. Resuming designs written by earlier versions has not been run against the trial scenarios yet, and the reading by a fresh agent was tried on one invented case.

## Related skills

- **Pairs with**: [`maieutic`](../maieutic/README.md): when the request or a definition stays ambiguous, it settles that point; also to challenge a plan already written.
- **Pairs with**: [`work-plan`](../work-plan/README.md): turns the approved design into a plan.
- **Pairs with**: [`domain-research`](../domain-research/README.md): finds the facts when the solution leans on something nobody here knows.
- **Pairs with**: [`feasibility-trial`](../feasibility-trial/README.md): tries what only a trial can tell, before the design rests on it.
- **Workflow**: [Design, stress-test, hand over](../../../../README.md#design-stress-test-hand-over): shape the design, then stress-test it and hand it over.
- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): shape the design that the plan starts from.
