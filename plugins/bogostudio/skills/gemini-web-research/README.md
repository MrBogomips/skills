---
summary: Delegates web research to parallel Gemini workers through the agy CLI and returns an answer in which every fact was checked against the pages the workers read.
---

# gemini-web-research

`gemini-web-research` delegates substantial web research to parallel Gemini workers through the `agy` CLI. Each worker searches, reads pages, and backs every claim with a verbatim quote. A script checks each quote against the pages the worker actually read, and your agent writes the answer from the claims that pass.

## Why

When asked to do research, a model can cite a page it never opened or a quote that is not there. With this skill, a claim counts as a fact only when its quote is found on a page the worker read. Everything else is flagged as a lead or reported as unconfirmed, and the answer states plainly what remains open.

## How

The research does not run in your agent's own context or on its own usage. Each request starts several independent `agy` jobs in parallel, more for a harder question, and the verification is a script rather than the model's judgement. Your questions go to Gemini through your agy account and spend its quota, not your host agent's. A round usually takes 3 to 6 minutes and can take up to 20, so your agent runs it in the background where the harness allows.

## Installation

```bash
npx skills add MrBogomips/skills --skill gemini-web-research
```

This installs the same skill included in the `bogostudio` plugin, under the name `gemini-web-research` instead of `bogostudio:gemini-web-research`.

## Usage

Ask your agent to research a topic with Gemini or `agy`, or invoke the skill directly. It does not run for ordinary research requests.

```text
/bogostudio:gemini-web-research <what you want to know>
```

Your agent splits the request into questions (one per worker) and scales the research to match the difficulty. A round takes 3 to 6 minutes; a hard question takes two rounds, and a gap can add another. You get a synthesis linking each fact to the page it came from, along with a plain statement of what remains unconfirmed.

## Inputs and outputs

It needs your question, and nothing else from your files. It leaves no file in your project: the answer, with a link for each fact, is in the conversation, and what the workers collected stays in a temporary folder of the system.

## Requirements

- Model: Sonnet class or above, effort medium or above; a less capable model does not do this job well enough.
- The `agy` CLI (Google Antigravity), installed and logged in.
- Python 3.9 or later (standard library only).
- Network access.

## Configuration

One setting persists between runs: the environment variable `GEMINI_RESEARCH_MODEL` sets the workers' model, by default `gemini-4-hydrogen-high`. Use an ID from `agy models`.

## Limitations

- The skill is not meant for quick searches or everyday research, and it runs only when you name Gemini or `agy`.
- Workers run as a custom `agy` agent that loads none of your skills, plugins, rules or MCP servers. That needs `agy` 1.3.4 or later; on an older one the round prints `Isolation: off` and the workers load your `agy` setup. `agy`'s own system prompt and its history of the conversation stay either way.
- If an MCP server configured in `agy` cannot connect, it blocks every worker. The skill reports the server and stops, so you can decide whether to repair `agy` or remove that server.

## Related skills

- **Alternative**: [`domain-research`](../../../bogoskills/skills/domain-research/README.md): when a design has to choose, and each fact needs its consequence and the constraints of the tool, with no Gemini.
- **Pairs with**: [`ghost-writer`](../ghost-writer/README.md): turns the researched facts into an article or essay you publish as your own.
- **Workflow**: [Write and publish an article](../../../../README.md#write-and-publish-an-article): gather and check the facts before the brief.
