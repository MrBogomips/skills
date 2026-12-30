# method-guide: value gate

**Outcome: go, operating procedure.** Approved by the owner on 2026-12-29 as a contract, not as a list of steps: when the guide is shown, what it holds, how it is turned off.

**Sources**: the owner's method for a piece of work (which skill comes when, where the user is asked, what "done" means), written down and approved with the sheets of `work-plan` and `work-execution`.

- V1: the harness can run a hook at the start of a session, and has no text of its own that says which of the user's skills to start from.
- V3: a hook shows the text where the harness has hooks; the skill carries the same text elsewhere.

## The approved contract

| Point | Rule |
|---|---|
| When | at the start, after `/clear`, after a compaction |
| What | the guide, then the open work: name, state and "Now" line |
| Which work | every `changes/<name>/status.md` of the project except `archive/`, and the older `work/<name>/` and `design-*/` folders |
| The head of `status.md` | the title, then the lines `State:` (in design, approved, in progress, closed, abandoned), **Now** and `Read:`, always in this form |
| How much | the guide under 2,500 characters; ten works at most, the most recent, and how many more |
| Turned off in a project | the line `Bogoskills guide: off` in `AGENTS.md` |
| With superpowers enabled | the guide is not shown, and one line says so |
| When the script fails | the session starts all the same, and one line states the problem |
| Other harnesses | this skill, with the same text; a test checks that the two agree |

`tests/test-session-guide.sh` checks each of these points except the first, which is the matcher of `hooks/hooks.json`.

## Still to try

The same requests with and without the guide, including requests where no skill should start.

Seen in one real project on 2026-12-30: the guide reaches the context when superpowers is off in the project's settings,
leaves out the skills not installed, and at "where were we?" the session found the open work and the trial still to do.

The map of the skills (5.6.0), one headless run on Sonnet: asked which skills create `status.md`, which only read it and
what comes after `work-plan`, it started this skill, looked the answer up in the map and gave the right lists.
