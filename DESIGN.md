# Design principles

What earns a place in this repository.

## The value gate

A skill or plugin is worth adding only when it carries value that frontier models and the harnesses do
not already deliver, and are unlikely to deliver soon: a method, a process, a discipline or an
integration of tools the user owns, never a copy of a capability they already have.

The gate itself is skill-maker's rules V1–V7, in
[`skill-maker/shared/rules/value.md`](skill-maker/shared/rules/value.md): what counts as value, how the
baseline measures it, the three outcomes (go, reshape, drop), shortcut skills, and how a skill declares
its minimum model and effort. That file is the single source, here and in every project that installs
skill-maker; the authoring rules (how a skill is written) live beside it.

## In this repository

- **Run the gate with `/skill-maker:skill-new`** before writing a skill. For a new plugin, and when
  the scope of an existing skill changes, apply the same rules by hand, with the previous version as
  the baseline of a change (rule T2). The gate decides by trial: the task is run on fresh agents
  without the skill, against a failure criterion agreed beforehand, and the default outcome is drop.
- **Go and reshape** are recorded, with the reason, at the top of `tests/scenarios/<skill>/baseline.md`,
  on a line that starts with `Outcome:`. `tests/validate.sh` fails for a skill with no recorded outcome.
  `tests/scenarios/gate-pending.txt` lists the skills written before that check; a name leaves the list
  when its outcome is recorded, and no new skill is added to it.
- **A drop** is recorded in one line in [`tests/scenarios/dropped.md`](tests/scenarios/dropped.md).
- **Revisited** (rule V5): the gate is run again at every official drift (see `AGENTS.md`) and at major
  harness releases.
