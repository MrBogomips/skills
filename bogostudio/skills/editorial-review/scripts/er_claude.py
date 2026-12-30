"""Harness `claude` (Claude Code): one print-mode turn with the persona as the whole system prompt.

--system-prompt-file replaces the built-in prompt; --safe-mode keeps CLAUDE.md, skills, plugins, hooks
and MCP servers out; --tools "" leaves no built-in tool. Two settings of the user still get past them: the
advisor (a second model, offered as a tool) and the automatic permission mode (its rules reach the editor).
The variable and the mode below turn them off. The text arrives on stdin.
"""
from __future__ import annotations

import shutil
import subprocess
from pathlib import Path
from typing import List, Optional, Tuple

from er_run import Outcome, events
from er_text import ReviewError

NAME = "claude"
PROMPT_FAMILY = "claude"  # prompts/family-claude.md: only this harness gets it
ENV = {"CLAUDE_CODE_DISABLE_ADVISOR_TOOL": "1"}
OWN_TIMEOUT = False
REQUIRED_FLAGS = ("--safe-mode", "--tools", "--permission-prompts")
LEAKS = ("Claude Code adds a context block with the signed-in account's e-mail address and environment "
         "details; no flag removes it under a custom system prompt.",)


def available() -> bool:
    return shutil.which(NAME) is not None


def check(allow_degraded: bool) -> Tuple[str, bool]:
    """(version, degraded=False). Raises ReviewError 2 when this Claude Code lacks the isolation flags."""
    try:
        shown = subprocess.run([NAME, "--version"], capture_output=True, text=True, timeout=20).stdout.split()
        helptext = subprocess.run([NAME, "--help"], capture_output=True, text=True, timeout=20).stdout
    except (OSError, subprocess.SubprocessError) as exc:
        raise ReviewError(f"cannot run `claude`: {exc}", 2, "not-installed") from None
    missing = [flag for flag in REQUIRED_FLAGS if flag not in helptext]
    if missing:
        raise ReviewError(f"this Claude Code lacks {', '.join(missing)}: without them CLAUDE.md, tools and the "
                          "user's plugins would reach the editor. Run `claude update`.", 2, "too-old")
    return (shown[0] if shown else "unknown"), False


def command(run_dir: Path, model: str, effort: str) -> List[str]:
    return [NAME, "-p", "--safe-mode", "--system-prompt-file", str(run_dir / "prompt.md"),
            "--tools", "", "--strict-mcp-config", "--disable-slash-commands", "--no-session-persistence",
            "--permission-mode", "dontAsk", "--permission-prompts", "none", "--model", model, "--effort", effort,
            "--output-format", "stream-json", "--verbose"]


def prepare(run_dir: Path, prompt: str, message: str, model: str, effort: str, timeout: int,
            degraded: bool, **_: object) -> Tuple[List[str], Path, Optional[Path], List[str]]:
    workspace = run_dir / "ws"
    workspace.mkdir(parents=True, exist_ok=True)
    (run_dir / "prompt.md").write_text(prompt, encoding="utf-8")
    (run_dir / "user.txt").write_text(message, encoding="utf-8")
    return command(run_dir, model, effort), workspace, run_dir / "user.txt", []


def started(found: List[dict]) -> bool:
    return bool(found)


def outcome(run_dir: Path) -> Outcome:
    result = Outcome()
    for event in events(run_dir / "events.jsonl"):
        kind = event.get("type")
        if kind == "system" and event.get("subtype") == "init":
            result.init_tools = [str(tool) for tool in event.get("tools") or []]
        elif kind == "assistant":
            for block in (event.get("message") or {}).get("content") or []:
                if isinstance(block, dict) and block.get("type") not in ("text", "thinking", "redacted_thinking"):
                    name = f"{block.get('type')}:{block.get('name', '?')}"
                    if name not in result.tool_calls:
                        result.tool_calls.append(name)
        elif kind == "result":
            result.reply = event.get("result")
            usage = event.get("usage") or {}
            result.input_tokens = sum(int(usage.get(key) or 0) for key in
                                      ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens"))
            if event.get("is_error") or event.get("subtype") != "success":
                result.error = f"claude result {event.get('subtype')}: {str(event.get('result') or '')[:300]}"
    return result


def diagnose(run_dir: Path) -> str:
    return ""


def leaks(**_: object) -> List[str]:
    return list(LEAKS)
