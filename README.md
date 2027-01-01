# skills

A way of working with coding agents, from design to close, and other general-purpose skills that I found useful in daily work and want to share.

Each skill lives in a directory with a `SKILL.md` that follows the [Agent Skills](https://agentskills.io) format, so most of them work with any coding agent that supports skills.

## Skills and plugins

This repository holds four Claude Code plugins, which you install and switch on and off separately:

- **`bogoskills`**: its skills take a piece of work from the design through the plan and the work to the close, and keep sessions, decisions and instruction files in order. The authoring skills ([`skill-new`](plugins/bogoskills/skills/skill-new/README.md) and three more) are here too. The plugin also brings what a skill cannot carry by itself: a guide with the open work, shown when a new session starts, and read-only reviewer agents.
- **`bogostudio`**: texts, research and images, mostly through other models.
- **`kaizen`** and **`personal-voice`**: retrospectives on a session, and texts in your own voice.

In another agent, or to pick one skill at a time, use the `skills` CLI: it lists every skill of the four plugins that works on its own. Seven come only with their plugin, because they use its files: the four authoring skills and the three of `personal-voice`. The README of each plugin states what is lost by installing its skills individually.

All plugins are available from the `mrbogomips` marketplace, which lists my plugins from several repositories.

## Install

### Claude Code, as a plugin

Add the marketplace once, then install `bogoskills`: all its skills, the guide shown when a new session starts and the reviewer agents.

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

Type these commands in a session; in a terminal they are `claude plugin marketplace add …` and `claude plugin install …`.

Invoke the plugin's skills as `/bogoskills:<name>` (for example, `/bogoskills:done`). The other plugins install the same way, as `/plugin install <plugin>@mrbogomips`: see [Plugins](#plugins).

The guide says which skill to start from and lists the open work. It is shown when a session starts, is cleared or is compacted, but not when an old one is resumed. When it recognizes an enabled plugin that shows a guide of its own, it is reduced to a single line that says so, without the open work. The line `Bogoskills guide: off` in a project's `AGENTS.md` or `CLAUDE.md` turns it off there.

A skill's page may ask for a model of a certain class. From the least to the most capable they are Haiku, Sonnet, Opus and Fable; `/model` shows which one the session uses, and changes it.

Up to version 4 the plugin was called `skills`, and the authoring skills were a plugin of their own, `skill-maker`. The marketplace maps both old names to `bogoskills`, so Claude Code moves an existing install to it at the next marketplace update. The skills keep their names and only the prefix changes: `/skills:done` is now `/bogoskills:done`, and `/skill-maker:skill-check` is `/bogoskills:skill-check`.

**Five skills moved to another plugin in 5.0.0**: `ghost-writer`, `editorial-review`, `gemini-translate`, `gemini-web-research` and `image-gen` are now in [`bogostudio`](plugins/bogostudio/README.md). An update from `skills` does not bring them along. To get them back, as `/bogostudio:<name>`, install that plugin:

```text
/plugin install bogostudio@mrbogomips
```

### Any agent, with the `skills` CLI

The [`skills`](https://github.com/vercel-labs/skills) CLI (requires Node.js 22.20 or later) installs skills into Codex, Cursor, OpenCode, and many other agents, and also into Claude Code when you want only some of them:

```bash
npx skills add MrBogomips/skills                       # choose skills and agents interactively
npx skills add MrBogomips/skills --list                # list the available skills
npx skills add MrBogomips/skills --skill <name> -g     # one skill, for all your projects
```

These commands install the skills alone: no guide at session start, no reviewer agents, and none of the skills that need their plugin. To choose among the skills of one plugin only, name its folder: `npx skills add MrBogomips/skills/plugins/<plugin>`.

## Skills

| Skill | What it does |
|---|---|
| [`method-guide`](plugins/bogoskills/skills/method-guide/SKILL.md) | Says which skill to start from, when you are asked for a decision, and what work is open. The Claude Code plugin shows it when a session starts; the line `Bogoskills guide: off` in a project's `AGENTS.md` or `CLAUDE.md` turns that off. |
| [`domain-research`](plugins/bogoskills/skills/domain-research/SKILL.md) | Answers the questions a design raises about a domain, a tool or a model, starting with the authors' own sources. Each fact has a label (read, reported, our trial, deduced), a date and what it changes; each question ends as answered, to try or to ask. |
| [`solution-shaping`](plugins/bogoskills/skills/solution-shaping/SKILL.md) | Shapes a solution with you one level at a time: first a one-page overview of objectives, value, scope, constraints and components, drawn out of you, then the components one at a time, each worked out only as far as the others need. Each round stays on one level, asks at most five questions with a recommended answer, and parks new scope ideas for you to decide. Compares two or three approaches before splitting the solution, and, where subagents exist, has a fresh agent read the result before you approve it. The design lives in an overview and one file per component, with a status file so a new session can pick it up (a small design is one file). |
| [`feasibility-trial`](plugins/bogoskills/skills/feasibility-trial/SKILL.md) | Tests a doubt that could sink a design, with throwaway code: threshold written beforehand, hard cases, a comparison with what is used today. Says whether it holds, what changes and what was not proved. |
| [`work-plan`](plugins/bogoskills/skills/work-plan/SKILL.md) | Turns an approved design into a plan of about a page: increments usable one by one, the uncertain part first, each task with its proof. Stops for your approval. |
| [`work-execution`](plugins/bogoskills/skills/work-execution/SKILL.md) | Carries an approved plan to the end: a commit and a proof for each task, an independent review of each increment, a trial of the real product. Stops mainly for what cannot be undone, leaves the project or changes a decision of yours. |
| [`root-cause`](plugins/bogoskills/skills/root-cause/SKILL.md) | Finds why something fails before anything is changed: reproduces it, traces it to where it starts, tries one hypothesis at a time. Then fixes the cause where it starts and looks for it elsewhere, with a test that failed first. Measures tests that fail now and then, and makes no blind fix when a defect cannot be reproduced. |
| [`done`](plugins/bogoskills/skills/done/SKILL.md) | Verifies with evidence whether a work session meets its Definition of Done, then removes temporary files and merged branches (local and remote), brings the local integration branch up to date and marks the session title. Reads the Definition of Done from the `DoD.md` at the repository root or the project instructions, or falls back to a generic default. If anything blocks completion, the verdict is `NOT DONE`, with the next action for each failed condition. Offers to archive the folder of a finished or abandoned piece of work, after bringing what lasts into the documentation. |
| [`maieutic`](plugins/bogoskills/skills/maieutic/SKILL.md) | Interviews you about a plan, design, or decision in short rounds of up to five questions, each with a recommended answer, until every decision is settled. Looks up the facts it can find and asks you for decisions and for facts only you know. Keeps a log of what was decided and what was explicitly discarded, each with a short rationale. A hard mode plays devil's advocate and ends with a pre-mortem. |
| [`pause`](plugins/bogoskills/skills/pause/SKILL.md) | Pauses agentic work safely so you can resume it hours later in the same session. Stops anything that would run or wake up while you are away (subagents, background commands, loops), writes a short checkpoint, and, when the context is large, gives you a `/compact` command to run while the prompt cache is still warm so resuming stays cheap. Say "resume" to pick up where you left off. |
| [`handoff`](plugins/bogoskills/skills/handoff/SKILL.md) | Prepares a handoff prompt so another agent session or a colleague can pick up the work. Copies the prompt to the clipboard by default (`--file` writes `<topic>-handoff.md`). When the recipient cannot access some of the material, it adds the changes to the prompt, or builds `<topic>-handoff.zip` with a patch and the missing files. Asks you to confirm sensitive data before anything leaves the machine. |
| [`pr-status`](plugins/bogoskills/skills/pr-status/SKILL.md) | Prints the live status of the pull requests you are working on, one line each: a status emoji (merged, closed, blocked, failed check, draft, not reviewed, in progress), the repository, the number, the status in words and the URL. Reads GitHub with `gh` at that moment through a tested script. Runs only when you invoke it. |
| [`tldr`](plugins/bogoskills/skills/tldr/SKILL.md) | Summarizes a reply in a fixed format: a few labelled bullets, what needs your attention first. Runs when you invoke it or type `TLDR`, `TL;DR` or "in short"; then adds the same summary as a footer to later long replies until you say "stop TLDR". |
| [`optimize-agents-md`](plugins/bogoskills/skills/optimize-agents-md/SKILL.md) | Slims down and restructures `CLAUDE.md` / `AGENTS.md` without changing what they tell agents. Drops repository history (git already tracks it), resolves overlaps and conflicts with the project's skills, measures the root file against the size the tools recommend, and moves details needed only for specific tasks or directories into nested or on-demand files that Claude Code, Codex, and other agents can all load. Every change is a diff you approve. |

### Authoring skills

Opinionated tools for creating and maintaining quality skills and plugins against one [authoring rulebook](plugins/bogoskills/shared/rules/README.md). They come only with the `bogoskills` plugin: read-only reviewer agents and a validator back the checks, and Anthropic's skill-creator and plugin-dev are strongly recommended companions.

| Skill | What it does |
|---|---|
| [`skill-new`](plugins/bogoskills/skills/skill-new/SKILL.md) | Decides by trial whether a new skill should exist, distils your own operating procedures without a trial, and routes the writing. |
| [`skill-check`](plugins/bogoskills/skills/skill-check/SKILL.md) | Checks a skill or plugin against the rulebook and fixes only the findings you approve. |
| [`skill-audit`](plugins/bogoskills/skills/skill-audit/SKILL.md) | Gives every skill in a collection a keep, improve, merge or retire verdict. |
| [`skill-readme`](plugins/bogoskills/skills/skill-readme/SKILL.md) | Checks and drafts public READMEs against a fixed contract. |

### Renamed and retired

`gemini-editorial-review` became `editorial-review` in 4.0.0: invoke it as `/bogostudio:editorial-review`. It now reaches the second editor only through agent CLIs installed on your machine (agy, Claude Code, codex); the Gemini API backend was removed.

`spawn-session` was retired in 2.0.0. Its successor is the `session-hub` plugin ([MrBogomips/agent-orchestration](https://github.com/MrBogomips/agent-orchestration)): install it with `/plugin install session-hub@mrbogomips`, then use `/session-hub:spawn`. A hub that pins this repository in a lock file keeps the old skill until it updates the pin.

## Plugins

| Plugin | What it does | Skills installable alone? |
|---|---|---|
| [`bogostudio`](plugins/bogostudio/README.md) | Texts, research and images, mostly through other models and agent CLIs: short pieces written with a ghost writer's method (`ghost-writer`), revision by a second editor (`editorial-review`), translation (`gemini-translate`), web research with every fact checked against the pages read (`gemini-web-research`) and images (`image-gen`). | **Yes**: `npx skills add MrBogomips/skills/plugins/bogostudio`, with nothing lost. |
| [`kaizen`](plugins/kaizen/README.md) | Session retrospective: links a session's errors, rework, and ambiguities to the skills, rules, `CLAUDE.md`, memory, hooks, and settings behind them, and applies only reviewed fixes you authorize. A Stop hook offers it when a session has friction. | **Yes, with limitations**: `npx skills add MrBogomips/skills --skill kaizen` installs the `kaizen` skill; run it with `/kaizen`, as with the plugin. There is no Stop hook offer, and the review runs through a general-purpose subagent. |
| [`personal-voice`](plugins/personal-voice/README.md) | Writes documents, emails, and messages in your tone and lexicon (`voice-write`), learns from your revisions and your own texts (`voice-learn`), and maintains the profile with per-item approval (`voice-maintain`). | **No**: plugin only. The skills share the plugin's store format and its `store_dir` setting. |

Install a plugin from the `mrbogomips` marketplace:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install <plugin>@mrbogomips
```

Invoke a plugin's skills as `/<plugin>:<skill>` (for example, `/personal-voice:voice-write`). `kaizen` answers to both `/kaizen:kaizen` and `/kaizen`.

## Workflows

Skills that work well in sequence, across plugins. Every step is optional: skip the ones you do not need. A skill's README lists its alternatives and the skills it pairs with under **Related skills**, when it has any.

### Design, plan and build

[`method-guide`](plugins/bogoskills/skills/method-guide/README.md) says which of these steps to start from.

1. [`domain-research`](plugins/bogoskills/skills/domain-research/README.md): the facts on a domain, a tool or a model you do not know well.
2. [`solution-shaping`](plugins/bogoskills/skills/solution-shaping/README.md): the design, with your approval. A request that stays ambiguous goes through [`maieutic`](plugins/bogoskills/skills/maieutic/README.md) before the design goes on.
3. [`feasibility-trial`](plugins/bogoskills/skills/feasibility-trial/README.md): a doubt that could sink the design, tested before you build on it; it can also be the first task of the plan.
4. [`work-plan`](plugins/bogoskills/skills/work-plan/README.md): the increments and their proofs, with your approval. When the design is one page, one approval covers both.
5. [`work-execution`](plugins/bogoskills/skills/work-execution/README.md): the work, task by task, with a review of each increment; a check that fails with no evident cause goes to [`root-cause`](plugins/bogoskills/skills/root-cause/README.md) first.
6. [`done`](plugins/bogoskills/skills/done/README.md): the check at the end. Once you agree, it brings what lasts into the documentation and archives the folder of the work.

### Design, stress-test, hand over

1. [`solution-shaping`](plugins/bogoskills/skills/solution-shaping/README.md): the design, worked out with you level by level.
2. [`maieutic`](plugins/bogoskills/skills/maieutic/README.md) in hard mode: the design's decisions challenged, ending with a pre-mortem (it has failed: why?).
3. [`handoff`](plugins/bogoskills/skills/handoff/README.md): the design passed to whoever builds it.

### Write and publish an article

1. [`gemini-web-research`](plugins/bogostudio/skills/gemini-web-research/README.md): gather the facts, each checked against the pages read.
2. [`ghost-writer`](plugins/bogostudio/skills/ghost-writer/README.md): brief, outline and draft, with a reader test; [`voice-write`](plugins/personal-voice/skills/voice-write/README.md) keeps it in your voice.
3. [`image-gen`](plugins/bogostudio/skills/image-gen/README.md): the cover or the illustrations.
4. [`editorial-review`](plugins/bogostudio/skills/editorial-review/README.md): a second model revises the draft.
5. [`gemini-translate`](plugins/bogostudio/skills/gemini-translate/README.md): the piece in another language, then another pass of `editorial-review` on the translation.

### Create a new skill

1. [`skill-new`](plugins/bogoskills/skills/skill-new/README.md): decide by trial whether the skill should exist, or distil a procedure of your own, then get it written.
2. [`skill-check`](plugins/bogoskills/skills/skill-check/README.md): check it against the authoring rulebook.
3. [`skill-readme`](plugins/bogoskills/skills/skill-readme/README.md): draft its public README, related skills included.
4. [`done`](plugins/bogoskills/skills/done/README.md): check the work against the Definition of Done and tidy up.

### Close a work session

1. [`kaizen`](plugins/kaizen/skills/kaizen/README.md): turn the session's errors and rework into fixes to the project's files.
2. [`done`](plugins/bogoskills/skills/done/README.md): check the session against its Definition of Done, then tidy up.
3. When the work must stop before it is done: [`pause`](plugins/bogoskills/skills/pause/README.md) to resume it yourself later, or [`handoff`](plugins/bogoskills/skills/handoff/README.md) to pass it on.

### Write in your voice and keep it current

1. [`voice-write`](plugins/personal-voice/skills/voice-write/README.md): texts you send as your own, in your tone and lexicon.
2. [`voice-learn`](plugins/personal-voice/skills/voice-learn/README.md): records how you revised them, as observations.
3. [`voice-maintain`](plugins/personal-voice/skills/voice-maintain/README.md): turns observations into rules and prunes the profile.

### Keep agent instructions lean

1. [`kaizen`](plugins/kaizen/skills/kaizen/README.md): fix the instructions from what went wrong in a session.
2. [`optimize-agents-md`](plugins/bogoskills/skills/optimize-agents-md/README.md): slim down and restructure `AGENTS.md` and `CLAUDE.md` without changing what they say.

## Repository layout

- `plugins/<plugin>/`: one folder per Claude Code plugin (`bogoskills`, `bogostudio`, `kaizen`, `personal-voice`), with only what an install copies: the manifest in `.claude-plugin/plugin.json`, a README, the skills in `skills/<name>/SKILL.md`, and any agents, hooks, scripts and shared files.
- `site/`: the source of the documentation site.
- `tests/validate.sh`: checks plugin manifests, skill frontmatter and Related skills links. CI runs it on pushes and pull requests to `main`, with its self-test, the tests of the two hooks and the unit tests.
- `tests/scenarios/`: value-gate outcomes and baselines of the skills, and manual scenario checklists.
- `tests/test_*.py`: unit tests for the scripts bundled with skills, the validator and the official-drift check (`python3 -m unittest discover -s tests -p 'test_*.py'`).

## License

[MIT](LICENSE)
