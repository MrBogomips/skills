# README contract

Contents: Every README · Why · Plugin profile · Skill profile · Size · How · Configuration · Use cases ·
Related skills · Words and facts · Extraction.

One `README.md` at the root of every plugin and one next to every distributed `SKILL.md`. When the
plugin root is a repository that also hosts other plugins, its root README is the repository's page
and the plugin README is `skills/README.md`. The README
is written in English for the people who evaluate or use the component. It also feeds a catalog, so
its blocks are found by heading level and exact title.

The README is short. It says what the component does and why it exists, how to start, and how to
manage it. It is not a transcript of `SKILL.md`: the steps, rules and internals stay there, and the
reader who wants them opens it or the agent file. The one design choice that sets the component apart
has its place in `How`; settings in `Configuration`. See [Size](#size), [How](#how) and
[Configuration](#configuration).

`${CLAUDE_PLUGIN_ROOT}/scripts/readme_lint.py` checks everything in this file that a script can check.

## Every README

```markdown
---
summary: One sentence that says what the component does and for whom.
---

# component-name

Introductory paragraph.

## Why
...
```

- **Frontmatter**: `summary:`, one plain-text sentence, at most 200 characters. Other keys are allowed.
- **H1**: one, the first heading, the name of the plugin or skill as it is installed or invoked.
- **Introduction**: the first paragraph after the H1, at most 60 words. It says what the component
  does and what the reader gets. Only this paragraph is the short description.
- **`summary:` and introduction say the same thing.** The summary is the one-line form.
- **H2 sections**: unique titles, spelled exactly as below, in the order below.
- **Conditional sections** (in brackets below) are left out when they have nothing to say. Never keep
  one with "None" or "N/A".
- **Custom sections**: any other H2 is allowed after the last contract section (in a plugin README,
  before `License`). They hold what a reader uses and the contract has no place for: options, a
  format, an example, measurements, a block a tool generates. A section that retells the steps or
  internals of the component, or its history, does not belong in a README.
- A heading inside a fenced code block is an example, not a section.

## Plugin profile

| # | H2 | When | What it holds |
|---|---|---|---|
| 1 | `Why` | always | The problem and the value: what the reader gains, and what sets this plugin apart. |
| 2 | `Use cases` | the uses are not obvious from the introduction | Scenarios, one H3 each, at most three. |
| 3 | `How` | the design behind the plugin deserves a mention | The choice that sets it apart, why, and what it means for the reader. See [How](#how). |
| 4 | `Included components` | always | Every distributed skill, by name, with one short line and a relative link to its README. Nothing else about the skill. |
| 5 | `Agents` | the plugin ships agents | Each agent in one line: what it is for. |
| 6 | `Commands` | the plugin ships commands | Each command in one line: how to call it and what for. |
| 7 | `Hooks` | the plugin ships hooks | Each hook in one line: when it fires, what for, how to switch it off. |
| 8 | `Installation` | always | The install commands, and whether the skills also install alone and what is lost that way. |
| 9 | `Quick start` | always | The first command to run and, in one sentence, what the reader should see. |
| 10 | `Requirements` | there are any for the whole plugin | Tools, versions, accounts, keys. |
| 11 | `Configuration` | the plugin has settings | Where they live, the order they resolve in, each with its default. See [Configuration](#configuration). |
| 12 | `Limitations` | there are any for the whole plugin | What it does not do, known gaps. |
| – | custom sections | – | Kept as they are. |
| last | `License` | always | The license in the manifest. |

**The plugin README does not document the skills.** Each skill has its own README: the plugin README
names it in one line and links there. Usage, arguments, options, outputs, requirements and limits of
a single skill are never repeated at plugin level.

## Skill profile

| # | H2 | When | What it holds |
|---|---|---|---|
| 1 | `Why` | always | The problem and the value of this skill. |
| 2 | `Use cases` | the uses are not obvious from the introduction | Scenarios, one H3 each, at most three. |
| 3 | `How` | the design behind the skill deserves a mention | The choice that sets it apart, why, and what it means for the reader. See [How](#how). |
| 4 | `Installation` | the skill installs alone, and this was verified | The command, and what differs from the plugin install. |
| 5 | `Usage` | always | How to invoke it, the arguments, one example the reader can run. When the options do not fit, every one goes in a custom `Options` section that `Usage` links to. |
| 6 | `Inputs and outputs` | the reader must know a file, a path or a format to use it | What it needs and what it leaves, with paths and formats. |
| 7 | `Requirements` | there are any | Tools, versions, accounts, keys. |
| 8 | `Configuration` | the skill has settings | Where they live, the order they resolve in, each with its default. See [Configuration](#configuration). |
| 9 | `Limitations` | there are any | What it does not do, known gaps. |
| – | custom sections | – | Kept as they are. |
| last | `Related skills` | other skills of the same repository are alternatives to it, pair with it, or share a workflow with it | One line per related skill or workflow, closest first. See [Related skills](#related-skills). |

## Size

A README condenses the sources; it never repeats them. The script warns when the text of a contract
section, fenced code excluded, goes over its budget. Custom sections and `Configuration` have no
budget: a list of settings is as long as the settings.

| Block | Budget |
|---|---|
| Introduction | 60 words |
| `Why` | 120 words |
| `Use cases` | 240 words, three scenarios |
| `Included components` | 30 words for each skill |
| `Agents`, `Commands`, `Hooks` | 40 words for each component; aim for one line |
| `How` | 150 words |
| Any other contract section | 150 words |

What stays out, because the source file says it better: the steps a skill follows, its rules and
checks, the tools and permissions of an agent, the model and effort it runs with, the logic of a hook
or a script. An agent is one line of intent, such as "`reviewer`: rereads each draft in a fresh
context, read-only". Two exceptions: the design choice that `How` explains, and the settings and
defaults in `Configuration`, even when a default is a model or a threshold.

## How

Leave the section out when nothing in the design deserves a mention, which is the common case. Write
it when the component reaches its goal in a way a reader would not assume, and knowing it changes how
they choose or use it. For example, a skill that has a text revised by a second model started through
a local harness, isolated and with an editor's prompt in place of the harness's coding prompt: the
reader learns why the revision escapes the writer's habits, and that the text goes to that harness's
provider.

- It holds the choice, the reason for it, and its consequence for the reader (a cost, a trust boundary,
  a limit). The `Why` keeps the value in one sentence; `How` does not repeat it.
- It never holds the steps of a run, rules, tools, permissions, models, thresholds or file names.
- The test: would the reader choose or use the component differently knowing this? If not, cut it.

## Configuration

Write it when the component has settings that persist between runs: a settings file, plugin options
(`userConfig`), environment variables.

- Where each settings file lives, user and project level, and how it is changed.
- The resolution order when several sources set the same value (for example: argument, project file,
  user file, default).
- Every setting with its default and what it changes.
- Options of a single invocation (arguments, flags) are not settings: they go in `Usage`, or in a
  custom `Options` section when the list does not fit there, and the files they name in
  `Inputs and outputs`.

## Use cases

Leave the section out when the component does one thing and the introduction already says it. A
scenario that only restates the introduction is noise.

Each scenario is an H3 under `Use cases`, titled with the task in the reader's words, and has three
labeled parts in this order:

```markdown
### Draw a schema from a migration

**Context:** You inherit a service with forty migrations and no diagram.

**Action:** Give the skill the `migrations/` folder and ask for the ERD.

**Result:** One HTML page that opens from disk, with every table and foreign key.
```

The result is concrete: a file, a message, a state the reader can check.

## Related skills

The skills of one repository, whatever plugin ships them, that a reader of this skill should know
about. Leave the section out when there are none; never list a skill only because it exists.

```markdown
## Related skills

- **Alternative**: [`other-skill`](../other-skill/README.md): when the reader should use it instead.
- **Pairs with**: [`partner`](../../plugin/skills/partner/README.md): what it adds when used together.
- **Workflow**: [Ship a release](../../README.md#ship-a-release): this skill's step in it.
```

- **Three types**, by what the reader does. `Alternative`: the other skill instead of this one, with
  the line that tells them apart. `Pairs with`: both together, in either order. `Workflow`: a named
  sequence of several skills, described once where the repository keeps its workflows (its root
  README, a `Workflows` section with one H3 each), not in every skill.
- **One line each**: the type, a relative link to the other skill's README or to the workflow, and
  one clause on when or why. At most five lines: keep the closest.
- **Reciprocal**: an `Alternative` or `Pairs with` line has its mirror in the other skill's README,
  and every skill a workflow lists has a `Workflow` line to it.
- **Every relation has a source**: a boundary in a description ("not for…, use…"), a hand-off in
  `SKILL.md`, an output of one skill that is the input of the other. Never a guess.
- Skills outside the repository are not listed here: a hand-off to them stays in `SKILL.md`.

## Words and facts

The descriptions in `plugin.json` and in `SKILL.md` are written for agents that decide when to load
the component. The README is written for people who decide whether to use it. They may be worded
differently and are never copied into each other. They must agree on facts: names, versions,
components, commands, requirements.

`SKILL.md` and the agent files keep how the component behaves. The README says what it is for, how to
start and how to manage it, with the one design choice in `How`, and leaves the rest to them.

## Extraction

For the catalog, a reader of these files takes:

| Field | Source |
|---|---|
| Plugin name, category, tags | the marketplace manifest entry, where present |
| Plugin version | `version` in the plugin's `plugin.json` |
| Skill identifier | `name` in the frontmatter of `SKILL.md` |
| Catalog key of a skill | the pair plugin name and skill name |
| One-line description | `summary:` in the README frontmatter |
| Short description | the introductory paragraph |
| Value | the `Why` section |
| Scenarios | each H3 under `Use cases`, with its three labeled parts; may be absent |
| Components (plugin) | the `Included components` section |
| Related skills | each line of `Related skills`: its type and its link; may be absent |

A block starts at its heading and ends at the next heading of the same or a higher level. Headings
inside fenced code blocks are skipped. A missing conditional section is an empty field, not an error.
Custom sections are not extracted.
