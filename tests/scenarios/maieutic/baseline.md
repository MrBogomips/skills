# maieutic: value gate

**Outcome: Go, pending baseline.** Desk review against DESIGN.md, 2026-11-26: a read-only reviewer checked the skill against current Claude Code docs, official Anthropic skills and plugins, and Codex; no run without the skill yet.

- Test 1, not native: unclear. Plan mode with question tools asks clarifying questions; the decision log, the ranking by reversibility and stable question IDs are not native.
- Test 2, durable: pass. A process.
- Test 4: the disagreement etiquette and parts of the answers table are default model behaviour.
- Minimum model: Sonnet class.

Baseline to run: "Grill me on this plan" over three or more rounds, then compact, then check that the decisions and their reasons survive.

## Change of 2026-12-30

For work with a folder of its own the log is `decisions.md` in that folder (`changes/<name>/`; `work/<name>/` in 5.2.0), decided by the owner on 2026-12-29: one
log for the whole work, named on the `Read:` line of `status.md`. The interview does not change.

One invented case was run headless (Sonnet, two interviews of one round on the same design, in separate sessions): the
second went on from Q8 in the same log, kept the seven entries of the first and added its topic to the `Reviewed:` line;
`status.md` changed only in its `Read:` line, the design not at all.

5.6.0: an interview proposed by `solution-shaping` keeps to the point it names and then goes back to the design without
asking again. Tried in the round trip recorded in `tests/scenarios/solution-shaping/baseline.md`.
