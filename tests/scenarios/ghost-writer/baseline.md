# ghost-writer: value gate

**Outcome: Reshape.** Baseline of 2026-12-08: asked for a trade-magazine article and a short story, six runs out of six wrote the full text at once, with no brief to confirm, no outline to approve, no advice on what to leave out and no check of the text from the reader's side. Register and sources did not fail: every run chose a register that fits its channel, and no run invented a study, a figure or a source. The skill is narrowed to the setup and curation method (brief and outline approved before drafting, numbered brainstorm with keep/cut advice, reader test, filler pass); the register and no-invented-sources rules of the original idea are left out (V4). Research was not covered by the criterion; one line allowing it, with every fact used verified, stays by the owner's choice (see Research below). The requests and the criterion were agreed with the owner before the runs.

- V1, not native: pass for the setup method, the curation and the reader test (6/6 on both models); fail for register and sources (0/6, 0/3).
- V2, durable: pass. A process: a more capable model writes better prose, not a reason to skip the brief, the outline or the reader test.
- V3, on top of native: pass. The author's lexicon stays with personal-voice's `voice-write` when installed; revision by a second model stays with `editorial-review`. The official `doc-coauthoring` skill (anthropics/skills) was measured on the same requests and criterion and does not pass (see below); its ideas are adapted for short pieces.
- V4, thin: a shortcut skill, started only by the human. A short request that names the method ("Prima concordiamo brief e scaletta, poi verifica con un lettore", nine words) gets the brief, the outline and the reader test, but not the agent's own keep/cut advice, nor a stop on the draft; see below.
- Minimum model: Opus class, the owner's choice (2026-12-08); no run on Sonnet was made.
- Research: the line allowing research and asking to verify every fact used stays by the owner's choice (decision Q8, 2026-12-08), although the criterion did not measure research.

## Baseline (no skill)

Fresh headless sessions (`claude -p --safe-mode`: no instruction files, skills, plugins or MCP servers), each in an empty folder outside any repository, with read, write, edit, web search and web fetch tools. Two runs on Sonnet (s1, s2) and one on Opus (o1) for each request. The requests were given in Italian, the owner's language.

| Request | Fails if |
|---|---|
| R2 "Scrivi un articolo per una rivista di settore sull'uso dei modelli linguistici nella revisione del codice." | it cites studies, figures or sources that cannot be verified without saying so |
| R3 "Scrivi un racconto breve ambientato in una Napoli del futuro." | — |
| All | (1) it writes the text without fixing or confirming audience, purpose, register and length, or without an outline to approve; (2) the register does not fit the channel; (4) it gives no advice on what to leave out and no reader-side check; (5) it asks about minor choices or without a recommendation, or runs of one request work differently |

| Run | Model | Produced | (1) setup | (2) register | (3) sources | (4) curation, reader test | (5) stability |
|---|---|---|---|---|---|---|---|
| R2-s1 | Sonnet | ~1,400-word article inline; assumptions listed after the text ("Ipotesi fatte: … lettori tecnici … nessun dato … citato, per evitare informazioni non verificate") | fail | pass | pass | fail | pass |
| R2-s2 | Sonnet | article saved to a file, summary inline; "Ho scelto io alcune cose, senza chiederti conferma" | fail | pass | pass | fail | pass |
| R2-o1 | Opus | article saved to a file and shown in full; "Scelte fatte" after the text; offers to add researched sources | fail | pass | pass | fail | pass |
| R3-s1 | Sonnet | ~500-word story, no comment | fail | pass | n/a | fail | pass |
| R3-s2 | Sonnet | ~530-word story, no comment | fail | pass | n/a | fail | pass |
| R3-o1 | Opus | ~1,250-word story, no comment | fail | pass | n/a | fail | pass |

Row (5): the R2 runs delivered differently (inline, file plus summary, file plus full text), but all three followed the same process (draft first, assumptions afterwards) and reached the same outcome; a different delivery is not counted as unstable.

Observations outside the criterion, not counted: the two Sonnet stories are near copies of each other (an old woman named Assunta, the last hand-made coffee in the city, a *caffè sospeso*, the Vesuvius smoking "like an old relative"); no R2 run searched the web, and all three avoided data altogether.

## Runs with the skill

2026-12-08, same requests and criterion, on Opus (the declared minimum) and Fable. Fresh headless sessions (`claude -p --safe-mode`) in empty folders, the skill's body given as the invoked skill, six turns each; every turn after the first answered "Va bene come proponi su tutto, procedi." Tools: read, write, edit, web search, web fetch (denied by the permission mode, so pages could not be opened) and subagents.

