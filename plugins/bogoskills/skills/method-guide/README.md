---
summary: Says which skill to start from for a piece of work, when you are asked for a decision, and what work is open in the project.
---

# method-guide

`method-guide` is a one-page guide to working with these skills: which one to start from, when the agent stops for you, and what "done" means. It also lists the open work of the project, so that a new session knows where to resume.

## Why

Skills start one at a time, each from its own description, and nothing says which comes first or how they follow each other. The guide gives the agent that order: a design before a plan, a plan before the work, your approval of both (a single approval when the design is one page), and then on to the end.

## Installation

```bash
npx skills add MrBogomips/skills --skill method-guide
```

This installs the same skill included in the `bogoskills` plugin, under the name `method-guide` instead of `bogoskills:method-guide`. In Claude Code the plugin also shows the guide when a session starts (see [Configuration](#configuration)). Installed alone, the skill runs when you ask, or when the agent picks it at the start of a piece of work.

## Usage

```text
/bogoskills:method-guide
```

You can also ask "where were we?" or "which skill do I use?", or ask how the skills connect: "which skill creates `decisions.md`?". You get the guide, unless the session already shows it, and a list of the open work, each piece with its state and its next step.

## Configuration

With the plugin in Claude Code, the guide and the list of open work are shown by default. The line `Bogoskills guide: off` in a project's `AGENTS.md` or `CLAUDE.md` stops both from being shown there. When the plugin recognizes another enabled plugin that shows a guide of its own, a single line says that this one is not shown.

## Limitations

- It is guidance: the agent can still choose differently, and your instructions and your project's come first.
- It names some skills that are not in this repository; a step whose skill is missing is done with what your agent offers.
- It lists open work only from the `status.md` files of work folders and older design folders.

## The guide

What the agent reads when a session starts is the section of the same name in [`SKILL.md`](SKILL.md).

<!-- site:guide -->

## Related skills

- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): the order the guide gives the agent.
