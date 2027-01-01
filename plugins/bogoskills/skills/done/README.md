---
summary: Checks on evidence whether a work session meets its Definition of Done, tidies up, and archives finished work after bringing what lasts into the documentation.
---

# done

`done` verifies whether a work session is finished, checking each criterion against a command or a file. When the verdict allows, it removes temporary files and merged branches, brings the local integration branch up to date and marks the session title. When a piece of work is over, `done` updates the documentation from the work's folder, then archives the folder.

## Why

Agents are quick to call work done while a pull request is open or drafts are lying around. `done` returns a verdict backed by evidence: `NOT DONE` with what is missing, `DONE`, or `DONE, closable`. The criteria are yours: the repository's `DoD.md`, project instructions, or a generic default.

Cleanup removes only what is provably disposable. Merging requires your approval unless `DoD.md` authorizes it. Deleting a branch not proven merged always requires approval, and so does any file that is neither the session's own nor matched by a pattern in `DoD.md`.

Nobody rereads the documents of finished work, while the pages people do read go on saying what is no longer true. Closing the work with `done` corrects those pages.

## Installation

```bash
npx skills add MrBogomips/skills --skill done
```

This installs the same skill from the `bogoskills` plugin, under the name `done` instead of `bogoskills:done`.

## Usage

```text
/bogoskills:done [init] [--check] [free text]
```

| Argument | Behavior |
| --- | --- |
| None | Evaluate the session, then run the cleanup the verdict allows. |
| `--check` | Report the verdict and planned cleanup without making changes. |
| `init` | Create or revise the `DoD.md` at the repository root without evaluating. |
| Free text | Amend this run only: "ignore the docs PR" or "also delete the spike branch". |

You can also invoke it in plain language, such as "are we done?" or "finalize and cleanup".

Example:

```text
/bogoskills:done --check
```

The response follows a fixed format: the verdict; each criterion with its status mark (passed, failed, not verifiable, or not applicable) and evidence; each cleanup action with its outcome (`OK`, `FAILED`, `SKIPPED`, `DECLINED`, `PENDING`, or `WOULD RUN` with `--check`); and at most one question covering any remaining confirmations.

## Inputs and outputs

`DoD.md` is optional and lives at the repository root. Its `## Requirements` section is your checklist; `## On Done` authorizes or disables cleanup actions. The format is in [references/init.md](references/init.md).

Apart from the cleanup, `done` changes your files only with your approval. It writes `DoD.md` when you run `init` or accept its offer, and archives the folder of a finished or abandoned piece of work, `changes/<name>/`. First it brings what lasts into the documentation (`docs/`, or wherever your instructions say, and the README where it is no longer true), checked against the code. You see the changes, and one approval covers them, the move and the commit.

It offers this only when every increment of the plan is merged or accepted and no trial of yours is awaited, or when you say that the documents were the whole deliverable or the work is abandoned. Until the archive is on the integration branch, or you say no, the verdict is `DONE`, not `DONE, closable`.

## Requirements

`done` requires an agent harness with a shell and a model of Sonnet class or above; a less capable model does not do this job well enough. It uses git when the work is in a repository, and the GitHub CLI (`gh`) when installed. Without them, the related checks are reported as not verifiable.

## Limitations

- `done` never commits (except to archive a work folder and update the documentation from it, with your approval), stashes, resets, force-pushes, or rewrites history. Uncommitted work results in a `NOT DONE` verdict.
- It evaluates only the work of the current session. Other stale branches are reported separately and do not affect the verdict.
- A criterion that cannot be verified (no `gh`, another forge, or no network) does not fail the verdict but rules out `DONE, closable`.

## Related skills

- **Pairs with**: [`kaizen`](../../../kaizen/skills/kaizen/README.md): before closing, turns the session's errors and rework into fixes to the project's files.
- **Pairs with**: [`work-execution`](../work-execution/README.md): proposes `done` once the plan is carried out.
- **Pairs with**: [`pr-status`](../pr-status/README.md): shows at a glance the state of several pull requests the work opened.
- **Pairs with**: [`handoff`](../handoff/README.md): passes the work `done` found missing to whoever will finish it.
- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): close the work and archive its folder.
- **Workflow**: [Create a new skill](../../../../README.md#create-a-new-skill): close the session once the new skill is checked and documented.
- **Workflow**: [Close a work session](../../../../README.md#close-a-work-session): check the session against its Definition of Done, then tidy up.
