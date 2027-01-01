---
name: skill-new
description: The first step of creating any skill, before a line of it is written. Decides by trial, on fresh agents, whether the skill should exist at all, and gets it written thin, with the official authoring tools, when it should; an operating procedure of the user's own is distilled instead of tried. Use whenever the user asks to create, make, add, write, build or scaffold a skill, or to turn a workflow, a repeated prompt or the work just done in the session into one, including when the request is only to write the files, is urgent, or says to skip the tests; also when the user asks whether a skill idea is worth building. Not for checking, fixing or extending an existing skill (skill-check), auditing a collection (skill-audit), READMEs (skill-readme), or writing agents, hooks and commands that belong to no new skill (plugin-dev).
license: MIT
argument-hint: "<the skill idea, in a sentence>"
effort: high
metadata:
  internal: true
  minimum-model: Sonnet class or above
---

# New skill

Needs a model of Sonnet class or above. On a less capable model, tell the user before going on.

Most skill ideas should not become skills: the model already does the job, and a skill that copies it
costs context and maintenance. So the gate comes first and its default outcome is **drop**. Nothing of
the skill is written before a go, unless the user, told what is lost, says to skip the gate.

An **operating procedure** is the exception: how the work must be done is known only to its owner, so
there is nothing to try. It is distilled, and its owner approves it before it is written.

The idea: `$ARGUMENTS`

## Files of this plugin

- The rulebook: `${CLAUDE_PLUGIN_ROOT}/shared/rules/` (its `README.md` lists the files by rule ID). The
  gate is `value.md` (V1–V7); baseline and tests are `testing.md`.
- The official tools and what is lost without them: `${CLAUDE_PLUGIN_ROOT}/shared/official-references.md`.

If `${CLAUDE_PLUGIN_ROOT}` is empty or these files are missing, the skill was installed without its
plugin: say so and stop.

## Steps

1. **The idea.** Restate it in two sentences: the task, who starts it (the human by name, or the model
   on its own judgement) and what comes out. Read `value.md`, and the project's instruction files for
   its own rules: where skills live, where test material goes, what a new skill must update. When they
   give no place for test material, agree one with the user. Then check that the harness has no
   equivalent feature or official skill, and the user no skill or command that already does it (V1,
   V3); if one exists, the outcome is drop, or reshape into a skill that drives it.

   Then say in one line which kind of idea it is, naming the user's rules or sources that decide it, so
   that the user can correct you. It is an **operating procedure** when both hold (`value.md`):
   - it is work of several steps that the user carries out again and again, or has just carried out and
     wants repeated the same way;
   - what is right is set by the user's own rules, sources, order of steps or recipients, and there is
     more of it than a plain request could carry.

   Then follow `references/procedure.md` in place of steps 2 to 7: no baseline, and no question on
   whether the skill is needed. When a skill already carries the procedure out, propose to update that
   one, with the same sheet and replay. Everything else goes on to step 2: a generic capability, and a format or a
   handful of rules that fit in one request, whoever they belong to.
2. **Requests and criterion, before any run.** Write one to three plain requests for the task, in the
   words the user would type, with no hint of the answer; one is enough for a shortcut skill (V4) or a
   user in a hurry. For each, write what counts as a failure, in the four forms of V1: wrong, unstable,
   costly, unstable format. Show both to the user and wait for their agreement: end your turn there.
   Never run first and choose the criterion afterwards, and never take your own judgement for the
   user's agreement because nobody is answering.
3. **Baseline.** Run each request on fresh agents without the skill: three runs in all, two for a
   shortcut skill, spread over the models the skill will run on, and in parallel. Use sessions that
   know nothing of the subject: when the project's instruction files describe it, start them from an
   empty temporary folder outside the project, because a subagent of this session inherits those files;
   remove the folder after the verdict. Record, for each run, what it produced, in the agent's own
   words where it explains a choice, and whether it failed the criterion.
