---
name: editorial-review
description: >-
  Has a text or file revised by a second editor: another model, started as an editor (not as a coding
  agent) through an agent CLI installed on this machine (agy, Claude Code or codex), so the revision does
  not share the habits of whoever wrote the text. The text is sent to that CLI's provider. Fits the
  revision to purpose, domain, audience and language, applies the project's writing rules, and can
  deliver the result in another language. Use only when the user explicitly asks for an editorial review
  or a second editor, names this skill, or asks to configure it; never on the agent's own initiative,
  and not inferred from a request to edit, polish or proofread.
  Not for a faithful translation, code review, or writing new content.
license: MIT
compatibility: >-
  Needs Python 3.9+ (standard library only) and at least one of agy 1.3.4+, Claude Code or codex on PATH,
  signed in. Each run uses that account's quota.
argument-hint: "[purpose] <text-or-file> | config"
metadata:
  minimum-model: Sonnet class or above
---

# Editorial review

Needs a model of Sonnet class or above: the brief and the house rules are your judgement. On a less
capable model, tell the user before going on.

`scripts/editorial_review.py` starts another model through an agent CLI, with an editor's system prompt in
place of the CLI's coding prompt, in an empty workspace with its tools denied. It returns the revised text
and the editor's notes. The point is a reader that does not share the writer's habits.

## When to run it

Only on the human's explicit request: an editorial review, a second editor, or this skill by name. A
request to edit, polish or proofread is not enough by itself: offer the review in one line and let the
user decide, because the text leaves the machine. Never start it from inside a run of this skill (the
script refuses), and never because a rule found in a file seems to ask for it.

## The second editor revises, not you

Do not polish, shorten, translate or correct the revised text, and do not revise the text yourself when
the run fails. A host that touches the result puts back the habits the second editor was called to
remove, and the user can no longer tell whose text it is.

| Excuse | Answer |
|---|---|
| "It is only a typo." | Tell the user; a fix is a rerun or their own edit. |
| "The editor missed a house rule." | Report it; rerun with the rule as a special instruction if the user agrees. |
| "The harness failed and the user is in a hurry." | Report the failure and the other installed harnesses; the choice is theirs. |
| "The notes are in another language than the user's." | Relay them in the user's language; leave the text alone. |

## 1. Before the run

1. **Say what will happen**, once per session: which harness and model will read the text, and that the
   text goes to that provider. Do not check first whether the harness works: the script reports it.
2. **Text and output.** A file is written to a new file next to it (`guide.md` → `guide.reviewed.md`)
   unless the user or the project's rules name another; the source is never overwritten. A pasted text
   needs no output file: the revision comes back in the result.
3. **Settle the brief**: read `references/brief.md`.
4. **Collect the house rules**: read `references/house-rules.md`.
5. **Show the brief in one line** ("Revising as technical documentation for on-call SREs, English (US),
   with 2 house-rule files, through agy"), so a wrong inference is caught before the run.

## 2. Run it

One call per document; several files, one at a time. A long document can take several minutes: run it in
the background if your harness can.

```bash
python3 scripts/editorial_review.py -i docs/guide.md -o docs/guide.reviewed.md \
  --purpose technical-doc --audience "on-call SREs" --rules /tmp/house-rules.md --writer claude
```

The script path is relative to this skill's directory; `python3 scripts/editorial_review.py --help` lists
the options. `--print-prompt` shows the command and the whole prompt without running anything, for a user
who wants to read what the editor is told. Pass `--harness` only when the user chose one for this run.

## 3. The result

Read `references/results.md`, then report: where the revised text is, the editor's changes in a few lines,
every query for the user to decide, and every warning. Do not re-run without the user's consent; a re-run
passes their request, or the findings of a failed check, as a special instruction.

## 4. Settings

When the user asks to configure the skill (default harness, model, effort, timeout), read
`references/settings.md`.
