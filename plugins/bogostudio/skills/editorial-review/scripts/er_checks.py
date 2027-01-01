"""The editor's reply: split at the run's marker, notes parsed, protected content checked and restored.

Rejections are for what must be identical (code, links, placeholders, tags, frontmatter) and for a
reply without the marker. Numbers and length are warnings: a good revision may merge a repeated figure
or cut filler.
"""
from __future__ import annotations

import re
from collections import Counter
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Tuple

from er_text import (EMAIL_RE, FRONTMATTER_RE, INLINE_CODE_RE, LINK_TARGET_RE, PLACEHOLDER_RE, TAG_RE,
                     URL_RE, figures, scan_fences, shorten, word_count)

LENGTH_BAND = (0.6, 1.15)            # words out / words in, same language
LENGTH_BAND_TRANSLATING = (0.5, 1.6)
LABELS = ("purpose", "changes", "queries", "kept")
# Kinds that live in prose: a cut the author authorized (--allow-cuts) may remove them. Code blocks,
# placeholders and the frontmatter are never removed by a cut of prose.
CUTTABLE = ("inline code", "URL", "link target", "e-mail address", "tag")


@dataclass
class Reply:
    text: str
    notes: Dict[str, object]
    warnings: List[str] = field(default_factory=list)


@dataclass
class CheckResult:
    text: str
    findings: List[str]
    restored: List[str]
    info: List[str]
    warnings: List[Tuple[str, str]]

    @property
    def passed(self) -> bool:
        return not self.findings


# --------------------------------------------------------------------------- #
# Splitting the reply.
# --------------------------------------------------------------------------- #
def strip_wrappers(text: str, nonce: str, source: str) -> Tuple[str, List[str]]:
    """Remove echoed text markers and a code fence around the whole text that the source did not have."""
    warnings = []
    lines = text.strip("\n").splitlines()
    if lines and lines[0].strip() == f"<<<TEXT {nonce}":
        lines = lines[1:]
        warnings.append("the editor echoed the opening text marker; it was removed")
    if lines and lines[-1].strip() == f"TEXT {nonce}>>>":
        lines = lines[:-1]
        warnings.append("the editor echoed the closing text marker; it was removed")
    opener = re.match(r"^(`{3,}|~{3,})[\w-]*\s*$", lines[0]) if len(lines) >= 2 else None
    if opener and lines[-1].strip() == opener.group(1) and not source.lstrip().startswith(opener.group(1)):
        lines = lines[1:-1]
        warnings.append("the editor wrapped the text in a code fence; it was removed")
    return "\n".join(lines), warnings


def parse_notes(raw: str) -> Dict[str, object]:
    """`Purpose:`, `Changes:`, `Queries:` and `Kept:` from the notes; items are `- ` lines, `none` is empty."""
    notes: Dict[str, object] = {"changes": [], "queries": [], "kept": []}
    current = None
    for line in raw.splitlines():
        stripped = line.strip().strip("*").strip()
        label = re.match(r"^`?(Purpose|Changes|Queries|Kept)`?\s*:\s*`?(.*?)`?$", stripped, re.IGNORECASE)
        if label:
            current = label.group(1).lower()
            rest = label.group(2).strip()
            if current == "purpose":
                notes["purpose"] = rest.strip("` ")
                current = None
            elif rest and rest.lower().rstrip(".") != "none":
                notes[current].append(rest)
            continue
        if current and stripped:
            item = re.sub(r"^[-*•]\s+", "", stripped)
            if item.lower().rstrip(".") != "none":
                notes[current].append(item)
    return notes


def split_reply(raw: str, nonce: str, source: str, *, require_marker: bool = True) -> Reply:
    """The revised text and the notes. Raises ValueError with the cause when the reply is unusable."""
    if not raw or not raw.strip():
        raise ValueError("empty-reply")
    mark = f"<<<EDITOR-NOTES {nonce}>>>"
    count = raw.count(mark)
    if count == 0:
        raise ValueError("no-marker")
    head, _, tail = raw.partition(mark)
    text, warnings = strip_wrappers(head, nonce, source)
    if count > 1:
        warnings.append("the notes marker appears more than once; the text ends at the first one")
    if not text.strip():
        raise ValueError("empty-reply")
    if source.endswith("\n") and not text.endswith("\n"):
        text += "\n"
    return Reply(text=text, notes=parse_notes(tail), warnings=warnings)


# --------------------------------------------------------------------------- #
# Protected content.
# --------------------------------------------------------------------------- #
def protected(text: str) -> Dict[str, Counter]:
    frontmatter = FRONTMATTER_RE.match(text)
    body = text[frontmatter.end():] if frontmatter else text
    lines, blocks = scan_fences(body)
    prose = "\n".join(line for _, line in lines)
    inline = [m.group(0) for m in INLINE_CODE_RE.finditer(prose)]
    prose = INLINE_CODE_RE.sub(" ", prose)
    targets = [m.group(1) for m in LINK_TARGET_RE.finditer(prose)]
    bare = LINK_TARGET_RE.sub("] ", prose)
    return {"code block": Counter(blocks), "inline code": Counter(inline),
            "URL": Counter(URL_RE.findall(bare)), "link target": Counter(targets),
            "e-mail address": Counter(EMAIL_RE.findall(bare)),
            "placeholder": Counter(m.group(0) for m in PLACEHOLDER_RE.finditer(prose)),
            "tag": Counter(f"<{'/' if m.group(0).startswith('</') else ''}{m.group(1).lower()}>"
                           for m in TAG_RE.finditer(prose)),
            "frontmatter": Counter([frontmatter.group(1)] if frontmatter else [])}


