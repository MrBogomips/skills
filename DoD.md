# Definition of Done

## Requirements

- [ ] Validator self-tests pass: `bash tests/selftest.sh`
- [ ] Every `plugin.json` and its `skills/` agree, and every `Related skills` relation and workflow is reciprocal: `bash tests/validate.sh`
- [ ] The session guide hook test passes: `bash tests/test-session-guide.sh`
- [ ] The kaizen Stop hook test passes: `bash tests/test-kaizen-stop-gate.sh`
- [ ] Bundled-script tests pass: `python3 -m unittest discover -s tests -p 'test_*.py'`
- [ ] Every manifest schema is valid: `for p in plugins/*; do claude plugin validate "$p" --strict || exit 1; done`
- [ ] Every skill follows the rulebook and every README the contract: `for p in plugins/*; do python3 plugins/bogoskills/scripts/validate.py --no-claude --portable "$p" || exit 1; done`
- [ ] When the pull request changes a skill:
  - [ ] `version` is bumped in the `plugin.json` of the plugin that ships it (`plugins/<plugin>/.claude-plugin/plugin.json`), by the patch, minor or major rule of `AGENTS.md`
  - [ ] its description and its context use were reviewed with the `skill-creator` skill, changing no behavior and running no evals
  - [ ] its description is short and keeps every trigger phrase
  - [ ] its body and references load only what a run needs
  - [ ] the fact review of `/bogoskills:skill-readme check` was run on the READMEs the change touches, before the pull request was opened
  - [ ] the pull request description says what was reviewed and what changed
  - [ ] a new skill has its baseline run, or for an operating procedure its sources and the owner's approval, recorded in `tests/scenarios/<skill>/baseline.md`
  - [ ] a new skill, or a change of its scope, passed the value gate in `DESIGN.md`, with its outcome recorded
  - [ ] a new skill, a change of its scope, a rename or a removal: its `Related skills` section and the workflows in the `README.md` `Workflows` section were reviewed with `/bogoskills:skill-readme check` on every plugin the relations touch, and each new, changed or removed relation was approved by the owner
- [ ] When a skill or plugin is added, renamed or removed: the `README.md` skill and plugin lists are updated
- [ ] Each plugin README says correctly whether its skills install alone
- [ ] Every generated page of the site has a fresh Italian translation: `cd site && node scripts/i18n.mjs status --strict`
- [ ] When a README or an Italian translation of the site changed:
  - [ ] the translation was made by agents that follow the `bogostudio:ghost-writer` skill from one shared brief and glossary, or with `bogostudio:gemini-translate`, and imported with `node scripts/i18n.mjs import`
  - [ ] the Italian text passed an editorial review with the `bogostudio:editorial-review` skill
- [ ] Skills follow the portability rules of `AGENTS.md`, and the plugin-only ones are marked and named as such
- [ ] Plugins follow the Plugins section of `AGENTS.md`, and each folder holds only what it ships (rule P7)
- [ ] The pull request is merged into `main`
- [ ] The `validate` check is green

## On Done

- After a merge that added or changed a skill, bring the local installs in line with the merged `main` without asking, from the repository root once `main` is pulled:
  1. **Touched skills**: the `plugins/<plugin>/skills/<name>/` directories in the merged pull request (`gh pr diff <n> --name-only`). Any touched file of `plugins/<plugin>/` counts as a change to that plugin.
  2. **Harnesses in use**: those holding at least one skill of this repository at user level.
     - Claude Code: `claude plugin list` shows `<plugin>@mrbogomips` with scope user.
     - Codex: `~/.agents/skills/<skill>/` exists.
     - Antigravity: `~/.gemini/config/skills/<skill>/` exists.
  3. **Changed skill**: update it in every harness where it is installed.
     - Claude Code: `claude plugin marketplace update mrbogomips`, then `claude plugin update <plugin>@mrbogomips`.
     - Codex, Antigravity: `DISABLE_TELEMETRY=1 npx -y skills add ./ -g -y --skill <skill> -a <agents>`, where `<agents>` lists `codex`, `antigravity` or both, only the ones where it is installed.
  4. **New skill**: Claude Code gets it with the plugin update of step 3; install it in the other harnesses in use with the `npx skills add` command above, unless it is plugin-only (`internal: true` under `metadata`).
  5. **Verify**: every copy matches the repository: `diff -rq -x __pycache__ plugins/<plugin>/skills/<skill> <dir>/<skill>` for `~/.agents/skills` and `~/.gemini/config/skills`. For Claude Code, `claude plugin list` shows each updated plugin at the `version` in its `plugin.json`, and its `installPath` holds only the plugin's folder: no `tests/`, no `site/`.
  6. **Report** what was updated or installed in each harness. Sessions that are already open pick it up only after a restart.
- Ask before acting when in doubt, for example:
  - a skill was renamed or removed: removing the old name from the `skills` CLI installs (`npx skills remove -g <old>`) needs a yes;
  - a changed skill is missing from a harness in use: it may have been left out on purpose, so ask before installing it there;
  - a skill is installed at project scope, or from a source other than this repository (`npx skills list -g` shows the source);
  - the checkout is not at the merged `main`, or a harness's state cannot be read (command missing or failing).
