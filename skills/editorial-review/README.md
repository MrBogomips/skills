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

**Result:** The e-mail rewritten as a native English message, with every date and figure checked against the source.

## Installation

```bash
npx skills add MrBogomips/skills --skill editorial-review
```

This installs the same skill bundled in the `skills` plugin, registered as `editorial-review` instead of `skills:editorial-review`.

## Usage

Ask your agent for an editorial review or a second editor, or run `/skills:editorial-review [purpose] <text-or-file>` in Claude Code with the plugin. The agent settles the brief, collects your writing rules and runs the bundled script, for example:

```bash
python3 <skill-dir>/scripts/editorial_review.py -i README.md -o README.reviewed.md --purpose technical-doc --rules docs/style-guide.md
```

Add `--print-prompt` to read the command and the whole editor prompt without running anything.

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

Settings live in a user file and an optional project file (`.editorial-review.json`), changed only through the script:

```bash
python3 <skill-dir>/scripts/editorial_review.py config set harness claude
python3 <skill-dir>/scripts/editorial_review.py config
```

The default harness is `agy` with `gemini-4-neon-high`; Claude Code uses `opus` and codex its own default model, all at `high` effort. The timeout is 900 seconds.

## Limitations

- Isolation is partial and reported as warnings: codex loads your user `AGENTS.md`, Claude Code passes your account e-mail, agy keeps the conversation in its history.
- The harness is never switched automatically, and a failed run is not retried with another one.
- Texts over 150,000 characters are refused: split them by section.
- Language notes ship for Italian and English; language detection covers only those two.
- The checks catch changed code, links and placeholders, not a dropped sentence: read the editor's notes and your diff.