def compare(source: str, revised: str, allow_cuts: bool) -> Tuple[List[str], List[str]]:
    """(findings, info): protected items changed or added; with allow_cuts, removals are only info.

    Inline code is compared by what it says, not by how often: a name mentioned once less, because the editor
    cut or merged a sentence, or once more is only info while it is in both texts.
    """
    findings, info = [], []
    src, out = protected(source), protected(revised)
    for kind in src:
        for item in src[kind] - out[kind]:
            removed_by_cut = allow_cuts and kind in CUTTABLE
            if kind == "inline code" and out[kind][item]:
                info.append(f"{kind} mentioned fewer times: {shorten(item)}")
                continue
            (info if removed_by_cut else findings).append(f"{kind} missing or changed: {shorten(item)}")
        for item in out[kind] - src[kind]:
            if kind == "inline code" and src[kind][item]:
                info.append(f"{kind} mentioned more times: {shorten(item)}")
                continue
            findings.append(f"{kind} not in the source: {shorten(item)}")
    return findings, info


def restore_blocks(source: str, revised: str) -> Tuple[str, List[str]]:
    """Put back fenced code blocks and the frontmatter that the editor altered.

    A block that matches some block of the source is left where the editor put it (a moved block is a
    legitimate change). Only blocks that match none are replaced, in order, by the source blocks that
    have no match, and only when the two counts agree, so each altered block pairs with one original.
    """
    restored = []
    src_fm, out_fm = FRONTMATTER_RE.match(source), FRONTMATTER_RE.match(revised)
    if src_fm and out_fm and src_fm.group(0) != out_fm.group(0):
        revised = src_fm.group(0) + revised[out_fm.end():]
        restored.append("frontmatter")
    src_blocks, out_blocks = scan_fences(source)[1], scan_fences(revised)[1]
    missing = Counter(src_blocks) - Counter(out_blocks)
    extra = Counter(out_blocks) - Counter(src_blocks)
    if not missing or sum(missing.values()) != sum(extra.values()):
        return revised, restored
    originals = []
    for block in src_blocks:  # the unmatched source blocks, in source order
        if missing[block] > 0:
            missing[block] -= 1
            originals.append(block)
    originals = iter(originals)
    pieces, position = [], 0
    for index, changed in enumerate(out_blocks, 1):
        at = revised.find(changed, position)
        pieces.append(revised[position:at])
        if extra[changed] > 0:
            extra[changed] -= 1
            pieces.append(next(originals))
            restored.append(f"code block {index}")
        else:
            pieces.append(changed)
        position = at + len(changed)
    pieces.append(revised[position:])
    return "".join(pieces), restored


def soft_checks(source: str, revised: str, translating: bool, allow_cuts: bool) -> List[Tuple[str, str]]:
    """Warnings on figures and length: reported, never grounds for rejection."""
    warnings = []
    missing = sorted(figures(source) - figures(revised))
    added = sorted(figures(revised) - figures(source))
    if missing and not allow_cuts:
        warnings.append(("numbers", "figures of the source not found in the revision (digits compared): "
                         + ", ".join(missing[:12])))
    if added:
        warnings.append(("numbers", "figures in the revision that the source does not have (digits compared): "
                         + ", ".join(added[:12])))
    words_in, words_out = word_count(source), word_count(revised)
    low, high = LENGTH_BAND_TRANSLATING if translating else LENGTH_BAND
    if words_in >= 40:
        ratio = words_out / words_in
        if ratio > high or (ratio < low and not allow_cuts):
            warnings.append(("length", f"the revision has {words_out} words against {words_in} in the source "
                                       f"({ratio:.2f}); the expected band is {low} to {high}"))
    return warnings


def check(source: str, revised: str, *, translating: bool = False, allow_cuts: bool = False) -> CheckResult:
    """Restore what can be restored, then compare. `text` is the revision to deliver."""
    text, restored = restore_blocks(source, revised)
    findings, info = compare(source, text, allow_cuts)
    return CheckResult(text=text, findings=findings, restored=restored, info=info,
                       warnings=soft_checks(source, text, translating, allow_cuts))


def notes_markdown(notes: Dict[str, object], purpose: Optional[str] = None) -> str:
    lines = []
    if notes.get("purpose") or purpose:
        lines += [f"Purpose: {notes.get('purpose') or purpose}", ""]
    for label in ("changes", "queries", "kept"):
        lines.append(f"{label.capitalize()}:")
        items = notes.get(label) or []
        lines += [f"- {item}" for item in items] if items else ["- none"]
        lines.append("")
    return "\n".join(lines)
