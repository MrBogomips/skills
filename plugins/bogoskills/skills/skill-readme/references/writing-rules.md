# Writing a README draft

Contents: Sources, in order of trust · Condense, do not replicate · Plugin README: point to the skills,
do not document them · Keep what is valid · Why · How · Use cases · First command · Configuration ·
Installation · Related skills · Voice · Summary and introduction.

Read this before drafting. The structure is in `contract.md`; this file is about the content.

## Sources, in order of trust

1. Tests, scripts and bundled files: what the component really does.
2. `SKILL.md` and its references: how it is told to behave.
3. The manifest: name, version, license, components, settings.
4. The existing README: what the author chose to tell readers.

Write a statement only when a source in 1 to 3 supports it. When the existing README says something
no other source confirms, keep it and record it in the review notes as unverified. Never fill a gap
with a guess: leave the statement out and record the missing data.

## Condense, do not replicate

The README says what the component does and why it was made, how to start and how to manage it. It
does not retell how it works. The reader who wants the mechanism reads `SKILL.md` or the agent file,
which are a click away. The one exception is the design choice that `How` explains.

- Read the sources to understand the component and to check facts, not to retell them.
- Leave out: the steps and phases of a skill, its rules and checks, the tools and permissions of an
  agent, the model and effort, thresholds and internal file names, the logic of a hook or script.
  Keep one of these only when the reader must act on it (a switch to turn a hook off, a file they
  have to provide, a setting in `Configuration`).
- One line per component. "`reviewer`: rereads each draft in a fresh context, read-only" is the level.
  Three lines for one agent are too many.
- Prefer one sentence to a list, and a list to a table. Add a conditional section only when it tells
  the reader something they need before using the component.
- Stay within the budgets in `contract.md`. A warning from the script means cut, not reword.
- When in doubt whether a sentence describes intent or mechanism, ask: would it change if the
  implementation were rewritten with the same purpose? If yes, it is mechanism: leave it out, unless
  it is the design choice that belongs in `How`.

## Plugin README: point to the skills, do not document them

- `Included components` gives each skill one short line and the link to its README. That is all the
  plugin README says about a skill.
- How a skill is invoked, its arguments, options, outputs, requirements and limits belong to the
  skill README. Move them there when the existing plugin README holds them, and record the move in
  the review notes.
- `Why` is the reason the plugin exists as a whole. `Quick start` is one command and one sentence on
  what comes back. `Requirements` and `Limitations` hold only what is true for the whole plugin.
- With a single skill, the plugin README is close to a cover page: why, the link, the other
  components in a line each, how to install.

## Keep what is valid

- Read the whole existing README first. Every statement that is still true and that a reader needs
  to choose, to start or to configure has a place in the draft.
- An existing section that is a contract section under another title (`Install`, `Getting started`)
  becomes that contract section, with its text. An existing section of invocation options under
  another title (`Flags`, `Arguments`) becomes the custom section `Options`, with its text. Record
  each retitling in the review notes.
