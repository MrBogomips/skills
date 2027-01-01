# Authoring rulebook

The rules the authoring skills (`skill-new`, `skill-check`, `skill-audit`, `skill-readme`) check skills, agents and plugins against. Each rule has a stable ID that findings
cite, a reason, and a line that says who checks it: the validator (`scripts/validate.py`), the
`rulebook-reviewer` agent, or both.

| File | IDs | Covers |
|---|---|---|
| [value.md](value.md) | V1–V7 | Whether a skill should exist: value over native features, thinness, retirement, minimum model, steering instead of teaching |
| [skill-md.md](skill-md.md) | S1–S15 | `SKILL.md`, descriptions, language, wording, terminology, dates, check loops, scripts, frontmatter |
| [testing.md](testing.md) | T1–T9 | Testing a skill before and after writing it, and watching real runs |
| [structure.md](structure.md) | P1–P7 | Names, paths, placeholders, manifests, files that must not ship, the plugin's folder |
| [claude-code.md](claude-code.md) | C1–C8 | Agents, hooks and commands (Claude Code only) |

## Precedence

1. The rules of the repository or project the skill lives in (its `AGENTS.md` or `CLAUDE.md`).
2. Official documentation: the pages listed in [`../official-references.md`](../official-references.md).
3. This rulebook, which settles what the first two leave open.

The official authoring guidance is not in this order: the authoring tools (skill-creator, plugin-dev)
and the page "Skill authoring best practices" (`docs-skill-best-practices`). The authoring skills hand work to
the tools, and their guidance and the page's are advice: they disagree with each other in places, and
none has a value gate. Where a rule departs from what one of them says or does, the rule says so in a sentence
that starts with "Differs from" and gives the reason.

A rule marked `Official source: <key>` rests on official guidance, or departs from it on purpose. The key names an entry of
[`../official-baseline.json`](../official-baseline.json). When that source changes, the rule is
re-checked (see the repository's `AGENTS.md`, section Official drift).

## Public and custom skills

A skill is **public** when it is distributed through a public repository, a marketplace or the `skills`
CLI. It is **custom** when it is scoped to a project or a user and never published. Rule S3 sets the
language of each.
