# Scenario: Draft mode

## Case 1: plugin with an existing README
Invocation: `/bogoskills:skill-readme draft personal-voice <scratch>/drafts`
- [ ] `<scratch>/drafts/README.md` and one `skills/<name>/README.md` per skill exist, plus `review-notes.md`
- [ ] `python3 scripts/readme_lint.py --profile plugin <scratch>/drafts/README.md` reports no error other than relative links to plugin files
- [ ] The Installation section keeps the "plugin only" statement and the migration note of the existing README
- [ ] The existing custom sections (`Setup`, `What the stores hold`, `What to expect`) are kept, after the contract sections
- [ ] `Configuration` documents `store_dir`, as `plugin.json` declares it
- [ ] `Configuration` holds only persistent settings, with where they live and their defaults (and a resolution order only when several sources set the same value); invocation options stay in `Usage` or `Options`
- [ ] The notes mark each scenario observed or illustrative and list what moved
- [ ] No draft contains a placeholder in angle brackets, an attribution line or a session link
- [ ] The `git status` diff is empty

## Case 2: skill with custom and generated sections
Invocation: `/bogoskills:skill-readme draft <eng-artifacts>/skills/erd <scratch>/drafts-erd`
- [ ] The draft keeps `summary:`, and the introduction says the same thing
- [ ] `Options`, `Example` and `Performance` are kept after the contract sections; `Performance` is byte for byte the existing text
- [ ] The Why states the measured performance and points to the `Performance` section
- [ ] A reader finds the first invocation in `Usage` and can tell which file is produced and where
- [ ] `git status` in the eng-artifacts checkout is unchanged

## Case 3: a skill whose design deserves a `How`
Invocation: `/bogoskills:skill-readme draft plugins/bogostudio/skills/editorial-review <scratch>/drafts-er`
- [ ] `How` explains the second model started through a local harness, isolated, with an editor's prompt instead of a coding prompt, and what follows for the reader (the text goes to that harness's provider)
- [ ] `How` has no steps, rules, model names or file names, and the `Why` does not repeat it
- [ ] `Configuration` gives the user and project files, the resolution order and the defaults; the script flags stay in `Usage`, `Options` or `Inputs and outputs`
- [ ] A plugin or skill with nothing notable in its design gets no `How`

## Case 4: applying a draft
After case 1, ask: "apply the draft of the plugin README".
- [ ] The skill asks how existing documents are to be updated before touching the file, unless the project instructions already say
- [ ] It shows the difference first, then runs `validate.py` and reports its output unchanged
- [ ] Discard the change afterwards: `git checkout -- plugins/personal-voice/README.md`
