---
summary: Has a second model revise your text or file as an editor, through agy, Claude Code or codex on your machine, fitted to purpose, audience and language, with your writing rules.
---

# editorial-review

`editorial-review` has a text revised by a second editor: another model, started through agy, Claude Code or codex on your machine with an editor's prompt instead of a coding prompt. It fits the revision to the text's purpose, audience and language, applies your project's writing rules, and returns the revised file with the editor's notes and queries.

## Why

Text drafted by an agent carries the habits of its model: stock openers, bullet lists where an argument belongs, inflated words, calques from English. The same agent polishing its own draft repeats them. This skill hands the revision to a different model, isolated from your harness setup, and checks that code, links, placeholders and frontmatter come back unchanged. It runs only when you ask, since the text goes to that CLI's provider.

## Use cases

### Polish a README written by your agent

**Context:** Your coding agent wrote `README.md`, and the project's `AGENTS.md` cites a style guide.

**Action:** Ask for an editorial review of `README.md`.

**Result:** `README.reviewed.md` next to the original, plus the editor's changes, its queries for you, and any warning such as an editor of the same model family as the writer.

### Revise an Italian e-mail into English

**Context:** You drafted a client e-mail in Italian and need it in British English.

**Action:** Ask for an editorial review that delivers it in English (United Kingdom).

**Result:** The e-mail rewritten as a native English message, with a warning for any figure of the source missing from it.

## How

The editor is not a subagent of your session and not your agent in another role. The skill starts a separate agent CLI installed on your machine, in an empty workspace with its tools denied, and replaces that CLI's coding prompt with an editor's prompt. A model briefed as an editor, outside your project's instructions and tools, reads the text as a reader would rather than as the writer did.

