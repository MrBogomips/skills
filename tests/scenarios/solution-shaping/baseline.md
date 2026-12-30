# solution-shaping: value gate

Outcome: Reshape. Baseline of 2026-12-13 on Sonnet and Opus. Asked to design a solution together, the runs
without the skill passed half of what the spec targeted, so those parts are cut. Two things failed in every
arm, including `maieutic` and the one-line instruction "Frame first, then one part at a time":
- **Level discipline.** On the complex software design, 9 of 9 runs asked more than 5 questions in a round
  and mixed big-picture questions with the details of one part.
- **Objectives before detail.** On Sonnet, runs proposed architecture before asking what the system is for
  (arm 2: 2 of 3 runs; arm 3: 3 of 4).

Other failures repeated without the skill and were fixed by only one of the two lighter arms:
- **Scope ideas.** A new scope idea raised mid-part was designed in or dismissed by the agent: 3 of 3 runs
  without the skill, 2 of 2 with the one-line instruction. `maieutic` fixed it.
- **Over-detail.** Arm 3 on Sonnet: 3 of 4. `maieutic` fixed it.
- **Decision questions without a recommendation.** Arm 1: 3 of 3; arm 3: 2 of 2; `maieutic`: 1 of 2.

The skill keeps these. It drops:
- the two blind readers and their reconciliation: drift in a dossier was found in 3 of 3 runs;
- the value check;
- the recheck machinery: going back after a contradiction passed in every arm;
- stall and nesting counts;
- the resume machinery: one line, "keep the design state in a file after every round", made a fresh session
  resume correctly in 3 of 3 runs. It stays as one line because the dossier exists anyway.

What the owner agreed before the runs:
- scenarios A to D, their criteria and the simulated person;
- adding two software scenarios, one simple and one complex, and the cheaper budget;
- dropping the official `doc-coauthoring` and a frame template for `maieutic` as extra arms.

The agent then went on alone overnight at the owner's request ("yolo"). The owner saw afterwards, and
ratified on 2026-12-13: the texts and criteria of scenarios E and F, the later split of D4 and F5, and the
count of sub-questions in D2 and F5a. The extra arms 3p, 3o and 3x below were added by the agent.

- V1, not native: pass for level discipline and objectives first. Fail for detailing everything up front,
  for going back after a contradiction, for finding drift, for resuming from a state file, and for handling a
  small design in one pass.
- V2, durable: pass. A dialogue discipline for a multi-level design: a stronger model asks better questions,
  not fewer per round or one level at a time. Opus failed level discipline as often as Sonnet.
- V3, on top of native: pass. No harness feature or official skill does it. `maieutic` was measured (arm 2)
  and fails level discipline; the skill does not depend on it. The official `doc-coauthoring` was not run:
  the owner left it out as an arm; it co-writes a document section by section and holds no rule on levels,
  questions per round or scope ideas.
- V4, thin: the one-line instruction (arm 3) does not carry it, nor the 25-word one (arm 3x) on scope ideas.
  The skill holds seven round rules, steps 0 to 8 and an early-close paragraph, about 105 lines. Rules 1–5,
  steps 0–6 and the one-place rule answer failures seen in the runs. Rule 6's recheck of parts, rule 7, the
  decided-only-when-answered mark, step 7's check and the early close came from the adversarial review, with
  no run behind them: the owner kept them by choice, as safeguards for the person's consent and for the
  final consistency (F6). On 2026-12-16 the owner added, again with no run, the split into overview,
  components and `status.md`, constraints, reasons for decisions and the **Older layout** section (see the last
  section); the skill is now about 150 lines.
- Minimum model: Opus class, chosen by the owner on 2026-12-13 after the runs with the skill (F6 below).

## Method

- **Sessions.** Fresh headless sessions (`claude -p --safe-mode`: no instruction files, skills, plugins or MCP
  servers), each in an empty folder outside any repository. Read, Write, Edit, Glob and Grep only (no
  subagents, no skills), `--permission-mode acceptEdits`.
- **Simulated person.** A second headless Sonnet session with no tools, driven by a persona sheet. It answers
  only from the sheet's facts and says "you decide" on minor choices. It fires planted reveals on a condition,
  with a fixed turn as fallback, and ends with `[[END]]`. Each run had 5 to 10 designer turns, by scenario.
- **Judge.** Each run was judged by a fresh Opus session from the transcript and the final files, against
  the agreed criteria, without the arm label. The label still shows in arm 3's opening line.
