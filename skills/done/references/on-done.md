# On-done treatments

Run them only after the gate, in this order; skip what does not apply. Each one is one line of the report's
*Actions*. A treatment that fails is reported with its error: never retry with a stronger command.

The `On Done` section of the `DoD.md` changes them. Lines with a defined meaning; other sentences are
instructions, within the skill's safety rules:

| Line | Effect |
|---|---|
| `Delete without asking: <patterns>` | matching untracked files are deleted without a yes |
| `Merge approved pull requests: yes[, <method>]` | an approved, ready pull request is merged without a yes |
| `Never touch: <things>` | no treatment touches the named branches, files or directories |
| `Run: <command>` | runs after the default treatments, from the repository root |
| `Do not <default treatment>` | switches it off, e.g. "Do not delete remote branches" |

Collect every yes the treatments need into **one** question at the end of the report; run the confirmed ones
after the answer and report them then.

## 1. Temporary files

Candidates: files the session created as drafts, scratch or intermediate output (inside or outside the
repository), and untracked files matching a `Delete without asking` pattern. Never:
tracked files, anything under `Never touch`, files neither created by the session nor matched by a pattern.

Pattern matches and the session's own scratch go without asking. Other files need a yes. Something the user may
still want (a plan, a design, notes) is offered for keeping, not deleting.

## 2. Merge an approved pull request

Condition: `pr_ready: yes` and `pr_review: APPROVED`. Authorized by the `DoD.md`: `gh pr merge <n>` with the
method it names. Otherwise it needs a yes.

## 3. Close the merged branch

Condition: the topic branch is listed under `merged_branches`. One call, no confirmation:

```bash
bash <skill-dir>/scripts/dod_check.sh --finish <topic>
```

It switches to the integration branch, pulls with `--ff-only`, deletes the branch locally (`-d`, or `-D` only
when a merged pull request has its exact tip) and on the remote (only when the remote tip is the one just
deleted), prunes, then prints a fresh snapshot. Report its `finish_step` lines. A `FAILED` or a remote branch
`SKIPPED` because its tip moved needs the user: never resolve it with a stronger command.

Never for a branch under `Never touch`.

## 4. Other merged branches

Branches under `merged_branches` that are not this session's: list them in the final question.

## 5. Work folder

Condition: the session's work has a folder of its own, `work/<name>/` or an older `design-<name>/`, and one of
these holds:

- it has a `plan.md`, every increment is delivered, the work is merged (or accepted, where nothing is merged)
  and the **Now** line awaits no trial of the user;
- it has no plan, and the user said that its documents were the whole deliverable;
- the user abandoned it.

Otherwise the folder stays where it is: `SKIPPED`, naming what is left (the next increment, the awaited trial, a
design not built yet). A folder ready to be archived is something that can still change: the verdict is DONE,
not "closable", until it is archived or the user says no.

1. Read the folder and list what should outlive it: facts about the domain that belong in the project's
   documentation, decisions that are hard to reverse and deserve an ADR, open points for the issues or the
   roadmap. Name each with the place it would go to.
2. Ask, in the final question, for one yes that covers the list, the move and how it reaches the integration
   branch by the project's rules: a commit there, or a branch with a pull request.
   A yes to archiving that is already in the request covers the move, not the list: when the list is not empty,
   show it and ask about it before anything moves; when it is empty, say so and go on.
3. After the yes: copy what was agreed; set `State: closed`, or `State: abandoned` with the reason on the
   **Now** line; move the whole folder to `archive/<YYYY-MM>-<name>/` beside it (for `work/<name>/`, that is
   `work/archive/`), never over an existing one; commit only these files.
4. Report again the verdict, this action, the banner and the session title. "Closable" needs the archive to be
   on the integration branch, and pushed when there is a remote.

An archived folder is never edited or resumed: work that starts again gets a new folder that names the old one.
A folder that git does not track is moved in the same way, with no commit. When it would be lost with its
worktree or its temporary directory, say so and ask where to keep it: the ignored folder of the main checkout, or
nowhere, which deletes it and is said in those words.

## 6. Project commands

The `Run:` lines and the other instructions of `On Done`, in file order, from the repository root.

## 7. Session title

Only for **DONE, closable**: prefix the current title with `DONE-`.

- The current title is the one the user set (`/rename`, "The user named this session …") or the one set by a
  marker earlier in the session, verbatim. Unknown: say so; never write a placeholder.
- Set it with the harness's tool, or the mechanism the instructions in effect describe (for example a marker
  line a hook reads): then it is `PENDING` until it applies, and the report says when.
- Otherwise print `/rename DONE-<real title>` as the last line: `PENDING`.

## 8. Handoff

Only when residual work exists: offer one in the final question (with the `handoff` skill when installed).
