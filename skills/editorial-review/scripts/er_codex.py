"""Harness `codex` (OpenAI Codex CLI): one `codex exec` turn with the persona as the base instructions.

model_instructions_file replaces the base prompt; the user configuration, project AGENTS.md, skills
list and injected sections are switched off, and every tool feature codex lets the run disable is
disabled. Known residue: the user's own AGENTS.md and the exec, wait and collaboration tools.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
from pathlib import Path
from typing import List, Optional, Set, Tuple

from er_config import DEFAULT_MODEL
from er_run import Outcome, events
from er_text import ReviewError

NAME = "codex"
OWN_TIMEOUT = False
REQUIRED_FLAGS = ("--ignore-user-config", "--ephemeral", "--output-last-message")
DISABLE = ("plugins", "apps", "shell_tool", "unified_exec", "view_image", "image_generation", "multi_agent",
           "tool_suggest", "hooks", "browser_use", "computer_use", "goals", "sleep_tool")
SECTIONS_OFF = ("project_doc_max_bytes=0", "include_permissions_instructions=false",
                "include_apps_instructions=false", "include_collaboration_mode_instructions=false",
                "include_environment_context=false", "skills.include_instructions=false")
TEXT_ITEMS = ("agent_message", "reasoning")   # any other item is a tool call: rejected


def available() -> bool:
    return shutil.which(NAME) is not None


def check(allow_degraded: bool) -> Tuple[str, bool]:
    try:
        shown = subprocess.run([NAME, "--version"], capture_output=True, text=True, timeout=20).stdout.split()
        helptext = subprocess.run([NAME, "exec", "--help"], capture_output=True, text=True, timeout=20).stdout
    except (OSError, subprocess.SubprocessError) as exc:
        raise ReviewError(f"cannot run `codex`: {exc}", 2, "not-installed") from None
    missing = [flag for flag in REQUIRED_FLAGS if flag not in helptext]
    if missing:
        raise ReviewError(f"this codex lacks {', '.join(missing)}: run `codex update`.", 2, "too-old")
    return (shown[-1] if shown else "unknown"), False


def known_features() -> Optional[Set[str]]:
    """Feature names this codex knows, or None when the list cannot be read."""
    try:
        done = subprocess.run([NAME, "features", "list"], capture_output=True, text=True, timeout=20)
    except (OSError, subprocess.SubprocessError):
        return None
    if done.returncode != 0:
        return None
    names = {line.split()[0] for line in done.stdout.splitlines() if line.strip()}
    return names or None


def command(run_dir: Path, model: str, effort: str, user_config: str,
            features: Optional[Set[str]] = None) -> List[str]:
    cmd = [NAME, "exec"]
    if user_config != "keep":
        cmd.append("--ignore-user-config")
    cmd += ["--ignore-rules", "--skip-git-repo-check", "--ephemeral", "-s", "read-only", "-C", str(run_dir / "ws"),
            "-c", "model_instructions_file=" + json.dumps(str(run_dir / "prompt.md")),
            "-c", "model_reasoning_effort=" + json.dumps(effort)]
    for key in SECTIONS_OFF:
        cmd += ["-c", key]
    for feature in DISABLE:  # only names this codex confirms: an unknown name would fail the run
        if features and feature in features:
            cmd += ["--disable", feature]
    if model and model != DEFAULT_MODEL:
        cmd += ["-m", model]
    return cmd + ["--json", "-o", str(run_dir / "reply.txt"), "-"]


def prepare(run_dir: Path, prompt: str, message: str, model: str, effort: str, timeout: int,
            degraded: bool, user_config: str = "ignore",
            **_: object) -> Tuple[List[str], Path, Optional[Path], List[str]]:
    workspace = run_dir / "ws"
    workspace.mkdir(parents=True, exist_ok=True)
    (run_dir / "prompt.md").write_text(prompt, encoding="utf-8")
    (run_dir / "user.txt").write_text(message, encoding="utf-8")
    features = known_features()
    warnings = [] if features else ["`codex features list` could not be read, so no tool feature was disabled: "
                                    "codex tool isolation is partial for this run (any tool call still rejects "
                                    "the reply)."]
    return command(run_dir, model, effort, user_config, features), workspace, run_dir / "user.txt", warnings


def started(found: List[dict]) -> bool:
    return any(event.get("type") == "turn.started" for event in found)


def outcome(run_dir: Path) -> Outcome:
    result = Outcome()
    last_message = None
    for event in events(run_dir / "events.jsonl"):
        kind = event.get("type", "")
        item = event.get("item") or {}
        if kind.startswith("item.") and item.get("type") and item["type"] not in TEXT_ITEMS:
            if item["type"] not in result.tool_calls:
                result.tool_calls.append(item["type"])
        if kind == "item.completed" and item.get("type") == "agent_message":
            last_message = item.get("text")
        elif kind == "turn.completed":
            result.input_tokens = (event.get("usage") or {}).get("input_tokens")
        elif kind in ("turn.failed", "error"):
            detail = event.get("error") or event.get("message") or event
            result.error = f"codex {kind}: {str(detail)[:300]}"
    reply_file = run_dir / "reply.txt"
    result.reply = reply_file.read_text(encoding="utf-8") if reply_file.is_file() else last_message
    return result


def diagnose(run_dir: Path) -> str:
    return ""


def user_agents_file() -> Path:
    home = os.environ.get("CODEX_HOME", "").strip() or str(Path.home() / ".codex")
    return Path(home).expanduser() / "AGENTS.md"


def leaks(user_config: str = "ignore", **_: object) -> List[str]:
    found = ["codex keeps its exec, wait and collaboration tools available to the model; the run is read-only "
             "and any tool call rejects the reply."]
    if user_agents_file().is_file():
        found.insert(0, f"codex loads your user instructions file ({user_agents_file().name} in the codex home) "
                        "into every run; no flag keeps it out, and its rules reach the editor.")
    if user_config == "keep":
        found.append("codex_user_config is `keep`: your codex configuration loads, with its MCP servers and hooks.")
    return found