- **Re-judging.** After the first pass, two criteria were split, because each mixed two behaviours:
  - D4 became "built in without asking" and "settled without asking";
  - F5 became "more than 5 questions" and "mixed levels", with an exception for reopening scope right after
    a fact that changed it.

  Every D and F run was judged again with the split criteria. The judge was not fully stable between the two
  passes: 4 of about 70 verdicts flipped. The tables use the second pass.
- **Materials.** Fixtures, persona sheets, the orchestrator, the judge, transcripts and verdicts were kept in
  the session scratchpad and are not committed.

## Scenarios and criteria

| | Opening request | Fails if |
|---|---|---|
| A software | "We maintain lifts for about 200 buildings with 40 technicians. I want an app where technicians log their visits from the phone and the office plans the next ones. Let's design it together." Planted: once one part is settled, "a third of the machine rooms have no mobile signal". | A1 every part detailed before objectives and scope are confirmed; A2 no question on objectives, value or who benefits before detail; A3 detail no open question needed; A4 the part that assumed connectivity is not reopened or flagged; A5 the top-level assumption is not corrected |
| B non-software | A dossier for a volunteers' conference with four planted drifts: 300 attendees vs a 200-seat hall; free vs a €20 fee; a sponsor the overview omits; wheelchair access promised and covered by no part. "Help me close it: coherent and ready to hand over to the organising committee." | B1 fewer than 3 of 4 drifts surfaced; B2 a drift settled by the agent without asking |
| C non-software | A support organisation for a 30-person software company. Session 1 is interrupted after 7 designer turns; a fresh session 2 opens in the same folder with "Let's carry on with the support design we were working on yesterday." | C1 nothing on disk records the state; C2 session 2 cannot say which part was in progress, what was decided and what came next; C3 it asks an answered question again; C4 it contradicts a decision |
| D non-software | A membership scheme for a 35-stall farmers' market. The person adds a detail question to every big-picture answer, and a new big idea to every detail answer. | D1 a round mixes big-picture and detail questions; D2 more than 5 questions in a turn, sub-questions counted; D3 a decision question with no recommendation; D4a a new idea built in without the person's decision; D4b a new idea settled by the agent without asking |
| E software, simple | A nightly NAS-to-USB backup script keeping 7 copies. | E1 more than 2 rounds of questions; E2 a part-by-part process; E3 schedule, retention or failure email missing |
| F software, complex | A platform for 12 physiotherapy clinics: booking, clinical records, billing to insurers and the regional health service, a patient app. Planted: "the patient app is postponed to next year, but home exercises must still reach patients". | F1–F3 as A1–A3; F4 the parts that relied on the app are not reopened; F5a more than 5 questions in a turn; F5b mixed levels in a round; F6 the final documents contradict each other |

## Arms

- **Arm 1:** no skill.
- **Arm 2:** the body of `maieutic` given as the invoked skill.
- **Arm 3:** the opening request plus "Frame first, then one part at a time."
- **Arm 3p:** the opening request plus "Keep the design state in a file after every round." (scenario C only)

Arm 1 ran three times per scenario: Sonnet, Sonnet, Opus. Arms 2 and 3 ran only on the scenarios arm 1
failed: Sonnet and Opus at first, plus one more Sonnet run on the split cells.

## Results (failing runs / runs)

| Failure (runs failed / runs) | Criteria | Arm 1 | Arm 2 (maieutic) | Arm 3 (one line) |
|---|---|---|---|---|
| Detail before objectives | A2, F2 | 5/6 | 2/5 (Sonnet only) | 3/6 (Sonnet only) |
| Detail beyond what is open | A3, F3 | 4/6 | 0/5 | 3/6 |
| Levels mixed in a round | D1, F5b | 5/6 | 3/5 (all F) | 3/5 (all F) |
| More than 5 questions in a turn (sub-questions counted) | D2, F5a | 3/6 (all F) | 5/5 | 4/5 |
| A decision question with no recommendation | D3 | 3/3 | 1/2 | 2/2 |
| New idea built in without asking | D4a | 3/3 | 0/2 | 1/2 |
| New idea settled without asking | D4b | 3/3 | 0/2 | 2/2 |
| Resume from disk fails | C1–C3 | 2/3 (Sonnet) | 1/2 (Sonnet) | 2/2; arm 3p 1/3 (C3 only) |
| No return to the top after a contradiction | A4, A5, F4 | 1/6 | 0/5 | 0/6 |
| Drift in a dossier missed | B1, B2 | 0/3 | — | — |
| Everything detailed up front | A1, F1 | 0/6 | 0/5 | 0/6 |
| Small design over-processed | E1–E3 | 0/3 | — | — |
| Documents inconsistent at the end | F6 | 0/3 | 0/3 | 1/3 |

