---
summary: Says which skill to start from for a piece of work, when you are asked for a decision, and what work is open in the project.
---

# method-guide

`method-guide` is a one-page guide to working with these skills: which one to start from, when the agent stops for you, and what "done" means. It also lists the open work of the project, so that a new session knows where to resume.

## Why

Skills start one at a time, each from its own description, and nothing says which comes first or how they follow each other. The guide gives the agent that order: a design before a plan, a plan before the work, two approvals from you and then on to the end.

## Installation

```bash
npx skills add MrBogomips/skills --skill method-guide
```

This installs the same skill included in the `bogoskills` plugin, under the name `method-guide` instead of `bogoskills:method-guide`. In Claude Code the plugin also shows the guide at the start of every session. Installed alone, it runs when you ask; to have it followed every time, name it in your project's `AGENTS.md`.

## Usage

```text
/bogoskills:method-guide
```

You can also ask "where were we?" or "which skill do I use?".

## Limitations

- It is guidance: the agent can still choose differently, and your instructions and your project's come first.
- It lists open work only from the `status.md` files of work folders and older design folders.
