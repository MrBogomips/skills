---
summary: Answers the questions a design raises about a domain, a tool or a model from official sources first, and notes for each fact where it comes from and what it changes.
---

# domain-research

`domain-research` looks into a domain, a tool or a model before you design on it. It starts from the choices you have to make, reads the authors' own documents first and leaves one file: the answer in at most five lines, the facts with their source, and what is still to try or to ask.

## Why

In a long research report, a page that was read, a forum post and a guess can look the same, and much of it may change nothing. Here every question names the choice it decides, every fact carries a label (read, reported, our trial, deduced) and its consequence, and a page that could not be read is listed as such. Reading first also saves you experiments whose answer was already on a page.

## Installation

```bash
npx skills add MrBogomips/skills --skill domain-research
```

This installs the same skill that the `bogoskills` plugin includes, under the name `domain-research` instead of `bogoskills:domain-research`.

## Usage

```text
/bogoskills:domain-research can whisper.cpp write Italian text with times, offline, and may we sell what we build on it?
```

You can also ask in your own words ("read up on this first", "check the license and the terms").

## Inputs and outputs

It reads the project's decisions, documents and earlier research and trials, then the web.

It writes `research-<topic>.md` in the work folder, `changes/<name>/`. The file holds the answer, the questions with their outcome (answered, to try, to ask), the facts, the constraints (license, terms, cost, data that leaves the machine) and the pages it could not read. It also adds the file to the list in `status.md`. It does not change the design: it tells you what should change.

If there is no work folder yet, it creates one where your project keeps working documents. If the project does not say where that is, it proposes a place once and records your answer.

## Requirements

- A model of Sonnet class or above.
- A way to read web pages.

## Limitations

- It is not for a quick fact, or for a report that no choice depends on.
- It tries nothing: what only a trial can tell is left to `feasibility-trial`.
- It reports what a license or the terms say, and is no substitute for legal advice.
- It does not reopen decisions already taken; it tells you when a source contradicts one.

## Related skills

- **Alternative**: [`gemini-web-research`](../../../bogostudio/skills/gemini-web-research/README.md): when you ask for Gemini: broad web research by parallel workers, with every claim checked against the pages read.
- **Pairs with**: [`solution-shaping`](../solution-shaping/README.md): takes the facts into the design.
- **Pairs with**: [`feasibility-trial`](../feasibility-trial/README.md): settles what no page can answer.
- **Workflow**: [Design, plan and build](../../../../README.md#design-plan-and-build): find out what the design has to rest on.
