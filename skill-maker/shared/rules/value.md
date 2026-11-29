# Rules for the value of a skill

Whether a skill should exist at all. A skill competes with frontier models and harnesses that improve on
their own: one that copies a capability they already have costs context and maintenance and is quietly
overtaken. A skill therefore distils a method, a process, a discipline or an integration of tools the
user owns, never a capability the model or the harness already has.

These rules are the value gate. `skill-new` runs it before a skill is written; `skill-check` and
`skill-audit` apply it to skills that exist. A repository may add rules of its own (where outcomes are
recorded, what its continuous integration checks); where they differ from these, they win (see the
precedence in [README.md](README.md)).

The gate ends in one of three outcomes. **Go**: the skill is written, holding only the difference the
baseline showed. **Reshape**: the scope or the goal changes, and the gate runs again on the new shape; recorded, it
means that the skill written is narrower than the idea, and says how.
**Drop**: the skill is not written. Go and reshape are recorded, with the reason, at the top of the
skill's baseline file, which lives with the project's test material (rule T7; by default
`tests/scenarios/<skill>/baseline.md`). A drop is recorded in one line (the idea, the date, the models
it was measured on, the reason) in a register next to it, by default `tests/scenarios/dropped.md`: a
drop holds for the models it was measured on, and the line is the evidence that reopens it.

### V1. Not native

Neither the model, asked in one plain request, nor the harness (built-in features, settings, official
skills and plugins) already does the job well. Evidence: the baseline run of rule T1 shows a failure that
repeats, and the official documentation shows no equivalent feature. A skill whose baseline does not fail
is not written; an existing one is a retire candidate.

A baseline run fails in one of four ways, which are the value a skill can add:

- **Wrong**: the result misses what the task needs.
- **Unstable**: runs of the same request differ in structure or outcome. Different wording is not a
  failure.
- **Costly**: the run reaches the result by rewriting the same deterministic work, or by a detour a
  fixed procedure would spare.
- **Unstable format**: a structured output (a report, a table, a file) changes shape between runs.

The measure: the same plain request, in the user's own words, on three fresh agents without the skill
(two for a shortcut skill, rule V4). The failure repeats when at least two runs show it; for the two
unstable forms, when the runs do not share one structure or one outcome. The requests and
what counts as a failure are written down, and agreed with the user, before the runs: a criterion chosen
after reading the results bends to the verdict one hoped for. The default outcome is drop.

Differs from skill-creator, which drafts first, compares with a baseline afterwards and makes testing
optional: it helps write a skill and never asks whether the skill should exist.

Official source: skill-creator · Checked by: reviewer

### V2. Durable value

The value lies in a method, a process, a discipline or an integration, not in a capability gap that
models are closing (knowing current facts, writing better, judging risk). Ask: if the next model were
twice as good, would the skill still be needed?

Checked by: reviewer

### V3. On top of native, not beside it

Where the harness has a mechanism (permission rules, hooks, memory, plan mode, settings, built-in
commands), the skill reads, configures or drives it. It does not build a parallel one.

Checked by: reviewer

### V4. Thin

The skill holds only what the baseline lacks; whatever the model does unaided is cut. A difference that
a request of five to seven meaningful words already conveys needs no skill.

A longer request is the exception: a **shortcut skill** stands for the ten or twenty words a user would
otherwise type every time (a report format, a structure of questions, labels, limits). It is invoked by
the human, by name or by a few exact trigger words that its description names (or, in Claude Code, with
`disable-model-invocation: true`), and its body holds only that standard behaviour. Its baseline: a
plain short request does not produce that behaviour reliably, or it takes the long wording to get it.

Checked by: reviewer

### V5. Revisited

The value is judged again at every change of the official sources (see
[`../official-baseline.json`](../official-baseline.json)) and at major harness releases. A skill that
native features have absorbed, or that is never used for what it costs in context, is a retire
candidate. In Claude Code, `/skill-doctor` (v2.1.252 or later) reports what each skill costs in context
and how often it is used: read it before a retire verdict when it is available. `/doctor prompt-audit`
(v2.1.283 or later) flags skills and instruction files written for older models or pointing to files and
commands that no longer exist.

Official source: docs-skills, docs-memory · Checked by: reviewer

### V6. Minimum model and effort are declared

When a weaker model would not perform the skill well enough, the skill declares the least capable model
that does, and the effort when it matters: `minimum-model` and `minimum-effort` under the portable
`metadata` key, as a capability class rather than a dated model ID (`Sonnet class or above`, `high`);
one line in the README; and a first step in `SKILL.md` that tells the user when the running model is
below the minimum. Claude Code's `model` key does not declare a minimum: it switches the model on every
invocation, and other harnesses ignore it.

Checked by: reviewer
