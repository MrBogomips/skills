# done: value gate

**Outcome: Go (keep).** Desk review against DESIGN.md, 2026-11-26: a read-only reviewer checked the skill against current Claude Code docs, official Anthropic skills and plugins, and Codex; no run without the skill yet.

- Test 1, not native: pass. `/goal` judges a condition during the work; no native feature checks a Definition of Done against evidence and cleans up.
- Test 2, durable: pass. A verification discipline.
- Test 3, on top of native: pass. Drives git, gh and the session title.
- Test 4, thin: pass. The deterministic checks live in `scripts/dod_check.sh`.
- Minimum model: Sonnet class (moved from the `model` key to `metadata`).

No baseline needed: the outcome does not depend on it.

## Change of 2026-12-30

`done` archives the folder of a finished or abandoned piece of work, with one yes, and reads its plan and progress
as evidence of the goals. Decided by the owner on 2026-12-29. The archiving commit is the only one it makes.
