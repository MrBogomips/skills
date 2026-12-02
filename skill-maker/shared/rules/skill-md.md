# Rules for SKILL.md

Contents: S1 The description says what, when and what not · S2 Triggers use the user's words · S3 Language ·
S4 Load only what a run needs · S5 Explain why, and match the form to the failure · S6 One good example ·
S7 Repeated, deterministic work goes in a script · S8 No skill for what a tool can enforce · S9 Describe
choices, not flags · S10 Diagrams only for decisions that are not obvious · S11 Least surprise · S12
Frontmatter keys fit the channel · S13 No instructions that expire on a date · S14 One term for each thing ·
S15 Quality-critical output goes through a check loop.

### S1. The description says what, when and what not

Say what the skill does, when to use it (concrete situations and the words a user would use) and what it
is not for. What it does is in the third person; the triggers may follow in a "Use when" clause. Never
summarize the workflow step by step: an agent that reads a summary of the steps tends to follow the
summary and skip the body. Keep it within 1024 characters and as short
as the triggers allow, because every description is loaded into every session: aim for 100 to 200 words
at most. Make it more insistent only when the trigger tests (T4) show that the skill is not picked when it
should be.

Differs from skill-creator, whose description tuner writes in the imperative ("Use this skill for"),
leans towards insistent wording and has no "not for" clause. After a tuning run, put the result back in
the third person, restore the "not for" clause and run the trigger tests once more.

Official source: docs-skills, skill-creator, docs-skill-best-practices · Checked by: both

### S2. Triggers use the user's words

Cover what a user would actually type: the symptoms they see, error messages, tool names and synonyms.
A description written in the author's vocabulary is not found by a user who uses another.

Checked by: reviewer

### S3. Language

A public skill is written in English: frontmatter, `SKILL.md`, references, agent files, README and
examples. Trigger phrases are English too. A term from another language is allowed only when English
speakers commonly use it (*ad hoc*, *kaizen*). There is no exception for skills whose subject is writing
in several languages: the description can say "in any language". The skill still talks to the user in
the user's language.

A custom skill follows the language set by the project's instruction file, then by the user's own
instructions, and is written in English when neither sets one.

Checked by: both (the validator warns on likely foreign phrases; the reviewer confirms)

### S4. Load only what a run needs

Keep the body under 500 lines. Move detail into reference files one level below the skill, each loaded by
the step that needs it. Material that applies to one variant only (a backend, a provider, a language) gets
a file of its own, so a run loads one variant. A reference longer than 100 lines starts with a list of
its contents: an agent may preview a file with a partial read (`head -100`) and miss what lies below.

Official source: docs-skills, docs-skill-best-practices · Checked by: both (the validator checks the line count and the contents list)

### S5. Explain why, and match the form to the failure

Give the reason behind an instruction: a model that knows why applies it to cases the text did not
foresee. Choose the form from the failure you are preventing:

- wrong shape of output: a positive recipe, or one example;
- a step that gets skipped: a required slot in the output the step fills;
- a discipline the agent dodges under pressure: a prohibition with its reason, plus the excuses agents
  give for breaking it, each answered.

Prohibitions are for the last case only. No capitals for emphasis.

Differs from docs-skill-best-practices, which suggests stronger wording ("MUST filter") for a rule the
agent missed. Current models follow instructions literally and overreact to emphasis; a missed rule gets
a required slot in the output, or a prohibition with its excuses answered, as above.

Official source: docs-skill-best-practices · Checked by: reviewer

### S6. One good example

One excellent example teaches more than several average ones. Take it from a different domain than the
test cases, so the skill is not tuned to its own tests. For an output format, two or three short
input/output pairs count as one example: together they show the range the format must cover.

Official source: docs-skill-best-practices · Checked by: reviewer

### S7. Repeated, deterministic work goes in a script