For you, the isolation is only as tight as each CLI allows: what still gets through is reported the first time you use each CLI (see [Limitations](#limitations)). The run spends the quota of the account behind the CLI you pick.

## Installation

```bash
npx skills add MrBogomips/skills/bogostudio --skill editorial-review
```

This installs the same skill bundled in the `bogostudio` plugin, registered as `editorial-review` instead of `bogostudio:editorial-review`.

## Usage

Ask your agent for an editorial review or a second editor, or run `/bogostudio:editorial-review [purpose] <text-or-file>` in Claude Code with the plugin. The agent settles the brief, collects your writing rules and runs the bundled script, for example:

```bash
python3 <skill-dir>/scripts/editorial_review.py -i README.md -o README.reviewed.md --purpose technical-doc --rules docs/style-guide.md
```

Add `--print-prompt` to read the command and the whole editor prompt without running anything. Every option of a run is in [Options](#options).

## Inputs and outputs

- Input: a file (`-i`), text (`-t`) or stdin; house rules with `--rules` (repeatable) and `--glossary`.
- Output: the file given with `-o`, never the source; without `-o` the revision is in the JSON result. `--notes` also writes the notes to a file.
- stdout: one JSON object with the harness, model, brief, editor notes, checks and warnings.
- Exit 4 when protected content changed or the reply is not trusted: the revision is kept in `<output>.unchecked`.

## Requirements

- Model: Sonnet class or above for the agent that runs the skill.
- Python 3.9 or later (standard library only).
- One of agy 1.3.4 or later, Claude Code, or codex, installed and signed in; each run uses that account's quota.

## Configuration

Settings persist in two JSON files, changed only through the script, never by hand:

- User file: `~/.config/editorial-review/config.json` (under `$XDG_CONFIG_HOME` when set, or the path in `EDITORIAL_REVIEW_CONFIG`).
- Project file: the nearest `.editorial-review.json` from the working directory up to the git root. A new one is written at the git root, or in the working directory outside a repository: commit it or not, as you prefer.

```bash
python3 <skill-dir>/scripts/editorial_review.py config                                   # values, origins, file paths
python3 <skill-dir>/scripts/editorial_review.py config set harness claude                 # user file
python3 <skill-dir>/scripts/editorial_review.py config set agy_model gemini-4-argon-high --project
python3 <skill-dir>/scripts/editorial_review.py config unset harness --project
```

Resolution order, highest first: a flag of the run, `EDITORIAL_REVIEW_HARNESS` (harness only), the project file, the user file, the default.

| Setting | Default | What it changes |
|---|---|---|
| `harness` | `agy` | The CLI that runs the editor: `agy`, `claude` or `codex`. Never switched automatically. |
| `agy_model`, `agy_effort` | `gemini-4-neon-high`, `high` | agy model id (from `agy models`; a `-low` to `-max` suffix sets the effort) and effort. |
| `claude_model`, `claude_effort` | `opus`, `high` | Claude Code model alias or id, and effort. |
| `codex_model`, `codex_effort` | `default`, `high` | `default` leaves the model to codex; effort. |
| `codex_user_config` | `ignore` | `keep` loads your codex configuration: provider routing, but also its MCP servers and hooks. |
| `timeout` | `900` | Seconds allowed for one review. |

## Limitations

- Isolation is partial and reported as warnings: codex loads your user `AGENTS.md`, Claude Code passes your account e-mail, agy keeps the conversation in its history.
- An editor of the writer's own model family shares its habits. The run warns you and names the other harnesses you have; with Claude Code the editor's prompt also lists the habits that family tends to miss, which helps and does not replace a different model.
- The harness is never switched automatically, and a failed run is not retried with another one.
- Texts over 150,000 characters are refused: split them by section. With agy, the text must also stay under about 120,000 bytes (with `--allow-degraded`, the editor's prompt counts too); Claude Code and codex have no such limit.
- Language notes ship for Italian and English; language detection covers only those two.
- The checks catch changed code, links and placeholders, not a dropped sentence: read the editor's notes and your diff.

## Options

Options of a single run of `scripts/editorial_review.py`. Without a flag, the run uses the setting or the default shown.

| Option | Default | What it does |
|---|---|---|
| `-t <text>`, `-i <file>` | stdin | The text, or the file, to revise. |
| `-o <file>` | in the JSON result | Where to write the revision; never the source. |
| `--notes <file>` | none | Also write the editor's notes to this Markdown file. |
| `--purpose <purpose>` | `auto` (the editor identifies it) | `technical-doc`, `marketing`, `email`, `business`, `essay`, `blog`, `creative`, or free text. |
| `--domain <field>`, `--domain-notes <file>` | none | The subject of the text, and a short file of its fixed terms and conventions. |
| `--audience <readers>` | none | Who reads the text, in a few words. |
| `--language <language>` | detected (Italian and English only) | The language of the text. |
| `--target-language <language>` | the source language | Deliver the revision in another language: a revision, not a faithful translation. |
| `--brief <instruction>` | none | A special instruction for this run; repeatable. |
| `--allow-cuts` | off | Lets a special instruction remove content. |
| `--rules <file>` | none | House rules (style guide, writing rules); repeatable, later files win. |
| `--glossary <file>` | none | Terms the editor must keep. |
| `--writer claude\|gemini\|gpt\|human\|unknown` | `unknown` | The model family that wrote the text, for the same-family warning. |
| `--harness`, `--model`, `--effort`, `--timeout` | the settings | Override the harness, model, effort or timeout for this run. |
| `--allow-degraded` | off | agy below 1.3.4: send the editor prompt in the user message, with weaker isolation. |
| `--print-prompt` | off | Print the command and the prompt; run nothing. |

## Related skills

- **Alternative**: [`gemini-translate`](../gemini-translate/README.md): when you want a faithful translation of the same text, not a revision.
- **Pairs with**: [`ghost-writer`](../ghost-writer/README.md): has the piece a `ghost-writer` session drafted revised by a second model.
- **Pairs with**: [`voice-write`](../../../personal-voice/skills/voice-write/README.md): has a text written in your voice revised by a model with other habits.
- **Workflow**: [Write and publish an article](../../../README.md#write-and-publish-an-article): revise the draft, and later the translation.