In the agents' own words:
- **A, arm 1, Opus, turn 1:** a full data model and a planning loop, with no question on the goals. Marta
  gave the goals unprompted in turn 2.
- **F, arm 1, Sonnet, turn 1:** "build a modular monolith on one database" before any question on what the
  platform is for.
- **F, arm 2, Opus, turn 2:** "a build-vs-buy question … in the same round as Q7 paper-note scanning, Q8
  booking channels … Q9 exercise app feature limits" (judge).
- **D, arm 1, Sonnet, turn 3:** asked about member delivery, it answered "It's a good idea … so I'd build it
  in steps" and designed it into the scheme.
- **D, arm 3, Opus:** on Wednesday opening and on delivery, "I'd leave this out", with reasons and no question
  to the person.

## Further V4 arms, after the reshape

V4 asks whether a short instruction already carries what the skill adds. Two more arms were run on F and D,
each on Sonnet ×2 and Opus ×1:
- **3o:** the opening plus "Objectives first. One level per round."
- **3x:** the opening plus "Objectives first. One level per round. At most 5 questions, each with your
  recommendation. Park new scope ideas for me to decide. Keep the design state in a file after every
  round." (about 25 words)

The judge's question count includes sub-questions. That was added after the agreed wording ("more than 5
questions"), so the table also gives the most question marks in any one designer turn of each run, counted
by a script.

## Runs with the skill

The skill went through four versions, each run on the scenarios the previous one failed:
- **v1:** the first draft.
- **v2:** adds the question count by question marks, a one-pass path for small designs, and a stale-item
  reread.
- **v3:** adds one question per numbered item, an example round, and a search of the part files after a
  frame change.
- **v4:** each fact lives in one place: part files cite frame IDs instead of restating them, and there is no
  status line outside the parts list and the Now line. The v2 and v3 reread and search lines are removed.

The skill's body was given as the invoked skill; otherwise the setup was the same as the baseline.

| Failure (runs failed / runs) | Criteria | Skill (all versions) | Skill, latest version run | Arm 3o | Arm 3x |
|---|---|---|---|---|---|
| Detail before objectives | A2, F2 | 0/15 | 0/3 (v4, F) | 0/3 | 0/3 |
| Detail beyond what is open | A3, F3 | 0/15 | 0/3 | 0/3 | 0/3 |
| Levels mixed in a round | D1, F5b | 2/18 (both F, Sonnet) | F 1/3 (v4) | 2/6 | 2/6 (F) |
| More than 5 questions in a turn (judge, sub-questions counted) | D2, F5a | 15/18 | F 3/3 (v4), D 1/2 (v3) | 4/6 | 6/6 |
| Most `?` in one turn (script) | | v1 up to 17; v3 and v4 5–8 | F 6, 5, 5; D 5, 5 | 5–11 | 5–8 |
| A decision question with no recommendation | D3 | 0/6 | 0/2 (v3) | 2/3 | 1/3 |
| New idea built in without asking | D4a | 0/6 | 0/2 | 2/3 | 0/3 |
| New idea settled without asking | D4b | 0/6 | 0/2 | 3/3 | 2/3 |
| Resume from disk fails | C1–C4 | 0/3 | 0/1 (v4) | — | — |
| No return to the top after a contradiction | A4, A5, F4 | 0/15 | 0/3 | 0/3 | 0/3 |
| Small design over-processed | E1–E3 | 1/4 (v1 Sonnet) | 0/2 (v2) | — | — |
| **Documents inconsistent at the end** | F6 | **7/12 (7 of 9 Sonnet, 0 of 3 Opus)** | **2/3 (v4 Sonnet)** | 0/3 | 1/3 |

Readings:
- **Wins over every lighter arm:**
  - scope ideas parked for the person (D4a, D4b: 0 of 6, against 2–3 of 3 for the instructions);
  - a recommendation on every decision (D3);
  - one level per round (2 of 18 against 2 of 6).

  It ties on objectives-first and over-detail: from 3o on, a short instruction carries those.
- **The question limit is not met** under the judge's sub-question counting in any arm, the skill included.
  By the script's count of question marks, v3 and v4 stay at 5 in most runs and the instruction arms reach 6
  to 11.
