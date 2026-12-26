# Rules for testing a skill

Contents: T1 Baseline first · T2 Compare with a baseline · T3 Assertions that discriminate · T4 Trigger
tests · T5 Pressure for discipline skills · T6 Small wording tests · T7 Test material stays outside the
skill · T8 Findings cite their evidence · T9 Watch how real runs use the skill.

When skill-creator is installed, use it to run evals and tune descriptions (T2, T4). Without it, follow
the manual method each rule gives.

### T1. Baseline first

Before writing a skill, run its task on a fresh agent without the skill and write down how it fails, in
the agent's own words. Then write the least text that fixes those failures, run again, and close the
loopholes the new run shows. Required for every new skill: the baseline is the evidence of rule V1, which
sets how many runs and what counts as a failure, and a new skill with no recorded outcome is a blocking
finding. For a skill that existed before this rule, a missing baseline is a suggestion. An operating
procedure (see [value.md](value.md)) has no baseline: its recorded outcome names the sources and the
owner's approval instead, and T2 says how it is tested.

Run the baseline where nothing already tells the agent the answer: an empty folder outside the project,
when the project's instruction files describe the gate or the skill's subject.

Manual method: fresh agents with the task alone, then with the task and the skill; record the outputs
side by side.

Differs from skill-creator, whose baseline is an optional comparison made after the draft. Differs from
docs-skill-best-practices, which asks for at least three distinct evaluations: the baseline repeats the
same request instead, because a repeated run is what shows instability (V1). Distinct scenarios belong in
the runs with the skill (T2).

Official source: skill-creator, docs-skill-best-practices · Checked by: reviewer

### T2. Compare with a baseline

Judge a skill by comparing runs with it against runs without it: no skill for a new skill, the previous
version for a change. A skill that does not beat its baseline is not finished. Run the comparison on each
model class the skill is meant for, from its declared minimum (V6) up: on the weakest, check that it
still steers enough; on the strongest, that it does not over-explain (V7).

When the output is a matter of taste (style, tone, the quality of prose), the comparison is a person's
judgement of paired outputs, with and without the skill, and not a set of assertions. Whatever can still
be measured is measured: the structure and the format of the output (rule V1).

An operating procedure is compared with its own past: a fresh agent replays a past case with the skill,
without seeing the result delivered then and stopping before anything is published, sent or paid, and the
two results are compared. The replay is recorded next to the outcome and repeated at every change of the
procedure. Without a past case the first real use is the test. Until a case other than the ones the
procedure was distilled from has been run, the record says "not yet tried on a second case", which is a
suggestion and not an error.

In Claude Code (v2.1.269 or later), `claude plugin eval <plugin> --ablation with-without` runs a plugin's
eval cases with and without it and reports the difference.

Official source: skill-creator, docs-plugin-evals, docs-skill-best-practices · Checked by: reviewer

### T3. Assertions that discriminate

Write checks that can be judged objectively, and drop those that pass with and without the skill: they
measure nothing. Script the checks a script can make. A skill whose output is a matter of taste has no
such checks for its quality (see T2): do not invent them.

Official source: skill-creator · Checked by: reviewer

### T4. Trigger tests

Test the description with realistic requests that should trigger the skill and near misses that should
not. Use substantive tasks: a one-step request is answered directly whatever the description says. Run
each request several times and keep some back to check that tuning did not overfit.

Manual method: a list of about ten requests of each kind, run in fresh sessions, with the result noted
for each.

Official source: skill-creator · Checked by: reviewer

### T5. Pressure for discipline skills

Test a discipline skill under combined pressures (time, effort already spent, an authority asking to skip
the rule, fatigue) and record the excuses the agent gives, word for word. Each excuse gets an answer in
the skill.

Checked by: reviewer

### T6. Small wording tests

To compare two wordings, run each at least five times as single requests against a control with no
guidance, and read every output that a check flags.

Checked by: reviewer

### T7. Test material stays outside the skill

Tests, scenarios, eval workspaces and notes on how the skill was made never live inside the skill
directory. Installers ship that directory, and an agent may read those files as instructions.

Differs from skill-creator, which saves its eval cases in `evals/` inside the skill and removes them
only when it packages the skill: a plugin or the `skills` CLI installs the folder as it is. Give
skill-creator a workspace outside the skill, and move the eval cases to the project's test material
when the run ends.

Official source: skill-creator · Checked by: validator (see P6)

### T8. Findings cite their evidence

Every finding about a skill cites `path:line`. A finding without a citation is dropped.

Checked by: reviewer

### T9. Watch how real runs use the skill

Tests show what a skill does with the requests you wrote; real use shows how agents move through its
files. After a release, read the transcripts of a few real runs and look at which files the agent opens
and in what order:

- a bundled file no run opens: its pointer is missing or unclear, or the file is not needed;
- a reference every run opens: it may belong in `SKILL.md`;
- files opened in an unexpected order, or a pointer the agent does not follow: the structure or the
  pointer needs work.

Change the skill on what the runs show, not on guesses. A file that no step points to is already an S4
finding, without any run. In Claude Code, `/skill-doctor` gives how often each skill is used (V5).

Official source: docs-skill-best-practices · Checked by: reviewer (only from transcripts or usage data
given in the prompt)
