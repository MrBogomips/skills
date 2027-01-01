# Design principles

What earns a place in this repository.

## The value gate

A skill or plugin is worth adding only when it carries value that frontier models and the harnesses do
not already deliver, and are unlikely to deliver soon: a method, a process, a discipline or an
integration of tools the user owns, never a copy of a capability they already have.

The gate itself is rules V1–V7 of the authoring rulebook, in
[`plugins/bogoskills/shared/rules/value.md`](plugins/bogoskills/shared/rules/value.md): what counts as value, how the
baseline measures it, the three outcomes (go, reshape, drop), shortcut skills, and how a skill declares
its minimum model and effort. That file is the single source, here and in every project that installs
the `bogoskills` plugin; the authoring rules (how a skill is written) live beside it.

## In this repository

- **Run the gate with `/bogoskills:skill-new`** before writing a skill. For a new plugin, and when
  the scope of an existing skill changes, apply the same rules by hand, with the previous version as
  the baseline of a change (rule T2). The gate decides by trial: the task is run on fresh agents
  without the skill, against a failure criterion agreed beforehand, and the default outcome is drop.
  An operating procedure of its owner is not tried: it is distilled, and the owner approves its steps.
- **No private procedures**: a procedure that only its owner can use (their clients, accounts, figures or
  templates) stays in their project or user scope. Here a procedure enters only when others can use it as it
  is, with no private data in the skill, its tests or its records.
- **Go and reshape** are recorded, with the reason, at the top of `tests/scenarios/<skill>/baseline.md`,
  on a line that starts with `Outcome:`. `tests/validate.sh` fails for a skill with no recorded outcome.
  `tests/scenarios/gate-pending.txt` lists the skills written before that check; a name leaves the list
  when its outcome is recorded, and no new skill is added to it.
- **A drop** is recorded in one line in [`tests/scenarios/dropped.md`](tests/scenarios/dropped.md).
- **Revisited** (rule V5): the gate is run again at every official drift (see `AGENTS.md`) and at major
  harness releases.

## Skills that drive an agent harness

Some skills use an agent CLI installed on the user's machine (agy, Claude Code, codex) as the engine of a
task. Every harness starts a turn with its own system prompt, written for a coding agent, and with the
user's own configuration (MCP servers, skills, plugins, user-level instruction files). Both reach the
model before the skill's instructions do, and neither belongs to a task that is not software work. Vendor
guidance says as much: coding guidance in a harness prompt competes with the instructions of a research,
content or operations task.

- **Start the harness as the task's persona.** For work that needs no harness tool (revising prose,
  judging a text), replace the built-in prompt with a system prompt written for the task, where the
  harness allows it: an agy custom agent with `excludeDefaultComponents: true`, `claude -p
  --system-prompt-file`, codex's `model_instructions_file`. Pass the model and the effort chosen for the
  task, not the user's defaults. `editorial-review` is the reference.
- **Keep the built-in prompt when the task needs the harness's tools** (web search, image generation),
  and add only the task's instructions.
- **Isolate the run in either case**: an empty temporary workspace, every tool denied that the task does
  not need, and none of the user's MCP servers, skills, plugins or instruction files where the harness
  can leave them out. Report what still leaks as a warning instead of hiding it.
- **Prove the persona took**: put a per-run marker only in the system prompt and reject a reply without
  it, rather than trusting the harness to have applied the prompt.
- **Guard against recursion**: a run must not be able to start the skill that started it, through a
  tool or through a user rule that routes the same task back to the skill.
- **Never switch harness silently.** A different harness is a different provider, account and quota:
  the user chooses it.
