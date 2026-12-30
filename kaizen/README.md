---
summary: Retrospective of a Claude Code session that links its errors, reworks and ambiguities to the skill, rule or setting behind each and applies only the small project fixes you name.
---

# kaizen

`kaizen` runs a retrospective on your current Claude Code session. It links errors, rework, and
ambiguities from the session to the `CLAUDE.md` line, skill, or rule behind each one, then proposes
small fixes to your project files and applies only the items you name.

## Why

Session errors, rework, and ambiguities often trace back to your project setup: a `CLAUDE.md` line
naming the wrong command, a skill pointing the agent to the wrong folder, or two conflicting rules.
With this plugin, a hook can offer a retrospective after a session with friction, and a reviewer
checks proposed edits to instruction files, skills, and agents before you see them. The
retrospective never starts on its own; it runs only when you invoke `/kaizen`, accept the offer, or
ask for it.

## How

It starts from what happened, never from a reading of the files. Each finding goes from an incident of the session to the line that caused it, and each proposal shows the text before and after. A reviewer that did not write them checks the proposals that change instruction files, skills or agents. You name the items to apply; files that do not belong to the project get advice only.

## Included components

| Skill | What it does |
|---|---|
| [`kaizen`](skills/kaizen/README.md) | Runs a retrospective on the current session and applies the fixes you name. |

## Agents

- `kaizen-reviewer`: reviews proposed edits to instruction files, skills, and agents before you see
  them (read-only). Started by [`kaizen`](skills/kaizen/README.md).

## Hooks

- `Stop`: offers a one-line retrospective prompt at most once per session after broad changes, an
  edit to agent configuration, a lockfile or a migration, or friction. It never blocks, and you can disable it with `KAIZEN_STOP_HOOK=0`.

## Installation

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install kaizen@mrbogomips
```

You can also install the `kaizen` skill on its own; see the
[skill README](skills/kaizen/README.md#installation) for instructions. A standalone install leaves
out the Stop hook, so nothing offers the retrospective, and omits the `kaizen-reviewer` agent, so
reviews run through a general-purpose subagent.

Earlier versions were published as `kaizen@mrbogomips-tools` from `MrBogomips/claude-code`. Because
installations cannot migrate between marketplaces, uninstall that version before installing
`kaizen@mrbogomips`.

## Quick start

At the end of a working session in your project, run:

```text
/kaizen
```

`/kaizen:kaizen` starts the same skill. You get a recap in the chat listing each proposed fix with its related incident and before-and-after
text, or a single line stating there is nothing to review. No files change until you reply with the
item IDs.

## Configuration

The Stop hook has one setting, an environment variable set in the environment Claude Code starts in:

| Variable | Default | Effect |
|---|---|---|
| `KAIZEN_STOP_HOOK` | unset: the hook is on | `0` turns off the retrospective offer; the `/kaizen` skill still runs when you invoke it. |

## License

MIT
