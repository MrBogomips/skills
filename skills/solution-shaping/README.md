---
summary: Designs a solution with you from an idea or a draft, level by level, in a dossier on disk; you keep scope and decisions.
---

# solution-shaping

`solution-shaping` designs a solution with you, from an idea or a draft, one level at a time. It draws a one-page frame out of you first (objectives, scope, the parts), then works out one part at a time: its boundary and the choices costly to change later, nothing more. You get a dossier a new session can resume.

## Why

Asked to design something together, an agent settles things for you: in our trials it built new scope ideas into the design or dismissed them without asking, put decision questions with no recommendation, and mixed big-picture and detail questions in one round. A short instruction in the prompt fixed part of this. With the skill, every run left new scope ideas to the person, gave a recommendation for each decision, and kept rounds to one level in all but 2 of 18 runs.

## Use cases

### Shape a software platform

**Context:** You run twelve physiotherapy clinics and want one platform for booking, clinical records and billing.

**Action:** Ask "let's shape this platform together, piece by piece".

**Result:** A frame of objectives and parts you confirmed, then one file per part, worked out in the order you chose.

### Design a scheme that is not software

**Context:** You plan a membership scheme for a farmers' market, and new ideas keep coming up as you talk.

**Action:** Ask to design it with you from the big picture down.

**Result:** Each new idea is parked as an open scope question for you to decide, not built in.

## Installation

```bash
npx skills add MrBogomips/skills --skill solution-shaping
```

This command installs the same skill included in the `skills` plugin, under the name `solution-shaping` instead of `skills:solution-shaping`.

## Usage

Ask in your own words, or invoke `/skills:solution-shaping` with the plugin in Claude Code, followed by the idea or the path of a draft:

```text
/skills:solution-shaping a membership scheme for our 35-stall farmers' market
```

It first asks about objectives and scope, or resumes an existing dossier. Rounds come as numbered questions, in plain text or through the harness's question tool:

```markdown
**Frame round 2.** We are on the frame; this round settles scope; next, the first part.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
```

Say "you decide" to take a recommendation; a question you leave unanswered comes back later. To stop early, ask for the design now: when that is risky the skill says why and lets you choose; closing, it marks the unanswered items as assumed and recaps the main assumptions.

## Inputs and outputs

The dossier is `frame.md` and one `part-<name>.md` per part, or a single file for a small design. It goes where your project's instructions place working documents; otherwise the skill asks you once and tells you the path. Without file access, it prints the frame and the part in the conversation.

## Requirements

- Model: Opus class. On a less capable model the skill warns you before going on: in our trials on Sonnet the dossier of a complex design ended with stale or contradicting items.

## Limitations

It is not for challenging a plan already written (use `maieutic`), open-ended idea generation, or an implementation plan, and it offers a next step without taking it. The limit of five questions a round is not always held when sub-questions are counted. The current text, revised after a review, has not been rerun against the trial scenarios.

## Related skills

- **Alternative**: [`maieutic`](../maieutic/README.md): when the plan already exists and you want its open decisions settled in rounds of questions.
- **Pairs with**: [`gemini-web-research`](../gemini-web-research/README.md): when a part of the design needs facts from the web, each checked against the page it came from.
- **Workflow**: [Design, stress-test, hand over](../../README.md#design-stress-test-hand-over): shape the design, then stress-test it and hand it over.
