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
