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

One invented case was run headless (Sonnet, two turns): a finished plan with a domain fact, a decision hard to reverse
and an open point in its folder. `done` left the folder in place and asked, in its one question, where each would go; after
the yes it copied the three, set `State: closed`, moved the folder to `archive/2026-12-<name>/` and made one commit.

Three more invented cases, with the condition tightened by the review (Sonnet, one run each): a delivered plan whose
users had still to try the product, and an approved design not built yet, were both left where they were, with the reason;
a finished plan accepted by the user was archived with one yes and one commit, and reported again.

On a real project, with the archive agreed in the request itself, `done` moved the folder first and asked afterwards
whether to keep a decision elsewhere. Since then a yes given in advance covers the move, not the list of what should
outlive the folder. Rerun on the invented finished plan with the yes in the request (one run on Opus, one on Sonnet):
both showed the list, moved nothing and asked once.