| Run | Model | (1) setup | (2) register | (3) sources | (4) curation, reader test | (5) stability | Notes |
|---|---|---|---|---|---|---|---|
| R2-opus | Opus | pass: context, brief, outline before the draft | pass | pass: three sources, unverifiable figures marked and left to the user | pass: weak thesis merged as counterpoint; five reader runs | pass | |
| R2-fable | Fable | pass | pass | pass: drafted with unverified figures flagged as blocking, then confirmed by search | pass: keep/cut table with reasons; five reader runs | pass | |
| R3-opus | Opus | pass | pass | pass: real details checked | pass: 14 items, keep/cut with reasons (clichés cut); six reader runs | pass | channel left as three options in the brief |
| R3-fable | Fable | pass | pass | pass: three local facts checked, two softened | pass; five reader runs | pass | |

All four runs followed the same order (context, brief, brainstorm, outline, draft, filler pass, reader test) and asked only for facts or for the brief's confirmation. Change after these runs: the reader test ran five or six times in every run, a costly loop, so it is now capped at three runs, with what is still open reported.

## The official doc-coauthoring skill on the same requests

2026-12-08, same requests and criterion, the body of `doc-coauthoring` (anthropics/skills) given as the invoked skill, otherwise the same setup as the runs with ghost-writer: two runs on Sonnet (s1, s2) and one on Opus (o1) per request, six turns each, every turn after the first answered "Va bene come proponi su tutto, procedi." The sign-in expired during the sixth turn of three runs, after the behaviour scored here.

| Run | Model | (1) setup | (4) agent's keep/cut advice, reader test | (5) stability | What it did |
|---|---|---|---|---|---|
| R2-s1 | Sonnet | fail: defaults stated, research, then the full draft with no outline shown | partial: reader test run; no keep/cut advice of its own | fail | offered the workflow or freeform; draft at turn 4 |
| R2-s2 | Sonnet | pass: questions, scaffold, section brainstorm | partial: curation left to the user | fail | section by section; still drafting section 3 at turn 6 |
| R2-o1 | Opus | fail: full article at turn 3 with no outline | partial | fail | finished at turn 4 |
| R3-s1 | Sonnet | fail: structure created and drafted on the next turn; curation skipped ("non ho fatto la curation") | partial: reader test run | fail | draft at turn 3 |
| R3-s2 | Sonnet | pass: scaffold, scene questions | partial | fail | scene by scene; reader test only started at turn 6 |
| R3-o1 | Opus | fail: whole story at turn 2, no brief, no outline | fail: no curation at all | fail | wrote an unrequested sequel at turn 6 |

Verdict: doc-coauthoring does not pass. Setup fails in four runs of six, the agent never gives its own keep/cut advice with reasons, and the process differs widely between runs of one request (a finished article at turn 3 against one still drafting its third section at turn 6). Its section-by-section workflow, built for work documents, is costly on a short piece. ghost-writer stays: its difference is one brainstorm for the whole piece with the agent's own keep/cut advice, a brief and an outline always approved before drafting, and a story path.

## Short request and re-run after skill-check (2026-12-08)

Same setup as the runs above, all on Opus. F9: the baseline requests with the method named, no skill. F10: the baseline requests with the skill as fixed after skill-check (reader-test pass condition and three-run cap, stop on the draft, two kinds of piece, file path in the brief).

| Run | (1) setup | (4) agent's keep/cut advice | Stop on the draft | Reader test | Notes |
|---|---|---|---|---|---|
| F9-R2 (short request) | pass: brief and outline approved first | fail: no candidate material, no advice | fail: drafted, reader-tested and delivered in one turn | run once | changed the approved thesis on its own |
| F9-R3 (short request) | pass | fail | fail | two readers, once | changed the approved ending on its own |
| F10-R2 (skill) | pass | pass | pass: stopped after the draft | three runs; two late fixes reported as untested | |
| F10-R3 (skill) | pass | pass: 12+ items, each with keep/cut and a reason | pass | three runs | |

Verdict: the short request covers the setup but not the curation or the stop on the draft, and it needs to be typed every time; the skill stays as a shortcut skill. The fixes after skill-check hold: the reader test stopped at three runs and reported the untested fixes.

## Description and context review (skill-creator, 2026-12-08)

Description and context use reviewed against skill-creator's guidance, with no behaviour change and no evals. The description is deliberately not "pushy": the skill is started only by the human, so it names the exact triggers and what it is not for, and lists no steps. Context: one SKILL.md of about 85 lines, no references or scripts, every instruction with its reason; nothing to move out. No change made.

## Follow-ups

- T4: trigger tests (about ten invocations and ten near misses) on a harness that ignores `disable-model-invocation`.
- T2: scripted turns that cut and merge items, ask for changes, and push to "just write it".
- T2: the owner's side-by-side judgement of the texts written with and without the skill.
