---
summary: Slims down and restructures a project's AGENTS.md and CLAUDE.md without changing what they tell agents, with every change proposed as a diff you approve.
---

# optimize-agents-md

`optimize-agents-md` trims and restructures a project's instruction files (`AGENTS.md`, `CLAUDE.md`, nested files, and `.claude/rules`) so they use less context on every run without changing what they tell agents. It removes history, resolves conflicts with the project's skills, and moves details needed only for specific folders or tasks into files that load on demand.

## Why

Over time, instruction files accumulate history, rules already covered by a skill, and details for a single folder that still load on every run. Trimming them by hand risks dropping a rule.

This skill measures how many lines and bytes each harness loads at startup, before and after. It proposes every change as a diff for you to approve, then checks that no line was dropped without approval. If the file is already lean, it says so and proposes only fixes for stale or conflicting lines.

## How

For a project that more than one harness reads, the skill aims at one source of instructions, not two copies kept in step: one real `AGENTS.md`, `CLAUDE.md` as a relative symlink to it, and the lines only Claude Code needs in `.claude/CLAUDE.md`. A symlink works from every launch folder, while a `CLAUDE.md` that imports `@AGENTS.md` is skipped by headless runs and sessions started in a subfolder, so the import is proposed only for Windows clones without symlinks. Expect a proposal to change the repository's layout, as diffs you approve; if you decline, it lists the drift between the two files and asks which side is right.

## Installation

```bash
npx skills add MrBogomips/skills --skill optimize-agents-md
```

This installs the same skill included in the `bogoskills` plugin, under the name `optimize-agents-md` instead of `bogoskills:optimize-agents-md`.

## Usage

```text
/bogoskills:optimize-agents-md [--check] [--threshold N] [path]
```

| Argument | Description |
| --- | --- |
| `--check` | Report and proposals only; changes no files. |
| `--threshold N` | Minimum size, in lines, of a block worth moving out of the root file (default: 20). |
| `path` | Project root (default: the git root, or the current folder without git). |

To preview the report without modifying files, run:

```text
/bogoskills:optimize-agents-md --check
```

Each run produces a single report containing the questions only you can answer, the lines and bytes each harness loads at startup before and after, and the numbered changes with their diffs. Without `--check`, the skill then applies only the changes you approve.

## Inputs and outputs

It reads every instruction file of the project (`AGENTS.md`, `CLAUDE.md`, nested files, `.claude/rules/`), the project's `README.md` and skills, and the code its lines name. After your approval it changes the instruction files, and it can move lines into nested instruction files, on-demand documents (where your project keeps them, otherwise a place it proposes, such as `docs/agents/`), or a new or existing skill. The report stays in the conversation.

## Requirements

- Model: Sonnet class or above, effort high or above; a less capable model does not do this job well enough.
- An agent with shell and file access (what this page calls a harness, such as Claude Code or Codex), bash, and the standard BSD or GNU tools. The skill uses git when present.

## Limitations

- Does not create an initial `AGENTS.md` (use your harness's `/init`) or port a Claude Code setup to Codex (Codex's `/import` does that).
- Edits files in place because they must keep their names to load. When present, git keeps the previous version; without git, the skill saves a copy of each file before editing it.

## Related skills

- **Alternative**: [`kaizen`](../../../kaizen/skills/kaizen/README.md): when the fixes should come from what went wrong in a session, not from the size and structure of the files.
- **Workflow**: [Keep agent instructions lean](../../../../README.md#keep-agent-instructions-lean): slim down the instruction files after their fixes.
