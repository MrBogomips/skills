# Rules for the value of a skill

Contents: V1 Not native · V2 Durable value · V3 On top of native, not beside it · V4 Thin · V5 Revisited ·
V6 Minimum model and effort are declared · V7 Steer, don't teach.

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

**Operating procedures** pass the gate by their nature. An operating procedure is work of several steps
that its owner carries out again and again, or has just carried out and wants repeated the same way, where what is right is set by the owner's own rules, sources,
order of steps or recipients, and there is more of it than a plain request could carry: a monthly report
with its checks and calculations, the publication of a video with its reviews. No model can know it, so a
baseline fails by construction and shows nothing. Its value is that every run follows the same procedure
and that the procedure changes on purpose. The outcome is recorded as **go, operating procedure**, with
the sources it was distilled from, the approved steps, and who approved them and when, in place of the runs; V1 asks
only that no existing skill or feature already carries it out. A generic capability, or a format that
fits in one request, is not an operating procedure, even when the user calls it their own.

### V1. Not native

Neither the model, asked in one plain request, nor the harness (built-in features, settings, official
skills and plugins) already does the job well. Evidence: the baseline run of rule T1 shows a failure that
repeats, and the official documentation shows no equivalent feature. A skill whose baseline does not fail
is not written; an existing one is a retire candidate. An operating procedure (see above) has no baseline.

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

Official source: skill-creator, docs-skill-best-practices · Checked by: reviewer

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
a request of five to seven meaningful words already conveys needs no skill. In an operating procedure the
owner's choices stay even where the model could do the step unaided: made afresh, they would differ from
run to run.

V4 is about which behaviour belongs in the skill; V7 is about what kind of text carries it.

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

### V7. Steer, don't teach

When the model already masters the skill's domain, the skill steers and stabilizes its behaviour; it
does not teach the domain. Definitions, explanations of concepts, tutorials and the general good
practice of the field are what the model would write itself if asked: they cost context on every run and
change nothing. The skill holds what makes runs agree: the decisions and the criteria for them, the
order of the steps, the constraints and limits, the format of the output, the checks before the end,
and the triggers. The reasons rule S5 asks for stay: they explain an instruction, not the domain.

The domain is mastered when the baseline (rule V1) fails only as unstable, unstable format or costly,
never as wrong for lack of knowledge. Without a baseline, ask of each passage: would a frontier model
write this, unprompted, if asked to explain the subject? If so, cut it. Knowledge the model lacks (the
user's own tools, a project's schemas, an API newer than its training) may stay, in a reference loaded
by the step that needs it (S4, S8).

How tightly to steer follows the failure the baseline showed, and the form of each instruction follows
rule S5:

- unstable outcome, or a wrong choice among valid ones: decision rules and one default with its
  exception (high or medium freedom);
- unstable format: a template, or a few short input/output pairs (medium freedom);
- costly or fragile sequence: a script, or exact steps in a fixed order (low freedom).

On the most capable model the skill runs on, the test is whether it over-explains; on the least capable
(V6), whether it still steers enough.

Official source: docs-skill-best-practices · Checked by: reviewer