- **Cut mechanism and history.** A design choice that changes how a reader chooses or uses the
  component moves to `How` (see [How](#how)); everything else that explains how the
  component works inside (when a hook fires and on which thresholds, what a script analyses, the
  phases of a run), and every passage that tells its past (earlier versions, old marketplaces, what
  was replaced), is left out. Keep from it only the line a reader acts on, such as the switch that turns a hook off or the
  command to move from an old install. List every cut in the review notes with its line range, so
  the owner can restore it.
- **Every other existing H2 is a custom section and stays**: same title, same text, after the contract
  sections. That is content a reader uses: options, a format, an example, measurements. In a plugin README, a custom section that documents one skill moves, whole, to that
  skill's README. Do not dissolve it into `Usage` or `Inputs and outputs`, even when it would fit there.
- Write the contract sections new, from the sources. Where a custom section already holds the detail
  (options, a long example, a format, measurements, how a hook decides), the contract section is one
  line that links to it. Do not repeat it.
- Content a tool generates (a table between markers, a performance section) stays byte for byte.
- Fix a statement the sources contradict wherever it stands, custom sections included, and record
  the correction in the review notes.
- In the review notes, list what became a contract section, what stayed as custom, what was cut as
  mechanism or history, and anything you could not place.

## Why

The Why sells the component honestly. It answers: what problem does the reader have, and what does
this component do about it that the alternatives do not.

- Look for the value everywhere: the introduction, the custom sections, the tests, the measurements.
  A result buried in a detail section belongs in the Why as a claim, with the detail left where it is.
  For a component that generates artifacts, measured performance is usually the value: state it in the
  Why and link to the section with the numbers.
- State a claim only with its evidence in the sources. No superlatives, no "powerful", no "seamless".
- Two to four sentences, or up to four short bullets of concrete gains. It is the reason the component
  exists, not a list of its features.

## How

- Optional, and usually absent. Write it only when the component reaches its goal in a way a reader
  would not assume, and knowing it changes how they choose or use it: a second model isolated from
  the harness's coding prompt, a hook that blocks rather than warns, data that never leaves the
  machine.
- Name the choice, give the reason, and say what follows for the reader: a cost, what leaves their
  machine, a limit. Look for it in the `SKILL.md` rationale, the design notes, the tests and the
  Limitations of the sources.
- One or two short paragraphs. The `Why` says the value in a sentence; `How` explains it without
  repeating it.
- Not a tour of the internals: no steps, rules, tools, models, thresholds or file names. Ask: would
  the reader choose or use the component differently knowing this? If not, cut it.

## Use cases

- Optional. Write the section only when the component serves tasks a reader would not guess from the
  introduction. A component that does one thing when asked (a retrospective, a formatter) has none.
- One to three scenarios, each a different kind of reader or task, each part one sentence.
- Take scenarios first from tests, examples and recorded runs: those are observed. Add illustrative
  ones only for tasks the sources show the component can do.
- In the review notes, mark every scenario observed (with its source) or illustrative. The README does
  not carry the mark.
- The result names something the reader can check: a file and where it lands, a message, a state.

## First command

A reader must find the first command to run and predict what happens.

- Plugin `Quick start`: after installation, the one command or request to try first, and what the
  reader sees.
- Skill `Usage`: the invocation as the reader types it (`/plugin:skill`, or the request in words when
  the skill triggers on its own), the arguments, one example with its result. Not the steps the skill
  then follows.
- Copy commands from the sources. Never write a command you have not found there.
- Document every option a reader can pass. When they fit in `Usage`, list them there; when they would
  push it over its budget, `Usage` keeps the ones needed to start and links to a custom `Options`
  section that lists them all, each with its default.

## Configuration

- Only for settings that persist between runs: settings files, plugin options (`userConfig`),
  environment variables. Arguments and flags of one invocation stay in `Usage`.
- Say where each file lives (user, project) and how it is changed: a command, or editing the file.
- When several sources can set the same value, give the resolution order in one line, highest first.
- Every setting with its default and what it changes, as a list or a short table. Take the names and
  defaults from the scripts or the manifest, never from memory.
- An existing custom section that holds settings becomes `Configuration`; one that holds invocation
  options becomes the custom section `Options` (see [Keep what is valid](#keep-what-is-valid)).
- Settings and their defaults are not mechanism, even when a default is a model, an effort level or a
  threshold: name them here.

## Installation

- Plugin: the marketplace commands, then one bold line that says whether the skills also install alone
  (`**Standalone skills: yes.**`, `**yes, with less.**` or `**no, plugin only.**`) and what is lost.
  A skill that reads `${CLAUDE_PLUGIN_ROOT}`, plugin settings or files outside its own folder is
  plugin only. When only some are, name them.
- Skill: only when a standalone install was verified, for example by a listing command in the
  repository's own instructions.

## Related skills

- Start from the `repository` part of the inventory: every skill of every plugin in the same
  repository, with its description. Read the description, `SKILL.md` and README of each candidate.
- A relation needs a source on both sides: a "not for" clause that names the other skill or its job,
  a hand-off, an output of one that the other consumes. Shared subject matter is not enough.
- Write the line from the reader's side: when to pick the other skill instead, or what it adds.
- When a line is new, the other skill's README needs its mirror: draft that change too, as a
  separate draft, and list it in the review notes. A workflow is drafted where the repository keeps
  its workflows; never in the plugin README.
- Propose every new, changed or removed relation in the review notes: the owner approves them before
  a draft is applied.

## Voice

- Address the reader as "you". Present tense. Short sentences.
- No history, no maintainer notes, no internal process, no roadmap. Migration notes a current user
  needs go in `Installation`.
- No attribution or generator lines, no session links, no badges about how the text was produced.
- Name files and commands in backticks. Fence commands with their language.

## Summary and introduction

Write the introduction first, then compress it into the `summary:` sentence. After any change to one,
reread the other. Do not copy the manifest or `SKILL.md` description: those are written for agents.
