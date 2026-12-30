# editorial-review: value gate

**Outcome: Go (keep).** Desk review against DESIGN.md, 2026-11-26, of the skill's earlier form
(`gemini-editorial-review`): a read-only reviewer checked it against current Claude Code docs, official
Anthropic skills and plugins, and Codex; no run without the skill yet.

- Test 1, not native: unclear on quality alone; passes as an integration: a review by a second model without the writer's habits, with checks that code, links and placeholders are unchanged.
- Test 2, durable: pass.
- Test 4: the purpose mapping in SKILL.md can shrink.
- Minimum model: Sonnet class (it judges which instruction-file rules are about writing).

## Change of scope, 2026-12-04

The skill became `editorial-review` (major version): the second editor is started through agy, Claude
Code or codex with an editor's persona as its system prompt, replacing the harness's own coding prompt,
in an empty workspace with tools denied and the user's harness configuration left out where the harness
allows it. The Gemini API backend was removed. Rule T2 asks for the previous version as the baseline of
such a change: the user chose to skip that pre-change trial (2026-12-04) and to intervene directly.

Baseline still to run: an agent-written Italian README with house rules in AGENTS.md, a plain revision
request against the skill, scored on a blind count of machine-writing tells and broken invariants, and on
whether the host polished the result; plus the same for an Italian-to-English revision.

## Smoke runs of the final prompt

2026-12-04, final assembled prompt, one attempt per harness, through `scripts/editorial_review.py` on a
126-word Italian procedure written in machine style (inline code span, Markdown link, figures 2.4, 15 and
500), `--purpose technical-doc` unless noted. Versions: agy 1.5.24, Claude Code 2.1.336, codex-cli 0.171.0.

| Run | Outcome | Seconds | Input tokens | Warnings |
|---|---|---|---|---|
| agy, `gemini-4-neon-high` | exit 0; marker found, checks passed, notes in Italian (4 changes, 3 queries, 1 kept) | 58 | 3,843 | leak ×2 (residual tools, history), length 0.45 |
| claude, `opus`, effort high | exit 0; checks passed, notes in Italian (5, 5, 1) | 21 | 6,876 | leak (account e-mail), length 0.51 |
| codex, default model, effort high | exit 0; checks passed, notes in Italian (3, 2, 1) | 29 | 12,910 | leak ×2 (user AGENTS.md, residual tools) |
| agy, Italian into English (United Kingdom), `--purpose auto` | exit 0; editor chose `technical-doc`, notes in English (4, 3, 0) | 54 | 5,366 | leak ×2, length 0.45 |
| agy, with a `--rules` file holding two H1 headings | exit 0; the agent file with several H1s kept the whole prompt (marker found), the terminology rule was cited under `Kept:` | 76 | 4,063 | leak ×2, length 0.43 |

No run made a tool call or lost the code span, the link target or a figure. The length warnings come from
cut filler (opener, closer, promotional adjectives); the agy and Claude Code editors listed the removed
promotional claims under `Queries:`, although the prompt asks to drop no content: material for the pending
baseline. The codex revision kept the promotional sentence and reworded it ("affidabile, scalabile e
adatto a carichi elevati").

## The Claude Code backend, 2026-12-30 (1.1.0)

**Isolation.** Probe with the skill's own command on Claude Code 2.1.358, asking the editor to list what it can see: no
built-in tool, no skill, no instruction file (a marker planted in one was not seen), no MCP server. Two user settings did
get through: the advisor (a second model, offered as a tool with its instructions) and the rules of the automatic
permission mode. `CLAUDE_CODE_DISABLE_ADVISOR_TOOL=1` removes the first and `--permission-mode dontAsk` the second, each
tried alone; both are now part of the command. What is left: a line of identity, the environment block and the account
e-mail. The recursion guard was tried live: exit 1, cause `recursion`.

**Prompt.** Three texts (a README in English, a page in Italian, an invented text full of machine-writing marks), each
with `opus` at high effort and `fable` at low, `--writer claude`, before and after.

| | Before | After |
|---|---|---|
| Runs that ended with exit 0 | 3 of 6 | 6 of 6 |
| README in English: passages changed, `opus` / `fable` | 40 / 14 | 11 / 6 |
| Page in Italian: passages changed, `opus` / `fable` | 40 / 17 | 16 / 1 |
| Text full of marks: marks left | none seen | none seen |

Meaning and strength of the claims held in all twelve. The faults that came back were two. The checker refused a revision
that cut a sentence of filler because a name in code was then mentioned once less: a name that is still in the text is now
only noted. And `opus` rewrote prose that had nothing wrong, turned words into code, split commands: hence
`prompts/family-claude.md`, added only with this backend, which asks for a named fault before each change and lists the
marks this family does not hear in its own prose. Fourteen more reviews on this repository's own pages then showed two
habits left, now named there too: a repeated form of a list rewritten, the serial comma dropped. On three of those pages
run again, neither came back.

Then the reviews of this release's site, with the same version: 32 Italian pages and three lists of English strings, `opus` at
high effort. All 35 ended with exit 0. Of the changes, four were refused on reading: one turned a phrase around, one said
"methods" where the page says "options", one called a component a part, one named a skill where the sentence needed none.

Not tried: the same comparison with an editor of another family, and a blind count by a reader who does not know the version.
