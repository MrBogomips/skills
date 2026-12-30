---
summary: Ghost-writes texts, has them revised by a second model, translates them, researches the web and draws images, mostly through other models.
---

# bogostudio

Skills for texts, research and images. They ghost-write a piece with you, have it revised by a second editor, translate it, research the web with every fact checked against the pages read, and generate or edit images. Most of them hand the work to another model, through an agent CLI on your machine or the Gemini API.

## Why

Some work is better done by a model other than the one you are talking to: a revision that does not share the writer's habits, research that does not fill your session, an image your agent cannot draw. Most of the skills here drive such a tool with a fixed procedure and check what comes back, instead of trusting it. They are a plugin of their own because most need tools, accounts and quotas that the other skills of this repository do not.

## How

The skills meet along one piece. [`gemini-web-research`](skills/gemini-web-research/README.md) gathers the facts, [`ghost-writer`](skills/ghost-writer/README.md) agrees with you on readers and length and drafts, [`image-gen`](skills/image-gen/README.md) makes the pictures, [`editorial-review`](skills/editorial-review/README.md) has the draft revised and [`gemini-translate`](skills/gemini-translate/README.md) carries it into another language. Each also works by itself. What leaves the session comes back to be checked: quotes against the pages read, code and links against the original.

## Included components

| Skill | What it does |
|---|---|
| [`ghost-writer`](skills/ghost-writer/README.md) | Sets up a blog post, article or short story with you (brief, honest keep-or-cut advice, approved outline) before drafting it, then tests it on a fresh reader. |
| [`editorial-review`](skills/editorial-review/README.md) | Has a text revised by a second editor, another model started as an editor through `agy`, Claude Code or `codex`, following your project's writing rules. |
| [`gemini-translate`](skills/gemini-translate/README.md) | Translates text and files into any language, in the register you choose, with Google Gemini, keeping code and placeholders intact. |
| [`gemini-web-research`](skills/gemini-web-research/README.md) | Delegates web research to parallel Gemini workers and checks every claim against the pages they read. |
| [`image-gen`](skills/image-gen/README.md) | Generates or edits images through the `codex` CLI (Codex login quota) or, on request, the Google Gemini API with your own key. |

## Installation

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogostudio@mrbogomips
```

The plugin installs all five skills, which you invoke as `/bogostudio:<name>`.

**Standalone skills: yes.** Each skill also installs on its own in any agent supported by the [`skills`](https://github.com/vercel-labs/skills) CLI (requires Node.js 22.20 or later), without losing anything, under its own name and without the `bogostudio:` prefix.

```bash
npx skills add MrBogomips/skills/bogostudio --skill <name>
```

Up to version 4 of the `skills` plugin, now `bogoskills`, these five skills were part of it. Updating that plugin removes them until you install `bogostudio`.

## Quick start

```text
/bogostudio:image-gen a paper boat on a calm lake, watercolour, saved as boat.png
```

With the `codex` CLI logged in, you get the image at that path, or the reason why none was produced.

## Requirements

Each skill lists its own in its README: the `agy`, Claude Code or `codex` CLI, signed in, or a Gemini API key,
plus Python 3.9 or later. `ghost-writer` needs none of them.

Except for `ghost-writer`, what you give a skill goes to the provider behind its tool, and each run uses that
account's quota or is billed to your key.

## License

MIT
