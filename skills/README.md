---
summary: "General-purpose skills for coding agents: handing off, pausing and closing sessions, designs and decisions, writing, translation, web research, images, and creating and checking skills."
---

# bogoskills

Skills for daily work with coding agents. They pause, close and hand off sessions, shape a design and stress-test a plan, slim down instruction files, ghost-write, and delegate web research, translation, editorial review and images to other tools. Four more create, check and audit skills and their READMEs.

## Why

Working with agents brings the same chores to every project: passing a task on without losing context, verifying with evidence that it is finished, and keeping `AGENTS.md` short and shared across tools. Each skill handles one of them. Most work in any agent that supports the [Agent Skills](https://agentskills.io) format.

The authoring skills answer a question the authoring tools leave out: whether a skill should exist at all. They put a value gate before the writing, and check the result against fixed rules with scripts and an independent read-only reviewer. The rulebook and the README contract are opinionated: using them means adopting them.

## Included components

| Skill | What it does |
|---|---|
| [`handoff`](handoff/README.md) | Writes a prompt that lets another session or a colleague continue a task, with a patch or zip for files they cannot access. |
| [`done`](done/README.md) | Verifies with evidence whether the session's work meets its Definition of Done, then cleans up temporary files and merged branches. |
| [`pause`](pause/README.md) | Stops background work and writes a checkpoint so you can leave and resume later in the same session. |
| [`tldr`](tldr/README.md) | Summarizes a reply in a fixed format and optionally keeps the same footer on later long replies. |
| [`pr-status`](pr-status/README.md) | Prints the live status of several pull requests, one line each with a status emoji, read from GitHub when you invoke it. |
| [`maieutic`](maieutic/README.md) | Interviews you about a plan or decision in short rounds of questions with recommended answers, and logs what was decided and discarded. |
| [`solution-shaping`](solution-shaping/README.md) | Shapes a solution with you level by level: a one-page overview of objectives and scope first, then one component at a time, only as deep as the other components need. |
| [`ghost-writer`](ghost-writer/README.md) | Sets up a blog post, article or short story with you (brief, honest keep-or-cut advice, approved outline) before drafting it, then tests it on a fresh reader. |
| [`optimize-agents-md`](optimize-agents-md/README.md) | Slims down and restructures `AGENTS.md` and `CLAUDE.md` without changing what they tell agents. |
| [`gemini-web-research`](gemini-web-research/README.md) | Delegates web research to parallel Gemini workers and checks every claim against the pages they read. |
| [`image-gen`](image-gen/README.md) | Generates or edits images through the `codex` CLI (Codex login quota) or, on request, the Google Gemini API with your own key. |
| [`gemini-translate`](gemini-translate/README.md) | Translates text and files into any language and register with Google Gemini, keeping code and placeholders intact. |
| [`editorial-review`](editorial-review/README.md) | Has a text revised by a second editor, another model started as an editor through agy, Claude Code or codex, following your project's writing rules. |
| [`skill-new`](skill-new/README.md) | Decides by trial whether a new skill should exist, or distils a procedure of your own, then gets it written. |
| [`skill-check`](skill-check/README.md) | Checks one skill or plugin against the rulebook and fixes only the findings you approve by ID. |
| [`skill-audit`](skill-audit/README.md) | Gives every skill in a collection a keep, improve, merge or retire verdict, read-only. |
| [`skill-readme`](skill-readme/README.md) | Checks and drafts the README of a plugin and of each skill it ships, with its related skills. |

## Agents

- `rulebook-reviewer`: reviews skills, agents and plugins against the rulebook in a fresh context, read-only.
- `readme-reviewer`: rereads each README in a fresh context and checks its facts against the source files, read-only.

## Installation

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

The plugin installs all the skills, which you invoke as `/bogoskills:<name>`.

**Standalone skills: yes, except four.** Each skill also installs on its own in any agent supported by the [`skills`](https://github.com/vercel-labs/skills) CLI (requires Node.js 22.20 or later), without losing anything, under its own name and without the `bogoskills:` prefix. `skill-new`, `skill-check`, `skill-audit` and `skill-readme` come only with the plugin: they use its scripts, rulebook and agents, so the CLI does not list them.

```bash
npx skills add MrBogomips/skills --skill <name>
```

Up to version 4 this plugin was called `skills`, and the four authoring skills were the `skill-maker` plugin. The marketplace moves existing installs to the new name. `/skills:done` is now `/bogoskills:done`, and `/skill-maker:skill-check` is `/bogoskills:skill-check`.

## Quick start

```text
/bogoskills:done --check
```

This returns a verdict on the session's work (`NOT DONE`, `DONE` or `DONE, closable`) and the cleanup that would follow, without making any changes.

## Authoring rulebook

The rules live in [`shared/rules/`](../shared/rules/README.md), grouped by ID: the value of a skill over
native features (V), `SKILL.md` and descriptions (S), testing (T), structure and manifests (P), and
Claude Code agents, hooks and commands (C). Your project's own `AGENTS.md` or `CLAUDE.md` wins over
the official documentation, and both win over the rulebook. The guidance of the official authoring tools
and of the authoring best-practices page is advice: a rule that departs from it says so and why.

## Recommended tools

Strongly recommended for the authoring skills. They work without these tools, falling back to the manual
methods of the rules, but the reports of `skill-check` and `skill-audit` list each one that is missing,
on every run:

- **skill-creator**, for drafting skills, evals and description tuning:
  `/plugin install skill-creator@claude-plugins-official`
- **plugin-dev**, for writing agents, hooks, commands and plugin settings:
  `/plugin install plugin-dev@claude-plugins-official`

What each one adds, and the other official tools the authoring skills defer to, are in
[`shared/official-references.md`](../shared/official-references.md).

## License

[MIT](../LICENSE)
