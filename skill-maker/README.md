---
summary: Claude Code plugin that decides by trial whether a new skill should exist, checks skills and plugins against one rulebook, audits collections, and checks or drafts their READMEs.
---

# skill-maker

A Claude Code plugin for creating and publishing skills and plugins that hold up. It decides by trial
whether a new skill should exist, distils your own operating procedures, checks a skill or plugin against
an authoring rulebook, audits a collection, and checks or drafts public READMEs. Every verdict comes with
its evidence, and nothing existing changes until you approve.

## Why

Asked to create a skill, an agent writes it at once, whether or not the model already does the job: the
authoring tools help write a skill, and none asks whether it should exist. A skill is written for
agents, so its flaws stay hidden until it misfires: a trigger in the wrong language, test material
shipped with it. People choosing it need a README, which often drifts from the code.
skill-maker puts a value gate before the writing and checks the result against fixed rules, with scripts
and an independent read-only reviewer, and hands off to Anthropic's authoring tools where they do the job. The rulebook and the README contract are opinionated: installing
the plugin means adopting them.

## Included components

| Skill | What it does |
|---|---|
| [`skill-new`](skills/skill-new/README.md) | Decides by trial whether a new skill should exist, or distils a procedure of your own, then gets it written. |
| [`skill-check`](skills/skill-check/README.md) | Checks one skill or plugin against the rulebook and fixes only the findings you approve by ID. |
| [`skill-audit`](skills/skill-audit/README.md) | Gives every skill in a collection a keep, improve, merge or retire verdict, read-only. |
| [`skill-readme`](skills/skill-readme/README.md) | Checks and drafts the README of a plugin and of each skill it ships, with its related skills. |

## Agents

- `rulebook-reviewer`: reviews skills, agents and plugins against the rulebook in a fresh context, read-only.
- `readme-reviewer`: rereads each README in a fresh context and checks its facts against the source files, read-only.

## Installation

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install skill-maker@mrbogomips
```

**Standalone skills: no, plugin only.** The skills run the plugin's scripts, read its rulebook and
dispatch its reviewer agents.

## Quick start

```text
/skill-maker:skill-check <skill or plugin folder>
```

You get a report of numbered findings, each with its rule ID and `path:line`, and nothing changes until
you answer with the IDs to apply.

## Requirements

Python 3.9 or later, available as `python3`. Strongly recommended: skill-creator and plugin-dev (see
[Recommended tools](#recommended-tools)).

## Limitations

- `skill-new` runs the task on fresh agents, except for your own procedures, which costs model usage; the other skills read files and
  never run a skill or its evals.
- The reviews rely on a model, so their findings can vary between runs.

## Authoring rulebook

The rules live in [`shared/rules/`](shared/rules/README.md), grouped by ID: the value of a skill over
native features (V), `SKILL.md` and descriptions (S), testing (T), structure and manifests (P), and
Claude Code agents, hooks and commands (C). Your project's own `AGENTS.md` or `CLAUDE.md` wins over
the official documentation, and both win over the rulebook. The guidance of the official authoring tools
and of the authoring best-practices page is advice: a rule that departs from it says so and why.

## Recommended tools

Strongly recommended. skill-maker works without them, falling back to the manual methods of its
rules, but the reports of `skill-check` and `skill-audit` list each one that is missing, on every run:

- **skill-creator**, for drafting skills, evals and description tuning:
  `/plugin install skill-creator@claude-plugins-official`
- **plugin-dev**, for writing agents, hooks, commands and plugin settings:
  `/plugin install plugin-dev@claude-plugins-official`

What each one adds, and the other official tools skill-maker defers to, are in
[`shared/official-references.md`](shared/official-references.md).

## License

MIT
