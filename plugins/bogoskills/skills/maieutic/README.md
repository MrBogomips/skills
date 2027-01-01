---
summary: Interviews you about a plan or decision in short rounds of questions with recommended answers, and logs what you decided and what you discarded.
---

# maieutic

`maieutic` interviews you about a plan, design, or decision before you act on it. It asks questions in short rounds, with a recommended answer for every decision, until all are settled. You get a decision log recording what you decided and what you explicitly discarded, with a short rationale for each.

## Why

When you read a plan on your own, its weak spots stay hidden: choices nobody made on purpose, conflicts with decisions your project already recorded, and irreversible steps. `maieutic` tackles those first. It looks up the facts it can find, so it asks you only for decisions and for facts you alone know. Each round has at most five questions, and cheap choices become defaults instead of questions. The decision log stays on disk, so it outlives the conversation.

## Installation

```bash
npx skills add MrBogomips/skills --skill maieutic
```

This command installs the same skill included in the `bogoskills` plugin, under the name `maieutic` instead of `bogoskills:maieutic`.

## Usage

Start a session in your own words ("grill me about `drafts/plan.md`"), or, with the plugin in Claude Code, invoke `/bogoskills:maieutic`. Point the skill at a file, a pull request, or an idea in the conversation. A typical question looks like this:

```markdown
**Q6. Queue technology** — The plan adds RabbitMQ. Options: (A) a jobs table in the existing PostgreSQL;
(B) RabbitMQ, as planned.
→ Recommended: A, because it adds no new service to run.
```

- Answer by question ID ("yes to all but 3", "4 B", "5 no, because …"), or say "stop" to end the session.
- Ask for hard mode (`--hard`, "devil's advocate", "poke holes", "no mercy") to add the strongest case against each recommendation and a closing pre-mortem, in which you assume the plan has failed and look for the reasons.

If a point stays ambiguous while a design is in progress, `solution-shaping` can propose the interview. At the end you go back to the design, which takes in the decisions.

Nothing in the plan changes until you confirm the shared understanding.

## Inputs and outputs

`maieutic` reads the plan under review along with your project's recorded decisions: `AGENTS.md`, `CLAUDE.md`, architecture decision records (ADRs), and the specs of any spec-driven framework in use. It writes a log with **Decided** and **Discarded** sections, plus an **Open** section when anything stays unsettled. The design and the plan stay untouched.

For a piece of work with a folder of its own, such as the one [`solution-shaping`](../solution-shaping/README.md) creates, there is one log for the whole work, `changes/<name>/decisions.md`, and `maieutic` adds its name to the files to read in `status.md`. Elsewhere the log is `<topic>-decisions.md`, in the folder of the material (a spec framework's change folder, for example) when the folder's owner allows extra files there. With no such folder, the file goes where your project's instructions place working documents, or else to the session's temporary folder (the scratchpad) or the system's, never to a new folder in the repository.

## Requirements

- Model: Sonnet class or above; a less capable model does not do this job well enough.

## Limitations

`maieutic` does not generate ideas from scratch, review code, or check whether work is done. Apart from its log and the line it adds to `status.md`, it changes nothing on its own. At the end of a session, it offers a next step, such as a revised plan or an ADR, and waits for you; if `solution-shaping` proposed the interview, you go back to the design.

## Related skills

- **Pairs with**: [`solution-shaping`](../solution-shaping/README.md): works the design out with you, level by level, and takes in the decisions of the interview.
- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): settle what is ambiguous before the design goes on.
- **Workflow**: [Design, stress-test, hand over](../../../../README.md#design-stress-test-hand-over): stress-test a shaped design in hard mode before anyone builds it.
