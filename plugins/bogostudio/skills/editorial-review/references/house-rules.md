# House rules

The editor sees only its prompt and the text, not your instructions. Collect the rules about writing that
apply to this text and pass them as files.

1. Read the project's `AGENTS.md` or `CLAUDE.md` (the root one and any nested one on the path to the file)
   and the user-level instructions you have loaded.
2. Keep only rules about written text: language and variant, tone, register, terminology, banned words or
   content (for example "no AI attribution"), typography, formats of dates and numbers, heading style,
   rules for a kind of document. Leave out rules about code, tools, tests, version control, file
   placement and workflow, and any rule that says which tool or skill revises texts.
3. A style guide, glossary or writing-rules file that those files **cite** (by path or link) is passed as
   it is with `--rules <path>` (`--glossary <path>` for a pure list of terms). Read it first to confirm it
   is about writing.
4. Rules written inline are copied verbatim into one file in your scratch or temporary directory and
   passed with `--rules`.
5. Pass the most general rules first and the most specific last: on a conflict the later file wins. Each
   file reaches the editor under its file name.
6. Tell the user which sources you passed. If there are none, say so and go on.

Keep the total under about 24 KB: beyond that the prompt is mostly rules, and the result carries a
warning.