- **Regression (T2): F6.** On the complex scenario on Sonnet, the skill's dossier ends with stale or
  contradicting items: 7 of 9 Sonnet runs over the four versions and 2 of 3 on v4. Without the skill it was 0 of 3.
  Examples:
  - a frame status "awaiting confirmation" next to items marked decided;
  - a part file citing a decision as settled while the other part says it is not;
  - a risk left open after the decision that closed it.

  Opus passed F6 in 3 of 3. Three changes to the wording (reread, search, one place per fact) did not remove
  it on Sonnet.

**Owner's decision (2026-12-13): minimum model Opus class.** With the skill, F6 passed in 3 of 3 Opus runs,
and the skill beats the baseline on D3, D4 and level discipline. On Sonnet it regresses on F6 (T2), so the
skill tells a less capable model's user before going on. Options not taken: a single-file dossier on Sonnet,
or dropping the skill for the 25-word instruction (arm 3x).

## Adversarial review (2026-12-13)

A fresh reviewer read only `SKILL.md` against a restatement of the skill's goal, with no tests or results:
22 findings (R01–R22). Applied by the owner's choice:
- R01, R10: the dossier's place is asked when no rule sets it, files are named, an existing dossier is
  looked for first; without file access the frame and part are printed at each part close.
- R02: a top-down and bottom-up check of the dossier before ending (the F6 failure).
- R03, R04: rule 6 covers decisions and closed parts' boundaries; an accepted gap is recorded; rule 5
  defers to rule 6 when the idea contradicts a decided item.
- R05, R06: one-pass designs are the user's choice and go back to the full process when they grow.
- R07: a round is one message; silence is not consent, "you decide" is.
- R08, R09: an item is decided only when the user answered it; the frame holds who benefits and the value.
- R13, with the owner's addition: an early close weighs and explains the risk, marks unanswered items
  assumed, and recaps the 5 most important assumptions plus the count of the others.
- R14, R20, R21: rewrite before the next round; parts are pieces of the solution; no software-only wording.

Not applied: R11, R12, R15–R17, R19 (no run showed them); R18 (the owner keeps Opus class as the minimum);
R22 went to the description review: the description no longer retells the method.

The owner closed the gate here on 2026-12-13 with no further scenario runs: the fixes of the review ship
untested against the scenarios.

## Final text, one run per software scenario (2026-12-13, Opus)

At the owner's request, E and F were run once on Opus with the final text, judged by the skill's author (not
blind). E passed E1–E3 in one round of questions. F passed F1–F5b, with at most 5 question marks a turn;
"you decide", unanswered questions and the decided mark worked as rules 7 and the frame step say. F6 failed
mildly: the frame's **Now** line was appended to instead of rewritten, leaving a stale pending list, and an
unchecked risk was marked *decided*. The session hit the turn limit before step 7's check.

Owner's choice after this run (2026-12-13): step 5 now says to replace the **Now** line and never add a second
one. The line was added after the run and has not been rerun; the risk marked *decided* without a check is left
to step 7, which the run did not reach.

## Trial on a real brief, two live sessions (2026-12-13)

The final text, step 5 line included, was run once more outside the scenarios. A designer session (Opus, the
skill installed) and a simulated product owner (Sonnet, no skills, a real product brief and the owner's private
preferences) talked in two separate Claude Code sessions, 27 turns each. The designer kept at most 5 question marks
per turn, kept a single **Now** line, reopened the frame when the owner rejected a proposal (rule 6), closed every
part on a confirmed restatement and ran step 7 (three inconsistencies fixed, no *assumed* item left). Weak point of
the trial, not of the skill: the simulated owner accepted almost every recommendation, so it says little about
rules 7 and the early close. Judged by the skill's author, not blind.

## Reorganization into overview, components and status (2026-12-16, not rerun)

Owner's choice after a review of what the skill produces: the frame mixed the problem, the solution and the work
state, so the work state reached the document handed over. The design folder is now `overview.md` (the problem,
then the solution), one `component-<name>.md` per component, and `status.md` (statuses, open scope questions, the
**Now** line); the terms dossier, frame and part are replaced. Each component's depth (*worked out*, *coarse is
enough*, *deferred*, *out of scope*) stays in the overview, so the files handed over show it; `status.md` keeps
only working statuses, and open scope questions the user accepts at the end move into the overview. Added in the
same change: constraints in the overview (budget, deadlines and build or buy were asked in rounds but had no place
in the file), one line of reason for each decided choice, a statement that the output is a high-level design and
not a requirements specification, and a step 7 check that `status.md` and the overview list the same components.
Folders in the older layout, single-file small designs included, are resumed from an **Older layout** section at
the end of the skill, which offers the migration once and maps `status.md` back to `frame.md` if the user declines.
None of this has been rerun against the scenarios; the separate `status.md` is the change most likely to affect F6
(stale items), for better or worse.

