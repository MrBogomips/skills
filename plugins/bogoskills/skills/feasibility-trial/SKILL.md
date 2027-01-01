---
name: feasibility-trial
description: >-
  Settles with a throwaway experiment whether something a design relies on really works, and records the
  outcome, what changes and what was not proved. Use when a choice rests on
  something nobody has tried, or when the user asks for a spike, a proof of concept, a feasibility check or a
  comparison of candidates on real cases ("will this work?", "try it before we build on it", "which of these
  two models is good enough?"). Not for facts a page can answer (domain-research), testing code that ships, or
  a first version to keep.
license: MIT
compatibility: Any agent harness with access to files and a shell.
metadata:
  minimum-model: Sonnet class or above
---

# Feasibility trial

Needs a model of Sonnet class or above. On a less capable model, tell the user before going on.

Settle one doubt that could sink a design, in one file, `trial-<doubt>.md`. A trial can fail its purpose in two
ways: the bar moves once the results are in, or the cases are easy. The order of the steps is there to prevent
both.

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

`trial-<doubt>.md` in the work folder, added to the `Read:` line of `status.md`. When no folder is there yet, it
creates one with these two files, `State: in design`. The design and the plan stay as they are: what should
change in them is written in the file and told to the user.

## Steps

1. **Write the criterion first.** Before any code runs, write in the file, with the date: the question, the
   threshold (**Passes if**), when to stop trying (**Stops at**: time, money or attempts) and what happens
   otherwise (**If not**). Take them from the plan or the design when they are there, word for word: if a given
   threshold leaves out something that matters, tell the user instead of adding to it. Mark a value that nobody
   gave you as *set here*. From here on these lines do not change. A threshold that proves wrong is told to
   the user, and a new one belongs to a new trial, in a file of its own and on cases not yet seen; the first
   file stays.
2. **Choose hard cases**, at least one of them real and awkward, and write the right answer to each before running
   anything. If all you have is easy cases or cases you wrote yourself, say so in the outcome: they are not enough
   for **holds**.
3. **Put a comparison among the candidates**: what is used today, or the real thing the trial stands in for.
4. **Stay out of the product.** Throwaway code in a temporary folder, copies of the data, one candidate at a
   time. Before downloading anything, check its license and the space it takes. A candidate that sends data off
   the machine or costs money waits for the user's yes: say what goes out and how much it costs.
5. **Measure.** Errors that go **unreported**, a wrong answer given as good, count more than the average: count
   them apart. Report the worst cases and the runs that failed or were repeated, not only the best run.
6. **Have the user judge** only where measures are not enough (a voice, an image, a text). Blind and all in one go:
   one page with the results in mixed order, unnamed, and a place for the vote; which is which stays out of the
   page until the votes are in.
7. **Close** with one outcome:
   - **holds**: the threshold is reached, on hard cases;
   - **does not hold**: it is not reached, by however little. What **If not** says applies;
   - **something else is needed**: the trial could not answer. The threshold is met only on easy cases, or **Stops at**
     came before a result. Name the missing case, measure or access. A result just under the threshold is not this.

   Then say what changes in the design and what the trial does **not** prove. The method may be adjusted until
   **Stops at**, but the cases it was adjusted on no longer count as proof: the outcome is judged on others, and
   without others the first result stands. Check the file against the results, fix what fails and check again: the
   criterion is the one written at the start, and every number comes from a run.
8. **Throw the code away**, even when it works: keep in the file what is needed to repeat the trial (versions,
   settings, cases). Code worth keeping goes through the plan, as a task.

End with a short message: the outcome and the number behind it, the unreported errors, what changes, what is not
proved, and the path of the file.

## `trial-<doubt>.md`

```markdown
# Trial: does the scanner read worn labels?
Criterion written on 2026-03-15, before any run.

- **Question**: can the desk rely on ScanKit for the labels we have?
- **Passes if**: at least 18 of 20 labels are read (plan.md, 1.1).
- **Stops at**: one day, or one round of settings (*set here*).
- **If not**: codes are typed by hand, and task 1.3 changes.

## Cases
20 labels of the oldest drawer, codes copied by hand beforehand; 6 are torn. Comparison: typing the code, as today.

## Results
| Candidate | Right | Refused | Wrong, unreported | Worst case |
|---|---|---|---|---|
| ScanKit 4.2, default settings | 17 of 20 | 2 | 1 | label 14, torn: read as another variety |
| Typed by hand | 20 of 20 | 0 | 0 | 11 seconds for label 14 |

Failed or repeated runs: none.

## Outcome: does not hold
17 of 20 where 18 were needed. One code was read wrong with no warning, which the threshold did not mention.
- **Changes**: the desk types the code, and task 1.3 with it; the scanner leaves the first increment.
- **Not proved**: anything about new labels, or another scanner.
- **To repeat it**: ScanKit 4.2, default settings, labels 1 to 20 of the oldest drawer.
```
