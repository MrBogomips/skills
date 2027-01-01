"""Assembly of the second editor's system prompt from the modules in ../prompts/.

Order, fixed: core, the notes on the editor's own model family when there are any, brief heading, purpose, domain, audience, language, language notes, special
instructions, house rules, glossary, form of the reply. Optional modules are left out whole, heading
included. Placeholders are `$name` (string.Template): braces in house rules or in the text need no
escaping, and a placeholder left unfilled stops the assembly.
"""
from __future__ import annotations

import re
import secrets
import string
from dataclasses import dataclass, field
from typing import List, Optional, Tuple

from er_text import PROMPTS, ReviewError, language_code, language_notes

PURPOSES = ("technical-doc", "marketing", "email", "business", "essay", "blog", "creative")
AUTO = "auto"
RULES_WARN_BYTES = 24_000            # above this the prompt is mostly rules: warned, not refused


@dataclass(frozen=True)
class Brief:
    """What the host settled about the text. `language` and `target_language` are prompt names."""

    purpose: str = AUTO
    language: str = ""
    target_language: Optional[str] = None
    domain: str = ""
    domain_notes: str = ""
    audience: str = ""
    special: str = ""
    rules: Tuple[Tuple[str, str], ...] = field(default_factory=tuple)   # (file name, text)
    glossary: str = ""

    @property
    def translating(self) -> bool:
        return bool(self.target_language) and self.target_language != self.language

    @property
    def delivery_language(self) -> str:
        return self.target_language if self.translating else self.language


def new_nonce() -> str:
    return secrets.token_hex(4)


def marker(nonce: str) -> str:
    return f"<<<EDITOR-NOTES {nonce}>>>"


def load(name: str) -> str:
    path = PROMPTS / f"{name}.md"
    try:
        return path.read_text(encoding="utf-8").strip()
    except OSError:
        raise ReviewError(f"the prompt module {path} is missing: the skill's files are incomplete.") from None


def fill(name: str, **values: str) -> str:
    try:
        return string.Template(load(name)).substitute(**values)
    except (KeyError, ValueError) as exc:
        raise ReviewError(f"the prompt module {name} has an unfilled placeholder: {exc}") from None


def purpose_part(purpose: str) -> str:
    if purpose == AUTO:
        parts = [load("purpose/auto")]
        for name in PURPOSES:  # every module, its heading renamed so the editor can name its choice
            parts.append(re.sub(r"^### Purpose: (.*)$", f"#### `{name}`: \\1", load("purpose/" + name),
                                count=1, flags=re.MULTILINE))
        return "\n\n".join(parts)
    if purpose in PURPOSES:
        return load("purpose/" + purpose)
    return fill("purpose/general", purpose=purpose)


def language_part(brief: Brief) -> List[str]:
    if brief.translating:
        parts = [fill("language-translate", source_language=brief.language,
                      target_language=brief.target_language)]
    else:
        parts = [fill("language-same", language=brief.language)]
    code = language_code(brief.delivery_language)
    notes = language_notes(code)
    if notes:
        name = brief.delivery_language.split("(")[0].strip()
        parts.append(fill("language-notes-head", language_name=name, notes=notes))
    return parts


def house_rules_part(brief: Brief) -> List[str]:
    parts = []
    groups = [f"From {name}:\n\n{text.strip()}" for name, text in brief.rules if text.strip()]
    if groups:
        parts.append(fill("house-rules", house_rules="\n\n".join(groups)))
    if brief.glossary.strip():
        parts.append("## Glossary\n\nTerms to use exactly as listed, in every occurrence:\n\n"
                     + brief.glossary.strip())
    return parts


def family_part(family: str) -> List[str]:
    """What the editor's model family is known to miss or overdo: `family-<name>.md`, if there is one."""
    name = f"family-{family}"
    return [load(name)] if family and (PROMPTS / f"{name}.md").is_file() else []


def system_prompt(brief: Brief, nonce: str, family: str = "") -> str:
    """The whole system prompt for one run. `family`: the model family of an editor that needs notes of its own."""
    parts = [load("core"), *family_part(family), load("brief-head"), purpose_part(brief.purpose)]
    if brief.domain.strip():
        notes = ""
        if brief.domain_notes.strip():
            notes = ("\nNotes on this domain supplied with the brief (terms and conventions to respect):\n\n"
                     + brief.domain_notes.strip())
        parts.append(fill("domain", domain=brief.domain.strip(), domain_notes=notes).strip())
    if brief.audience.strip():
        parts.append(fill("audience", audience=brief.audience.strip()))
    parts += language_part(brief)
    if brief.special.strip():
        parts.append(fill("special", brief=brief.special.strip()))
    parts += house_rules_part(brief)
    label = ("- `Purpose:` on the first line, the name of the purpose module you chose."
             if brief.purpose == AUTO else "")
    parts.append(fill("output-contract", marker=marker(nonce), notes_language=brief.delivery_language,
                      purpose_label=label))
    text = "\n\n".join(parts) + "\n"
    return re.sub(r"\n{3,}", "\n\n", text)


def user_message(text: str, nonce: str) -> str:
    return fill("user-message", text=text.strip("\n"), nonce=nonce) + "\n"


def degraded_message(persona: str, text: str, nonce: str) -> str:
    """The persona and the text in one user message, for a harness that cannot replace its prompt."""
    return fill("degraded-head", persona=persona.strip()) + "\n\n" + user_message(text, nonce)


def rules_size(brief: Brief) -> int:
    return sum(len(text.encode("utf-8")) for _, text in brief.rules) + len(brief.glossary.encode("utf-8"))
