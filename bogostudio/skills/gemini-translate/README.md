---
summary: Translates text and Markdown files with Google Gemini into any language, in the register you choose, keeping code, links and placeholders intact.
---

# gemini-translate

`gemini-translate` translates text and Markdown files through the Google Gemini API into the language you specify, in a formal, professional, technical, or informal register. It detects the source language, leaves code, URLs, and placeholders untouched, and aims for text that reads as if written in the target language. It uses your own API key.

## Why

Translations from a general-purpose agent often read like translations, with borrowed syntax, literal idioms, and a drifting form of address. This skill delegates the work to Gemini with a translator's brief, register profiles and per-language notes, then automatically checks that code, URLs, placeholders, headings, and tables come through unchanged. Because every call is billed to your key, the skill runs only when you ask for a Gemini translation.

## Installation

```bash
npx skills add MrBogomips/skills/bogostudio --skill gemini-translate
```

This installs the same skill included in the `bogostudio` plugin, under the name `gemini-translate` instead of `bogostudio:gemini-translate`.

## Usage

Set `GEMINI_API_KEY`, then ask your agent to translate with Gemini, specifying the target language and an optional register (`/bogostudio:gemini-translate` in Claude Code with the plugin). The agent runs the bundled script from the skill's folder:

```bash
python3 scripts/gemini_translate.py --to it --register technical -i README.md -o README.it.md
```

If you omit `--register`, Gemini infers the register and the script reports it. `--print-prompt` shows the request without making a call. Every option, with its default, is in [Options](#options).

## Inputs and outputs

- Input comes from `-t` (text), `-i` (file), or stdin.
- Output is written to the file specified with `-o`, or to stdout if `-o` is omitted.
- The detected source language and register go to stderr.
- If code, URLs, placeholders, tags, headings, or table rows differ from the source, nothing is written to `-o`. Instead, the translation is saved to `<output>.unchecked` and the differences are listed.

## Requirements

- A Gemini API key set in `GEMINI_API_KEY` or `GOOGLE_API_KEY` (read in that order).
- Python 3.9 or later (standard library only) and network access.

## Configuration

One setting persists between runs: the environment variable `GEMINI_TRANSLATE_MODEL` sets the Gemini model, by default `gemini-4-carbon`. `--model <id>` overrides it for one run.

## Limitations

- Every call is billed: long files are split into chunks of about 24,000 characters (one call per chunk), and `--review` doubles the call count.
- Detailed language notes are included for Italian only; other languages use the general rules and register profiles. Add a file under `references/languages/` to cover another language.
- The structure check compares web addresses, not relative link targets such as `docs/setup.md`: check those yourself. It can also flag legitimate changes, such as a `$1` price written as `1 $`.

## Options

Options of `scripts/gemini_translate.py`:

| Option | Default | What it does |
|---|---|---|
| `--to <language>` | required | Target language: a code (`it`, `pt-BR`) or a name (`Japanese`). |
| `--register formal\|professional\|technical\|informal` | inferred from the source | Register of the translation. |
| `-t <text>`, `-i <file>` | stdin | The text, or the file, to translate. |
| `-o <file>` | stdout | Where to write the translation. |
| `--glossary <file>` | none | Your terminology, as a readable list of `source → target` terms; it overrides everything else. |
| `--review` | off | A second call revises each draft: double the cost. |
| `--model <id>` | `GEMINI_TRANSLATE_MODEL`, else `gemini-4-carbon` | The Gemini model. |
| `--thinking low\|medium\|high` | `medium` | Thinking level sent to the model. |
| `--chunk-chars <n>` | `24000` | Longer input is split at headings into parts of about this size, one call each. |
| `--timeout <seconds>` | `600` | Seconds allowed for each API call. |
| `--print-prompt` | off | Print the first request that would be sent, without the key, and make no call. |

## Related skills

- **Alternative**: [`editorial-review`](../editorial-review/README.md): when the text should also be revised for its readers, or rewritten in the target language by a second editor.
- **Workflow**: [Write and publish an article](../../../README.md#write-and-publish-an-article): translate the revised piece for readers of another language.
