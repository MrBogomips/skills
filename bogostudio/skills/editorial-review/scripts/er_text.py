"""Text side of the editorial review: errors, Markdown scanning, language detection and names.

Shared by the prompt assembly and the checks. Standard library only.
"""
from __future__ import annotations

import re
from pathlib import Path
from typing import Dict, List, Optional, Set, Tuple

MAX_CHARS = 150_000                  # one call per document; longer texts are split by the user
MIN_STOPWORD_HITS = 5
MIN_STOPWORD_SHARE = 0.12

SKILL_DIR = Path(__file__).resolve().parent.parent
PROMPTS = SKILL_DIR / "prompts"
NOTES_DIR = PROMPTS / "language-notes"

# ISO 639-1 codes the script can name; any other language is passed by name with --language.
LANGUAGE_NAMES = {"it": "Italian", "en": "English", "fr": "French", "de": "German", "es": "Spanish",
                  "pt": "Portuguese", "nl": "Dutch"}
REGION_NAMES = {"GB": "United Kingdom", "UK": "United Kingdom", "US": "United States", "IT": "Italy",
                "CH": "Switzerland", "BR": "Brazil", "PT": "Portugal", "FR": "France", "CA": "Canada",
                "DE": "Germany", "AT": "Austria", "ES": "Spain", "MX": "Mexico", "AU": "Australia"}


class ReviewError(Exception):
    """A failure to report in one line. `code` is the exit status, `cause` the finer reason."""

    def __init__(self, message: str, code: int = 1, cause: str = "bad-call") -> None:
        super().__init__(message)
        self.code = code
        self.cause = cause


# --------------------------------------------------------------------------- #
# Markdown scanning.
# --------------------------------------------------------------------------- #
FENCE_RE = re.compile(r"^ {0,3}(`{3,}|~{3,})")
INLINE_CODE_RE = re.compile(r"(`+)(?!`)(.+?)(?<!`)\1(?!`)")
URL_RE = re.compile(r"\b(?:https?|ftp)://[^\s<>()\[\]\"'`]+[^\s<>()\[\]\"'`.,;:!?]")
LINK_TARGET_RE = re.compile(r"\]\(\s*<?([^)\s>]+)>?(?:\s+\"[^\"]*\")?\s*\)")
EMAIL_RE = re.compile(r"\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b")
PLACEHOLDER_RE = re.compile(r"\{\{\s*[^{}]+?\s*\}\}|\$\{[^{}]+\}|\{[A-Za-z_0-9][\w.\-]*\}|%(?:\d+\$)?[sdif]\b|\$\d+\b")
TAG_RE = re.compile(r"</?([A-Za-z][\w-]*)\b[^<>]*>")
FRONTMATTER_RE = re.compile(r"\A---[ \t]*\n(.*?)\n---[ \t]*(?:\n|\Z)", re.DOTALL)
WORD_RE = re.compile(r"[^\W\d_]+(?:'[^\W\d_]+)?")
NUMBER_RE = re.compile(r"(?<![\w.])\d(?:[\d.,']*\d)?")


def scan_fences(text: str) -> Tuple[List[Tuple[int, str]], List[str]]:
    """Lines outside fenced code blocks as (index, line), and each fenced block's text.

    A fence closes on a run of the opener's character at least as long as the opener (CommonMark);
    an unclosed fence runs to the end of the text.
    """
    prose: List[Tuple[int, str]] = []
    blocks: List[str] = []
    fence, current = None, []
    for index, line in enumerate(text.splitlines()):
        match = FENCE_RE.match(line)
        if fence:
            current.append(line)
            closing = match and match.group(1)[0] == fence[0] and len(match.group(1)) >= len(fence)
            if closing and not line.strip().lstrip(fence[0]):
                blocks.append("\n".join(current))
                fence, current = None, []
            continue
        if match:
            fence, current = match.group(1), [line]
            continue
        prose.append((index, line))
    if fence:
        blocks.append("\n".join(current))
    return prose, blocks


