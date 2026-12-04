"""Model families and fitness: the same-family warning and the warning on a weak model.

The family is read from the model name, not from the harness (agy can also run Claude models). The
script never switches harness or model on these warnings: that choice is the user's.
"""
from __future__ import annotations

import os
import re
from typing import List, Optional, Tuple

WRITERS = ("claude", "gemini", "gpt", "human", "unknown")
GEMINI_RANK = ("hydrogen", "carbon", "neon", "argon")
GEMINI_MIN = "neon"


def family(model: str, harness: str) -> str:
    name = model.lower().strip()
    if name.startswith("gemini"):
        return "gemini"
    if name.startswith("claude") or re.match(r"(opus|sonnet|haiku|fable)\b", name):
        return "claude"
    if name.startswith(("gpt", "codex")) or re.match(r"o\d", name) or (harness == "codex" and name == "default"):
        return "gpt"
    return "unknown"


def host_family() -> Optional[str]:
    """The family of the agent running this script, when its environment says so."""
    if os.environ.get("CLAUDECODE"):
        return "claude"
    if os.environ.get("CODEX_SANDBOX") or os.environ.get("CODEX_THREAD_ID"):
        return "gpt"
    return None


def fitness_warning(model: str, harness: str) -> str:
    """Why the model is a poor fit for editorial work, or an empty string. It still runs."""
    name = model.lower().strip()
    if family(model, harness) == "gemini":
        tier = re.fullmatch(r"gemini-4-([a-z]+)(?:-[a-z]+)?", name)
        if tier and tier.group(1) in GEMINI_RANK and \
                GEMINI_RANK.index(tier.group(1)) < GEMINI_RANK.index(GEMINI_MIN):
            return f"{model} is below gemini-4-{GEMINI_MIN}: expect a flatter voice and more calques."
        if re.match(r"gemini-[0-3](?:[.-]|$)", name):
            return f"{model} is older than Gemini 4 {GEMINI_MIN.capitalize()}."
        return ""
    if family(model, harness) == "claude" and re.search(r"haiku|sonnet", name):
        return f"{model} is not the top Claude class (Opus or Fable) that this review is tuned for."
    if family(model, harness) == "gpt" and re.search(r"mini|nano", name):
        return f"{model} is a small model: the revision is judgement over the whole text."
    return ""


def same_family_warning(writer: str, editor_family: str, others: List[str]) -> Optional[Tuple[str, str]]:
    """(code, message) when the editor shares the writer's model family, else None."""
    alternatives = f" Other installed harnesses: {', '.join(others)}." if others else ""
    if writer == editor_family and writer not in ("human", "unknown"):
        return ("same-family", f"The editor is a {editor_family} model and the text was written with a "
                               f"{writer} model: it shares the habits this review is meant to catch.{alternatives}")
    if writer == "unknown" and editor_family != "unknown" and host_family() == editor_family:
        return ("possible-same-family", f"The editor is a {editor_family} model, like the agent that asked for "
                                        f"the review; if that agent wrote the text, they share habits.{alternatives}")
    return None
