---
summary: "A way of working with coding agents, from the design to the close, and skills for sessions, decisions, instruction files, and creating and checking skills."
---

# bogoskills

A way of working with coding agents: research and test what a design rests on, shape it with you, plan it, carry it out, find the cause of defects, and close with evidence. Other skills pause and hand off sessions, show pull requests, stress-test a decision and slim down instruction files. Four authoring skills create and check skills.

## Why

Agents bring the same chores to every project: passing a task on without losing context, verifying with evidence that it is finished, keeping `AGENTS.md` short and shared across tools, and taking a piece of work from its design to delivery without losing its decisions. Most of the skills in this plugin handle one of these chores, and most work in any agent that supports the [Agent Skills](https://agentskills.io) format.

The authoring skills answer a question the authoring tools leave out: whether a skill should exist at all. They put a value gate before the writing, and check the result against fixed rules with scripts and an independent read-only reviewer. Using them means adopting an opinionated rulebook and README contract.

## How

A piece of work that is not small keeps everything in one folder, `changes/<name>/`: its state, the design, the decisions, the plan, the record of what is done. Whoever opens it later, you or another session, goes on from there without the old conversation. You approve the design and the plan (together when the design is one page), and the agent then carries the work through to the end. When the work is over, what will still matter moves into the documentation and the folder into an archive.

Small, clear work gets none of this: it is simply done.

## Included components

| Skill | What it does |
|---|---|
| [`method-guide`](skills/method-guide/README.md) | Says which skill to start from, when you are asked for a decision, and what work is open. |
| [`domain-research`](skills/domain-research/README.md) | Answers the questions a design raises about a domain, a tool or a model, each fact with its source and what it changes. |
| [`solution-shaping`](skills/solution-shaping/README.md) | Shapes a solution with you level by level: a one-page overview of objectives and scope first, then one component at a time, only as deep as the other components need. |
| [`feasibility-trial`](skills/feasibility-trial/README.md) | Tests a doubt that could sink a design, with throwaway code and a threshold written beforehand. |
| [`work-plan`](skills/work-plan/README.md) | Turns an approved design into a short plan: increments usable one by one, the uncertain part first. |
| [`work-execution`](skills/work-execution/README.md) | Carries an approved plan to the end, one proven task at a time, with an independent review of each increment. |
| [`root-cause`](skills/root-cause/README.md) | Finds why something fails before anything is changed, then fixes the cause where it starts and looks for it elsewhere. |
| [`done`](skills/done/README.md) | Verifies with evidence whether the session's work meets its Definition of Done, then cleans up temporary files and merged branches and archives finished work. |
| [`maieutic`](skills/maieutic/README.md) | Interviews you about a plan or decision in short rounds of questions with recommended answers, and logs what was decided and discarded. |
| [`pause`](skills/pause/README.md) | Stops background work and writes a checkpoint so you can leave and resume later in the same session. |
| [`handoff`](skills/handoff/README.md) | Writes a prompt that lets another session or a colleague continue a task, with a patch or zip for files they cannot access. |
| [`pr-status`](skills/pr-status/README.md) | Prints the live status of several pull requests, one line each with a status emoji, read from GitHub when you invoke it. |
| [`tldr`](skills/tldr/README.md) | Summarizes a reply in a fixed format, then adds the same footer to later long replies until you stop it. |
| [`optimize-agents-md`](skills/optimize-agents-md/README.md) | Slims down and restructures `AGENTS.md` and `CLAUDE.md` without changing what they tell agents. |
| [`skill-new`](skills/skill-new/README.md) | Decides by trial whether a new skill should exist, or distills a procedure of your own, then gets it written. |
| [`skill-check`](skills/skill-check/README.md) | Checks one skill or plugin against the rulebook and fixes only the findings you approve by ID. |
| [`skill-audit`](skills/skill-audit/README.md) | Gives every skill in a collection a keep, improve, merge or retire verdict, read-only. |
| [`skill-readme`](skills/skill-readme/README.md) | Checks and drafts the README of a plugin and of each skill it ships, with its related skills. |

## Agents

- `rulebook-reviewer`: reviews skills, agents and plugins against the rulebook in a fresh context, read-only. Started by [`skill-check`](skills/skill-check/README.md) and [`skill-audit`](skills/skill-audit/README.md).
- `work-reviewer`: reviews an increment of work against its plan and design, read-only. Started by [`work-execution`](skills/work-execution/README.md).
- `fresh-reader`: reads a design knowing nothing of it and says what it would have to guess, read-only. Started by [`solution-shaping`](skills/solution-shaping/README.md).
- `readme-reviewer`: rereads each README in a fresh context and checks its facts against the source files, read-only. Started by [`skill-readme`](skills/skill-readme/README.md).

## Hooks

- `SessionStart`: shows the method guide and the open work when a session starts, is cleared or is compacted. `Bogoskills guide: off` in a project's `AGENTS.md` or `CLAUDE.md` turns it off; a recognized plugin's own guide replaces it.

## Installation

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

The plugin installs all the skills, which you invoke as `/bogoskills:<name>`.

All but four of the skills also install on their own in any agent supported by the [`skills`](https://github.com/vercel-labs/skills) CLI (requires Node.js 22.20 or later), each under its own name and without the `bogoskills:` prefix:

```bash
npx skills add MrBogomips/skills --skill <name>
```

`skill-new`, `skill-check`, `skill-audit` and `skill-readme` come only with the plugin: they use its scripts, rulebook and agents, so the CLI does not list them. Without the plugin, no guide is shown when a session starts, and `solution-shaping` and `work-execution` review through a generic subagent.

Up to version 4 this plugin was called `skills`, and the four authoring skills were the `skill-maker` plugin. The marketplace moves existing installs. `/skills:done` is now `/bogoskills:done`, and `/skill-maker:skill-check` is `/bogoskills:skill-check`.

`ghost-writer`, `editorial-review`, `gemini-translate`, `gemini-web-research` and `image-gen` moved to the [`bogostudio`](../bogostudio/README.md) plugin in 5.0.0: after an update from `skills` they are missing until you install it with `/plugin install bogostudio@mrbogomips`.

## Quick start

```text
/bogoskills:done --check
```

This returns a verdict on the session's work (`NOT DONE`, `DONE` or `DONE, closable`) and the cleanup that would follow, without making any changes. To start a piece of work instead, say what you want to build, or ask [`method-guide`](skills/method-guide/README.md) which skill to start from.

## Authoring rulebook

The rules live in [`shared/rules/`](shared/rules/README.md), grouped by ID: the value of a skill over
native features (V), `SKILL.md` and descriptions (S), testing (T), structure and manifests (P), and
Claude Code agents, hooks and commands (C). Your project's own `AGENTS.md` or `CLAUDE.md` wins over
the official documentation, and both win over the rulebook. The guidance of the official authoring tools
and of the authoring best-practices page is advice: a rule that departs from it says so and why.

## Recommended tools

The two tools below are strongly recommended for the authoring skills. The skills work without them,
falling back to the manual methods of the rules, but the reports of `skill-check` and `skill-audit`
list each missing tool on every run.

- **skill-creator**, for skill drafting, evals and description tuning:
  `/plugin install skill-creator@claude-plugins-official`
- **plugin-dev**, for writing agents, hooks, commands and plugin settings:
  `/plugin install plugin-dev@claude-plugins-official`

What each one adds, and the other official tools the authoring skills defer to, are in
[`shared/official-references.md`](shared/official-references.md).

## License

[MIT](../../LICENSE)