def prose_text(text: str) -> str:
    """The text outside fenced code blocks and the frontmatter."""
    frontmatter = FRONTMATTER_RE.match(text)
    body = text[frontmatter.end():] if frontmatter else text
    return "\n".join(line for _, line in scan_fences(body)[0])


def plain_prose(text: str) -> str:
    """Prose with inline code, URLs and link targets blanked out: what words and figures are read from."""
    prose = INLINE_CODE_RE.sub(" ", prose_text(text))
    prose = LINK_TARGET_RE.sub("] ", prose)
    return URL_RE.sub(" ", prose)


def word_count(text: str) -> int:
    return len(WORD_RE.findall(plain_prose(text)))


def figures(text: str) -> Set[str]:
    """The digits of every number in the prose, separators dropped, so a format change still matches."""
    found = set()
    for match in NUMBER_RE.finditer(plain_prose(text)):
        digits = re.sub(r"\D", "", match.group(0))
        if digits:
            found.add(digits)
    return found


def shorten(item: str, width: int = 80) -> str:
    flat = " ".join(item.split())
    return flat if len(flat) <= width else flat[:width - 1] + "…"


# --------------------------------------------------------------------------- #
# Languages.
# --------------------------------------------------------------------------- #
def stopword_table() -> Dict[str, Set[str]]:
    """Stopwords per language code, from the `Stopwords:` line of each language-notes/<code>.md."""
    table = {}
    for path in sorted(NOTES_DIR.glob("*.md")):
        match = re.search(r"^Stopwords:\s*(.+)$", path.read_text(encoding="utf-8"), re.MULTILINE)
        if match:
            table[path.stem] = set(match.group(1).lower().split())
    return table


def detect_language(text: str) -> Optional[str]:
    """The code of the language with notes whose stopwords dominate the prose, or None when unsure."""
    words = [w.lower() for w in WORD_RE.findall(plain_prose(text))]
    if not words:
        return None
    hits = {code: sum(1 for w in words if w in stops) for code, stops in stopword_table().items()}
    ranked = sorted(hits.items(), key=lambda item: item[1], reverse=True)
    if not ranked:
        return None
    best, count = ranked[0]
    runner_up = ranked[1][1] if len(ranked) > 1 else 0
    if count < MIN_STOPWORD_HITS or count / len(words) < MIN_STOPWORD_SHARE or count <= runner_up * 1.5:
        return None
    return best


def language_code(value: Optional[str]) -> Optional[str]:
    """The ISO 639-1 code of a language given as a code (`it`, `pt-BR`) or a name (`Italian (Italy)`)."""
    if not value:
        return None
    value = value.strip()
    match = re.fullmatch(r"([A-Za-z]{2})(?:[-_][A-Za-z]{2,4})?", value)
    if match:
        return match.group(1).lower()
    name = value.split("(")[0].strip().lower()
    for code, known in LANGUAGE_NAMES.items():
        if known.lower() == name:
            return code
    return None


def language_name(value: str) -> str:
    """A language for the prompt, as `Name` or `Name (Variant)`: codes become names, names stay."""
    match = re.fullmatch(r"([A-Za-z]{2})(?:[-_]([A-Za-z]{2,4}))?", value.strip())
    if not match:
        return value.strip()
    name = LANGUAGE_NAMES.get(match.group(1).lower())
    if not name:
        return value.strip()
    if not match.group(2):
        return name
    region = match.group(2).upper()
    return f"{name} ({REGION_NAMES.get(region, region)})"


def language_notes(code: Optional[str]) -> str:
    """The `## Notes` part of language-notes/<code>.md, or an empty string."""
    path = NOTES_DIR / f"{code}.md" if code else None
    if not path or not path.is_file():
        return ""
    text = path.read_text(encoding="utf-8")
    start = re.search(r"^## Notes\s*$", text, re.MULTILINE)
    return text[start.end():].strip() if start else ""
