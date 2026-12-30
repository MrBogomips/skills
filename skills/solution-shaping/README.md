---
summary: Designs a solution with you from an idea or a draft, level by level, in files on disk; you keep scope and decisions.
---

# solution-shaping

`solution-shaping` designs a solution with you, from an idea or a draft, level by level. It draws the objectives out of you, compares the ways to reach them, writes a one-page overview, then works out each component: its boundary and costly choices. You get a high-level design to hand over, not a requirements spec.

## Why

Asked to design something together, an agent settles things for you: in our trials it built new scope ideas into the design or dismissed them without asking, put decision questions with no recommendation, and mixed big-picture and detail questions in one round. A short instruction in the prompt fixed part of this. With the skill, every run left new scope ideas to the person, gave a recommendation for each decision, and kept rounds to one level in all but 2 of 18 runs.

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

This command installs the same skill included in the `bogoskills` plugin, under the name `solution-shaping` instead of `bogoskills:solution-shaping`.

## Usage

Ask in your own words, or invoke `/bogoskills:solution-shaping` with the plugin in Claude Code, followed by the idea or the path of a draft:

```text
/bogoskills:solution-shaping a membership scheme for our 35-stall farmers' market
```

It first asks about objectives and scope, or resumes a design already on disk, then compares two or three ways of getting there. Rounds come as numbered questions, in plain text or through the harness's question tool:

```markdown
**Overview round 2.** We are on the overview; this round settles scope; next, the first component.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
```

Say "you decide" to take a recommendation; a question you leave unanswered comes back later. To stop early, ask for the design now: when that is risky the skill says why and lets you choose; closing, it marks the unanswered items as assumed and recaps the main assumptions.

## Inputs and outputs

Each design gets a work folder, `work/<name>/`, holding `overview.md` (the problem, then the solution), one `component-<name>.md` per component, and `status.md` (the state of the work, the open scope questions, the next step). A small design is `overview.md` and the few lines of its status. The overview and the component files are what you hand over. The folder goes where your project keeps working documents; otherwise the skill proposes a place once and records it. Without file access, it prints the files in the conversation.

Before you approve, a fresh agent that knows nothing of the design reads it and says what it would have to guess (where your harness has subagents; a one-page design only when someone else will build it).

A design in a `design-<name>/` folder is resumed where it is; for the layouts of version 4.2.0 or earlier, the skill offers once to move to the current names.

## Requirements

- Model: Opus class. On a less capable model the skill warns you before going on: in our trials on Sonnet the design folder of a complex design ended with stale or contradicting items.

## Limitations

It is not for challenging a plan already written (use `maieutic`), open-ended idea generation, or an implementation plan, and it offers a next step without taking it. The limit of five questions a round is not always held when sub-questions are counted. The split into overview, components and status, and the resuming of designs written by earlier versions, have not been run against the trial scenarios yet; the comparison of the ways and the reading by a fresh agent were tried on one invented case.

## Related skills

- **Alternative**: [`maieutic`](../maieutic/README.md): when the plan already exists and you want its open decisions settled in rounds of questions.
- **Pairs with**: [`work-plan`](../work-plan/README.md): turns the approved design into a plan.
- **Pairs with**: [`gemini-web-research`](../../bogostudio/skills/gemini-web-research/README.md): when a component of the design needs facts from the web, each checked against the page it came from.
- **Workflow**: [Design, stress-test, hand over](../../README.md#design-stress-test-hand-over): shape the design, then stress-test it and hand it over.
- **Workflow**: [Design, plan and build](../../README.md#design-plan-and-build): shape the design that the plan starts from.
