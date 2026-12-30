---
name: domain-research
description: >-
  Answers the questions a design or a choice raises about a domain, a tool, a library or a model, from the
  sources of its authors, and keeps each fact with its source, its date and what it changes. Use before
  designing on something not well known or adopting a new tool or model, and when the user asks for research
  that a choice depends on ("read up on this first", "what do we need to know about X?", "which library
  fits?", "check the license and the terms"). Not for a quick fact, a report that no choice depends on, or
  trying something out (feasibility-trial).
license: MIT
compatibility: Any agent harness with access to files and a way to read web pages.
metadata:
  minimum-model: Sonnet class or above
---

# Domain research

Needs a model of Sonnet class or above. On a less capable model, tell the user before going on.

Answer the questions a piece of work raises, in one file, `research-<topic>.md`, so that each choice rests on a
source someone can open again. A new tool or model gets its documentation read before anything is tried with
it: most first experiments ask what a page already answers.

## The work folder

A piece of work keeps all its documents in one folder, `changes/<name>/` (a short name, lowercase with
hyphens), so that any session can pick it up. Only the files the work needs exist, and each fact lives in
one of them. What holds beyond the piece of work goes to `docs/` when it is closed (**What lasts**, below);
`drafts/` is only for loose texts that are not ready yet.

| File | Holds | Written by |
|---|---|---|
| `status.md` | the state of the work and what to read | whoever is working on it |
| `overview.md`, `component-<name>.md` | the design | `solution-shaping` |
| `decisions.md` | what was decided, discarded and left open | `maieutic` |
| `research-<topic>.md`, `trial-<doubt>.md` | facts with their source; the outcome of a trial | whoever looked or tried |
| `mockup/` | the screens to approve, one image for each state | `ui-mockup` |
| `plan.md` | the increments and their tasks | `work-plan` |
| `progress.md` | one line per finished task | `work-execution` |

`status.md` starts with these four lines, in this form, because other tools read them:

```text
# <Title>
State: in design | approved | in progress | closed | abandoned
**Now**: <the step under way>; next: <the one after it>
Read: overview.md, decisions.md, plan.md
```

`approved` means that the user approved the design; the plan has its own `Approved:` line. Abandoned work gives
the reason on the **Now** line.

- **Where it goes**: always `<place>/changes/<name>/`, where `<place>` is the one the project's instruction files
  give to working documents. If they name `drafts/`, the folder is `drafts/changes/<name>/`, never
  `drafts/<name>/`: the `changes/` level is how other sessions and tools find it. If the place they name is
  itself a `changes/` or a `work/` folder, add no level: `<place>/<name>/`. With no place given, propose
  `changes/` in the root of the project, once, and record the answer in the instruction file.
- **Exceptions**: with a specification framework (OpenSpec, Spec Kit) it is the folder of its change, holding
  only the files it admits. When the project keeps such documents out of git, it is the ignored folder it names
  for them; with none, the session's temporary folder, telling the user that it can be lost and that other
  sessions do not see it.
- **What lasts**: a decision or a fact that will still matter when this work is over gets a mark at the end of its
  line (in a table, of its last cell), `Lasts -> docs/<area>.md`, naming the file where the project keeps, or would
  keep, that subject. It is for how the product behaves, the facts of its domain and the decisions hard to
  reverse: most lines have none. `done` collects the marks when the work is closed.
- `changes/archive/<YYYY-MM>-<name>/` holds finished work, moved there with the user's yes: never resume it or
  edit it.
- **Older folders**, `work/<name>/` and `design-<name>/` (where the decisions may be in `<topic>-decisions.md`):
  go on with one where it is, write the other files of the work into it, and never move it to `changes/`. Its
  archive is the `archive/` folder beside it.

## What this skill writes

`research-<topic>.md` in the work folder, added to the `Read:` line of `status.md`. When no folder is there yet, it
creates one with these two files, `State: in design`. The design and the plan stay as they are: what should
change in them is written in the file and told to the user.

## Steps

1. **Start from what is to be done.** Draw the questions from the functions the work needs, not from the subject.
   Beside each, write the choice it changes; one that changes nothing is dropped.
2. **Look at home first**: the project's decisions, its documents on the domain, earlier research and trials. What
   is already decided is not reopened; if a source contradicts it, say so to the user. In older research, check
   again only the facts that a choice is about to rest on and that change with time (versions, prices, terms), and
   write them in the new file, naming the old one.
3. **Read the official sources.** The authors' documents come before what others say of them; for a
   domain, those of whoever sets its rules: the law, the standard, the body in charge. Open the page:
   the summary a search returns is not a source, and a page another agent reads for you counts only for the
   words it quotes. A page you could not read is listed with the reason, and nothing is attributed to it.
4. **Mark where each fact comes from**: its source, the date you read it and one label.

   | Label | Means |
   |---|---|
   | `read` | it is on a page of the authors or in a document of the project, opened by you or quoted to you word for word |
   | `reported` | somebody else says it: an article, a forum, a search summary |
   | `our trial` | it was measured in this project |
   | `deduced` | you concluded it; so is every fact without a source |
5. **Say what it changes for this work**, beside each fact. A fact with no consequence is taken out.
   One that holds beyond this work gets the mark of **What lasts**, above.
6. **Check the constraints** of each tool, model or data set that is still a candidate: license, terms of use,
   cost, data that leaves the machine. The license is the one on its official page or repository, read before
   anything is downloaded or installed.
7. **Close.** Give every question one of three outcomes: **answered**, **to try** (only a trial can tell:
   `feasibility-trial`) or **to ask** (say whom). An answer that rests only on `reported` or `deduced` facts says so.
   Then write the answer at the top, in at most five lines, and check the file: each fact has its label, source, date
   and consequence, each question its outcome, and the lines at the top claim no more than the facts do. Fix what
   fails and check again.

End with a short message: the answer, what it changes in the work, what is left to try or to ask, what could not
be read, and the path of the file.

## `research-<topic>.md`

```markdown
# Research: reading worn seed labels
2026-03-14. For: the label scanner (overview.md, C2)

**Answer.** ScanKit reads our label format offline, and its license should allow our use (deduced). No page we could
read says how it does on worn labels: that is to try before the design relies on it.

## Questions
| # | Question | Choice it changes | Outcome |
|---|---|---|---|
| Q1 | Does it read Code 128 without a network? | the desk works offline or not | answered: yes (F1) |
| Q2 | Does it read worn labels? | scanner or codes typed by hand | to try |

## Facts
| # | Fact | Label, source, date | What it changes |
|---|---|---|---|
| F1 | Code 128 is decoded on the device | read, <https://scankit.example/docs/formats>, 2026-03-14 | no connection needed at the desk |
| F2 | Our labels are Code 128 | read, decisions.md Q2, 2026-03-14 | F1 covers them. Lasts -> docs/labels.md |

## Constraints
| Candidate | License | Terms, cost | Data that leaves |
|---|---|---|---|
| ScanKit 4.2 | Apache-2.0 (read, its repository, 2026-03-14) | free (read, same page) | none (deduced from F1) |

## Left to try or to ask
- Q2, to try: 20 labels of the oldest drawer.

## Not read
- The vendor's benchmark page asks for a login: no figure on accuracy is taken from it.
```
