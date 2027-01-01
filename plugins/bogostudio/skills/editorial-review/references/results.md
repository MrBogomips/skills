# Reading the result

The script prints one JSON object on stdout for every run, and a one-line `ERROR:` on stderr when it fails.

| Field | What it holds |
|---|---|
| `status`, `exit`, `cause`, `message` | `ok`, `unchecked` or `error`; the exit code; the finer reason; the text to show |
| `output` | the revised file (or `<output>.unchecked`); without `-o`, `revised` holds the text instead |
| `harness`, `harness_version`, `model`, `effort`, `family` | who revised it |
| `persona` | `system-prompt`, or `user-message` in agy's degraded mode |
| `brief` | the purpose, languages, domain, audience, special instructions and house-rule files sent |
| `editor_notes` | `changes`, `queries`, `kept`, and `purpose` when the editor identified it; in the language of delivery |
| `checks` | `restored` (code blocks or frontmatter put back from the source), `findings`, `info` (such as a name in code now mentioned fewer or more times) |
| `warnings` | each with a `code` (below) |
| `run_dir` | on failure: the harness's stream and log, kept for diagnosis |

## Exit codes

| Exit | Causes | What to do |
|---|---|---|
| 0 | — | Report the path, the changes in a few lines, every query, every warning. |
| 1 | `bad-call`, `recursion`, `too-long`, `timeout`, `quota`, `harness-error`, `transient` (after one automatic retry), `empty-reply`, `write-failed` | Report the message. `empty-reply` means the provider may have blocked the text: nothing was written. `too-long`: agy takes the text as one argument, so split the document or let the user choose another harness. `write-failed`: the reply is kept in the run directory the message names. Fix a bad call and run again; otherwise do not retry in a loop. |
| 2 | `not-installed`, `too-old`, `sign-in`, `no-start` | The harness cannot run. Report it with the other installed harnesses the message lists; switching harness, updating it (`agy update`, `claude update`, `codex update`), signing in, or repairing an MCP server that never connects is the user's decision. agy below 1.3.4 can run with `--allow-degraded` only if the user accepts the weaker isolation. |
| 4 | `checks-failed`, `no-marker`, `tool-call`, `persona-not-installed` | The reply is in `<output>.unchecked` (or in `revised`). Show the findings. For `checks-failed`, if every item is legitimate the user may rename the file. `no-marker` and `persona-not-installed` mean the editor prompt did not take; `tool-call` means the text may have steered the editor: do not use the reply. Re-run only with the user's consent, passing the findings as a special instruction. |

## Warnings

| Code | Meaning |
|---|---|
| `same-family` | The editor is of the same model family as the writer: it shares the habits the review should catch. Name the other installed harnesses it lists; never switch by yourself. |
| `possible-same-family` | The editor is of your own family and the writer is unknown. |
| `model` | The model is below the class the review is tuned for; it still ran. |
| `leak` | What the harness lets through despite the isolation (an instructions file, an account e-mail, residual tools, saved history). Pass these on the first time each harness is used. |
| `numbers`, `length` | Figures of the source not found, figures the editor added, or a length outside the expected band. Missing figures and length are often legitimate (a merged repetition, cut filler); an added figure needs the user's check. |
| `isolation` | The harness could not be isolated as usual for this run (codex: its feature list could not be read, so no tool was disabled). |
| `reply`, `rules-size` | The editor echoed a marker or a code fence (removed); the house rules are very long. |