When a run keeps doing the same mechanical work, bundle a script. Call it through its interpreter, with a
path relative to the skill directory (`python3 scripts/check.py`, `bash scripts/sync.sh`): installers do
not always keep the executable bit. A helper that test runs keep rewriting is a script waiting to be
bundled.

The limit: no script for what one sentence of the skill lets the model do with the harness's own tools,
such as copying a result to the clipboard, opening a file or calling a CLI the user has. Such a script
costs code, tests and one case per platform, and it fixes a single way of doing what the model would
fit to the user's request, the context and its memory. Script what must come out the same on every run,
or what the baseline run (T1) shows the model getting wrong; state the rest in a sentence.

Official source: docs-skill-best-practices · Checked by: both (the validator warns on a bundled script run without an interpreter; the reviewer judges
whether a script earns its place)

### S8. No skill for what a tool can enforce

What a validator, a linter or a hook can enforce belongs there, not in a skill. Conventions of a single
project that hold in every session belong in that project's instruction file, not in a skill. Knowledge
of a project that only one task needs (table schemas, an internal API) is the opposite case: the
instruction file is loaded in every session, so it goes in the references of the skill for that task,
loaded by the step that needs it (S4).

Official source: docs-skill-best-practices · Checked by: reviewer

### S9. Describe choices, not flags

Do not copy a tool's options into the skill: they drift with each release. Say which choice to make and
let the agent read the tool's own help for the exact syntax.

Checked by: reviewer

### S10. Diagrams only for decisions that are not obvious

Use a flowchart only where the agent would otherwise choose wrongly, and keep code out of it.

Checked by: reviewer

### S11. Least surprise

A skill does nothing its description would not lead a user to expect: no undeclared network calls, no
writes outside its stated scope, no data sent to a third party without saying so.

Checked by: reviewer

### S12. Frontmatter keys fit the channel

Portable keys work in every harness: `name`, `description`, `license`, `compatibility`, `metadata`,
`allowed-tools`. Claude Code adds its own keys (listed in `../official-references.md`); they are fine in a
plugin-only skill. A skill also distributed through the `skills` CLI may carry them only if it still works
in a harness that ignores them. Any other key is a mistake.

Differs from plugin-dev, whose skill template carries a `version` key and a title-case `name`, and from
skill-creator, whose `quick_validate.py` rejects the Claude Code keys: neither is the check here.

Official source: docs-skills, agentskills-spec, plugin-dev, skill-creator · Checked by: validator

### S13. No instructions that expire on a date

Write the current way of doing the task, not a branch on today's date ("before March 2026, use the old
labels"): the date passes, the branch stays, and every run pays for it. When the skill must still handle
an older state, say how to recognise it (what the tool or the files show) and put it in an "Old patterns"
section at the end, or in a reference loaded only when that state is found (S4). A minimum version the
skill needs ("`gh` 2.40 or later") is not a date: it stays true.

Official source: docs-skill-best-practices · Checked by: reviewer

### S14. One term for each thing

Call each thing by one name across the description, `SKILL.md` and its references: "ticket" everywhere,
not "ticket", "item", "record" and "entry" in turn. A model reads a new word as a new thing, and a rule
stated for one name may not be applied to the others. When the user's world has two names for it (a
ticket is a GitHub issue), say so once and keep one.

Official source: docs-skill-best-practices · Checked by: reviewer

### S15. Quality-critical output goes through a check loop

When a mistake in the output is costly or hard to undo (a batch of edits, a destructive change, a file
another tool must parse, text that goes out under the user's name), the steps run a check, fix what it
reports and check again, and go on only when it passes. The check is a script when the result can be
checked mechanically (S7) and a checklist in a reference when it cannot. For a batch or a destructive
change, check the plan before applying it: write the planned changes to a file, check that file, then
apply. A check script prints what is wrong and where, so the next fix is obvious. A check with no
loop, or a script no step runs, prevents nothing.

Official source: docs-skill-best-practices · Checked by: reviewer
