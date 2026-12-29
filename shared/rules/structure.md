# Rules for structure

### P1. The name is the directory

A skill's `name` equals its directory name: lowercase words joined by hyphens, at most 64 characters.
Tools install a skill under its `name`, so a mismatch gives it two identities. The words `anthropic`
and `claude` are reserved on the Claude platform: a portable skill does not use them in its `name`.
Claude Code accepts them, so a plugin-only skill only gets a warning. Within a collection, names follow
one pattern (all noun phrases, or all verb forms); the gerund form the official guidance suggests is not
required.

Official source: agentskills-spec, docs-skill-best-practices · Checked by: both (the validator checks the
name; the reviewer, in audit mode, the pattern across a collection)

### P2. Paths stay inside the component

A skill refers to its own files by paths relative to its directory. Only a plugin-only skill may use
`${CLAUDE_PLUGIN_ROOT}` or the plugin's settings. When the plugin's other skills are also distributed
through the `skills` CLI, which copies the skill's folder alone, a plugin-only skill carries
`internal: true` under `metadata`: the CLI then leaves it out of its list. The plugin's README names it
as plugin-only. A file a skill writes into a user's project never refers to the plugin's
location, which changes with every install.

Official source: docs-plugins-reference · Checked by: both (the validator, with `--portable`, checks the mark
and the README; the reviewer, the rest)

### P3. No leftover placeholders

No `TODO`, `TBD`, `FIXME` or template tokens (`{{name}}`, `<placeholder>`) outside code. A placeholder in
a published skill is read as an instruction.

Checked by: validator

### P4. Nothing from the author's machine

No personal paths, internal identifiers or private project names. A published skill runs on other
people's machines.

Checked by: reviewer

### P5. The manifest identifies the version

A plugin manifest has `name`, a semantic `version` and a `description`. The version changes with every
release, because installed plugins update only when it does.

Official source: docs-plugins-reference · Checked by: validator

### P6. Development files do not ship

Inside a skill directory there are no `tests/`, `evals/`, `scenarios/` or `*-workspace/` folders and no
`test_*.py` or `*_test.py` files (rule T7). Build artifacts that version control ignores
(`__pycache__/`, `.DS_Store`) are not counted.

Checked by: validator