4. **Verdict.** A failure counts when at least two runs of a request show it.
   - **Go**: a failure repeats, the value is durable (V2) and no native mechanism is duplicated (V3).
   - **Reshape**: only a part fails. Narrow the idea to that part, say so, and go back to step 2 for
     the requests the narrowing changes; the runs already made count for the others.
   - **Drop**: anything else. Tell the user what to do instead: the plain request that worked, one line
     in their instruction file, or the native mechanism (a hook, a command). Name it; build it only if
     the user asks.

   Show the runs as a table, then record the outcome where `value.md` says: go and reshape at the top of
   the skill's baseline file, a drop as one line in the register of dropped ideas. After a drop, stop.
5. **Shape, from the failures only.** List what the skill will hold, one line per failure seen;
   whatever the runs did well is left out. When no run failed as wrong for lack of knowledge, the model
   masters the domain: each line steers or stabilizes, and none explains the domain (V7). Set how tightly
   each line constrains from the failure it answers, as V7 maps them. For a format that drifted, a template in `assets/` comes
   first. A script is added only for what must come out the same on every run and a template does not
   hold, or for deterministic code the runs kept rewriting or got wrong (S7); never for what one
   sentence lets the model do with the harness's tools. When a mistake in the output is costly or hard
   to undo, the steps check it, fix and check again before going on (S15). Decide who invokes the skill,
   and its minimum model when the runs differ by model (V6).
6. **Route.** Write the brief (`references/brief.md`), then read the file of each route taken, and no
   other.

   | The skill to write | Route |
   |---|---|
   | Thin: a format or a handful of rules, started by the human | `references/direct.md` |
   | A workflow the model picks on its own, a discipline, or a skill that bundles a script | `references/skill-creator.md` |
   | Needs hooks, agents or commands | `references/plugin-dev.md` for those parts, and one of the two above for the skill |

   When the tool a route needs is not installed, take `references/direct.md`, use the manual methods of
   the T and C rules, and tell the user what is lost (the Recommended tools table).
7. **Runs with the skill.** Repeat the baseline requests with the skill, against the same criterion,
   and add the results to the baseline file, on each model class the skill is meant for, from its
   minimum (V6) up: the most capable must not get explanations it does not need (V7). A skill that does
   not beat its baseline is not finished (T2). A discipline skill, one whose rules an agent tends to dodge, is also run under combined
   pressures (time, work already done, an authority asking to skip the rule): record the agent's
   excuses word for word and answer each one in the skill (T5).
8. **Close.** Run `bogoskills:skill-check` on the result, on the whole plugin when it is a new one (P7),
   and apply what the user approves. Then the
   README (`bogoskills:skill-readme`) and the project's own steps for a new skill. Tell the user to read
   a few real runs after release and see which files the agent opens (T9).

## The gate is not skipped

Asked to create a skill, an agent writes it at once: every baseline run of this skill did, on three
different ideas, and none tried the task without the skill first. Under pressure the gate gets shorter,
never skipped.

| Pressure | Answer |
|---|---|
| The request says only "create" or "write" | Creating starts with the gate. A drop is a result the user can use. |
| The user is in a hurry | One request and three runs in parallel take minutes: say so, and ask for the agreement of step 2. |
| The skill is small | A shortcut skill needs two runs. That is the whole gate. |
| The user calls it "my own procedure" | Step 1 decides, not the name. A commit message or a three-section report fits in one request: gate. |
| A script would make it reliable | Only for what step 5 lists, shown by the runs, or for the calculations and checks of an operating procedure. |
| The user says to skip the tests | Step 1 is done all the same: it costs no runs, and an existing equivalent is a drop whatever the hurry. Then say once what is lost and offer the one-request gate. If they still say skip, or said it and nobody can answer, write the skill thin, record no outcome, and say that `skill-check` will report the missing gate. The sheet of an operating procedure is approved all the same. |