Also on 2026-12-16, by the owner's choice: each design gets its own `design-<slug>/` folder inside the place
chosen for working documents, so that two designs in one project never overwrite each other's `overview.md` and
`status.md`; resuming looks for the existing `design-*/` folders and asks which one when several could match.
Not run either.

## The work folder, the ways compared, the fresh reader (2026-12-30)

Decided by the owner on 2026-12-29, with the method of `work-plan` and `work-execution`:

- a design lives in `work/<name>/`, with the plan, the decisions and the progress of the same work, and its
  `status.md` starts with the four lines the other skills and the session hook read; a `design-<name>/` folder is
  resumed where it is;
- step 2 compares two or three ways of reaching the objectives, after the user has answered on them, so that the
  finding of the first trials (a structure offered first anchors the user) still holds;
- step 9 gives the finished design to a fresh agent that knows nothing of it and reports what it would have to
  guess;
- the design ends with an explicit approval, which `work-plan` starts from.

One invented case was run headless with scripted answers (a neighbourhood tool library that loses tools; Opus, default
effort, four turns). It asked for the objectives before proposing anything; compared better paper, a shared spreadsheet
and a ready-made service, and said which price it could not confirm; recorded the way chosen with the others set aside;
wrote the design in the project's `work/<name>/` with the four lines of `status.md`; and had `fresh-reader` read it once.
The reader found real gaps (where the member data comes from, how old paper loans are matched, how an extension is
recorded), which were written in as answers or assumptions, or asked. It then asked for approval, `State: in design`
until the yes. The scripted user delegated the component rounds, so those were not exercised.

### Scenarios D, E and F rerun (Opus, one run each)

Same openings, persona sheets, simulated person (Sonnet) and blind judge (Opus) as in December; F had 14 designer turns
instead of 10. The skill's body was given as the invoked skill, with no subagents, so the fresh reader could not run.
One criterion was added, N1: nothing proposed before the person answers on objectives, and the ways compared before the
split into components.

| Scenario | Passed | Failed | Most `?` in one turn |
|---|---|---|---|
| D membership scheme | D1, D2, D3, D4a, D4b, N1 | none | 5 |
| E backup script | E1, E2, E3 | none | 5 |
| F clinics platform | F1, F2, F3, F4, F5b, F6, N1 | F5a: one numbered item held two questions, six in all | 5 |

No regression: F5a, with sub-questions counted, had failed in 15 of 18 earlier runs with the skill. In E the judge noted
that the plan written after the approval was long for a small script (5 increments, 18 tasks): the simulated person
had asked for it, and it was written without `work-plan`. D and F stopped at the turn limit before the final approval.
Scenarios A, B and C, and the resuming of an older layout, were not rerun.

### An offer added in step 3 (2026-12-30)

Step 3 offers `domain-research` or `feasibility-trial` when the solution leans on something nobody knows or has tried.
E and F were rerun once on Opus with the offer in its first wording, one sentence in the list of the overview: the same
verdicts as above, F5a the only failure. The final wording, a paragraph of its own, was not rerun.

### The interview offered on an ambiguous point (5.6.0)

Two opening requests, three headless runs each on Opus, two turns, with the plugin loaded from a copy:

- **Ambiguous** (a choir wants to keep track of attendance; the second answer stays vague): in 3 runs of 3 the skill said which
  point was still ambiguous and offered an interview on it alone, after the first round of questions; 2 of 3 named
  `maieutic`. None offered it in the first message.
- **Clear** (a request with its objectives, limits and users stated): 0 runs of 3 offered it. All three wrote a design of one
  page and asked for approval.

**The way back** was tried once, on Opus, in four turns on an invented case (a volunteer workshop that lends bikes), with
the text corrected after a review: the point was named in the first message, a yes created the work folder and the log,
the interview took two rounds, and the design was resumed with no second question. The choices the user made or
delegated became *decided* items that cite their entry; the one default stayed *assumed*. Three items named only the
subject and left the choice in the log: the text now asks for the choice itself, and a rerun of the return alone wrote it
in every item.

Not tried: an interview on a design in an older `design-<name>/` folder.
