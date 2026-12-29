# Settling the brief

The brief tells the editor what the text is for. Infer each item from the text, its file name and place,
the project's instruction files and the conversation. Explicit values from the user win, then values fixed
by the project's instructions. Ask at most one question, grouping what is ambiguous, and only when the two
readings would change the prompt; otherwise pick one.

| Item | Option | Infer from | Ask when |
|---|---|---|---|
| Purpose | `--purpose` | the form of the text: `README`, `docs/` → `technical-doc`; landing or product page → `marketing`; a message to a person → `email`; report, memo, proposal → `business`; essay, article → `essay`; personal post → `blog`; fiction → `creative`. Another kind: free text ("release notes"). | two purposes fit and would be edited differently (a product blog post). When unsure and it does not matter, leave it out: the editor identifies it (`auto`) and says which. |
| Domain | `--domain`, `--domain-notes FILE` | the subject, the project's description | never; leave it out when unclear. Domain notes are a short list of fixed terms or conventions, not a style guide. |
| Audience | `--audience` | the text ("for operators", the addressee), the project, the conversation | the text could address experts or newcomers and nothing says which |
| Language | `--language` | detected for Italian and English; pass it for any other language and for a variant ("English (United States)") | never |
| Target language | `--target-language` | only when the user asks for the result in another language, or the project fixes a delivery language | the user writes in another language than the text's and may or may not mean "deliver it in mine" |
| Special instructions | `--brief` (repeatable) | the user's own words for this run ("under 300 words", "keep the title") | never |
| Cuts | `--allow-cuts` | a special instruction that removes content (a length limit, a passage to drop); prose, inline code and links may then go, code blocks, placeholders and frontmatter still may not | never |
| Writer | `--writer` | your own model family when you, or a model of your family, wrote or rewrote the text in this session; `human` when the user says they wrote it; otherwise leave it out | never |

## Revision in another language

With a target language the editor revises and changes language in one pass: the result reads as written in
the target language and may be tighter than the source. That is not a faithful translation. When the user
asks only to "translate", or the text is legal, contractual, a string catalog, or must stay aligned with its
source sentence by sentence, this skill is the wrong tool: say so. When the user wants a revised source and
also its translation, revise in the source language first and translate the approved result with a
translation tool; never chain the two inside one request without saying so.
