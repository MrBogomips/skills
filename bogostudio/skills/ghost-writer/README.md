---
summary: Works with you like a ghost writer on a blog post, article, essay or short story you will publish as your own, settling what it is for before drafting it.
---

# ghost-writer

`ghost-writer` works with you like a ghost writer on a short piece you will publish under your name: a blog post, an article, an essay or a short story. Before any drafting you agree on a brief, the material to keep and an outline; then the text is tested on a reader who knows nothing of your conversation.

## Why

Asked for an article or a story, an agent writes the whole text at once: in our trials, six runs out of six chose audience, purpose and length by themselves, gave no advice on what to leave out and never checked the text from the reader's side. A general co-authoring workflow fared little better on short pieces. `ghost-writer` keeps those choices with you, gives its own keep-or-cut advice with reasons, says when a thesis is weak, and asks only about choices that change the piece.

## How

The finished text goes to a fresh reader, a subagent given the text alone, so it cannot fill the gaps from your conversation. Each test costs a run, and fixes are re-tested, up to three runs. Without subagents, the skill asks you to run the test in a fresh session.

## Installation

```bash
npx skills add MrBogomips/skills/bogostudio --skill ghost-writer
```

This command installs the same skill included in the `bogostudio` plugin, under the name `ghost-writer` instead of `bogostudio:ghost-writer`.

## Usage

Invoke `/bogostudio:ghost-writer` with the plugin in Claude Code, or `/ghost-writer` or `$ghost-writer` where the skill is installed alone, followed by what you want to write:

```text
/bogostudio:ghost-writer an article for a trade magazine on language models in code review
```

It starts by asking you everything you have on the piece. Answer in shorthand, and by number when it lists questions or candidate material ("1 yes, 3 skip", "keep 2 4, cut 5"). Once the draft is written, tell it what to change rather than editing the file yourself: it carries each preference over to the parts not yet written.

## Inputs and outputs

The brief names the file the piece is written to, in the place your project's instructions give for documents, or in the working folder.

## Requirements

- Model: Opus class. On a smaller model the skill warns you and goes on.
- Optional: subagents, for the reader test, and web search, for research.
- Optional: a skill that applies your personal voice, such as `personal-voice:voice-write`; when present, it handles word choice.

## Limitations

It handles one short piece in a session. It is not for books or other work that spans several sessions, emails and chat messages, code documentation, or revising a text that already exists. It verifies the facts and sources it uses and marks what it could not verify, but the last read and the check of facts and links before publishing are yours. It runs only when you invoke it.

## Related skills

- **Pairs with**: [`voice-write`](../../../personal-voice/skills/voice-write/README.md): keeps the piece in your tone and lexicon, from your approved voice profile.
- **Pairs with**: [`editorial-review`](../editorial-review/README.md): has the finished draft revised by a second model.
- **Pairs with**: [`image-gen`](../image-gen/README.md): draws the cover or the illustrations of the piece.
- **Pairs with**: [`gemini-web-research`](../gemini-web-research/README.md): researches the facts the piece cites, each checked against the page it came from.
- **Workflow**: [Write and publish an article](../../../README.md#write-and-publish-an-article): from the research to the translated piece.
