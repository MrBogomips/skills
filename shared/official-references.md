# Official references

Contents: the reference pages and the authoring guidance page · Facts the scripts rely on · Official
tools · Where this plugin is stricter.

The rules this plugin checks come from the pages below. Read the page, not this summary, before
writing or changing a manifest or a frontmatter: the pages change, this file is a pointer with the
facts the scripts rely on. Last checked: 2026-11-26.

| Topic | Page |
|---|---|
| Plugin manifest, component folders, `${CLAUDE_PLUGIN_ROOT}` | https://code.claude.com/docs/en/plugins-reference |
| Marketplace manifest, plugin entries, sources | https://code.claude.com/docs/en/plugin-marketplaces |
| `SKILL.md` frontmatter and substitutions in Claude Code | https://code.claude.com/docs/en/skills |
| Agent files and plugin agents | https://code.claude.com/docs/en/sub-agents |
| Plugin evals (`claude plugin eval`) | https://code.claude.com/docs/en/plugin-evals |
| Unused skills (`/skill-doctor`) | https://code.claude.com/docs/en/skills#find-unused-skills |
| Audit of instruction files and skills (`/doctor prompt-audit`) | https://code.claude.com/docs/en/memory#audit-your-instruction-files |
| Portable skill format (any harness) | https://agentskills.io/specification |

The page below is authoring guidance, not a reference: like the official tools, it is advice against
the rulebook, and a rule that departs from it says so and why.

| Topic | Page |
|---|---|
| Skill authoring best practices: conciseness, degrees of freedom, evaluations | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices |

## Facts the scripts rely on

**Plugin manifest** (`.claude-plugin/plugin.json`)

- Only `name` is required: lowercase words joined by hyphens.
- Components are found at the plugin root: `skills/`, `agents/`, `commands/`, `hooks/hooks.json`.
- A `skills` field adds folders to the default `skills/` scan. `agents` and `commands` fields replace
  their default folder. A `hooks` field merges with `hooks/hooks.json`.
- Agents are scanned recursively; an agent in a subfolder is invoked as `plugin:folder:agent`.

**Marketplace manifest** (`.claude-plugin/marketplace.json`)

- Top level: `name`, `owner`, `plugins`. Each entry needs `name` and `source`.
- The entry `name` should equal the `name` in the plugin's `plugin.json`.
- A plugin in a subfolder of another repository uses the `git-subdir` source with `url` and `path`.

**Skill frontmatter** (`SKILL.md`)

- Portable keys: `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`.
- `name`: 1 to 64 characters, lowercase letters, digits and single hyphens, equal to the folder name.
- `description`: 1 to 1024 characters. It is the only text an agent sees before the skill loads.
- Claude Code adds these keys: `when_to_use`, `argument-hint`, `arguments`,
  `disable-model-invocation`, `user-invocable`, `disallowed-tools`, `model`, `effort`, `context`,
  `agent`, `background`, `hooks`, `paths`, `shell`. Other harnesses may ignore or reject them.
- Keep `SKILL.md` under 500 lines and move detail to files it points to, one level deep.

**Agent frontmatter** (`agents/*.md`)

- `name` and `description` are required.
- A plugin agent ignores `hooks`, `mcpServers`, `permissionMode` and `initialPrompt`.

## Official tools

Skills and plugins published by Anthropic, or built into Claude Code, are the official tier. Their
guidance wins over any third-party source. Against the rulebook it is advice: the reference pages above (not the
authoring guidance page) outrank the rules, the tools' own prose and templates do not, and a rule that departs from a tool
says so and why (see the precedence in [`rules/README.md`](rules/README.md)). Where one of them already
does a job, the authoring skills hand off to it, with a brief that carries the rules it would otherwise miss,
and cover only what it leaves out. The skills built into Claude Code are covered through the documentation pages above.

### Recommended tools

The authoring skills work without these tools, but strongly recommend them. The reports of skill-check and
skill-audit list skill-creator and plugin-dev, the two they hand off to, on every run where they are
missing, with what is lost and how to install them. The other rows are for reference.

| Tool | Handed off to it | Lost without it | Install |
|---|---|---|---|
| skill-creator | drafting a skill, evals against a baseline, description tuning, benchmarks | automated evals and trigger tuning: the manual methods of rules T1–T4 take their place | `/plugin install skill-creator@claude-plugins-official` |
| plugin-dev | writing agents, hooks, commands, plugin settings; plugin validation | guided authoring of Claude Code components: rules C1–C8 and the official pages take its place | `/plugin install plugin-dev@claude-plugins-official` |
| claude-md-management | audits of instruction files | nothing: instruction files are out of scope for the authoring skills | `/plugin install claude-md-management@claude-plugins-official` |
| claude-code-setup | recommendations of hooks, agents and skills for a codebase | nothing | `/plugin install claude-code-setup@claude-plugins-official` |
| hookify | turning repeated mistakes into hook rules | the C6 promotion of a skipped rule to a hook is done by hand | `/plugin install hookify@claude-plugins-official` |

### Built-in commands

Claude Code commands that the authoring skills point to instead of rebuilding them:

| Command | From | Used by | What it gives |
|---|---|---|---|
| `claude plugin eval <plugin> --ablation with-without` | v2.1.269 | skill-check (T2) | a plugin's eval cases run with and without it, and the score difference |
| `/skill-doctor` | v2.1.252 | skill-audit (V5) | each skill's context cost and how often it is used; skills never invoked |
| `/doctor prompt-audit [path]` | v2.1.283 | skill-check (V5) | findings with proposed edits on instruction files, rules, skills, commands and agents: instructions for older models, missing files, contradictions |

An agent cannot start a slash command, so the skills ask the user to run `/skill-doctor` or
`/doctor prompt-audit` and share the output. `claude plugin eval` is a shell command, but it runs the
plugin as the user and bills each run: the skills suggest it and never start it unasked. Without these
commands, the rules' manual methods apply.

Which rules rest on which source, and the version each was last checked against, is recorded in
`official-baseline.json`. A monthly check in the source repository opens an issue when one changes.

## Where this plugin is stricter

These are this plugin's own rules, not the official ones:

- `version` is required in `plugin.json` and must be a semantic version.
- `description` is required in `plugin.json`.
- Every plugin and every distributed skill has a `README.md` that follows the contract in
  `skills/skill-readme/references/contract.md`.
