"""Harness `agy` (Google Antigravity CLI): one print-mode turn under a custom agent.

The system prompt is installed as a custom agent file in an empty workspace, with the default
components, tools, rules, skills, plugins and MCP servers left out; MCP, file and command tools are
also denied through --settings. agy 1.3.4 is the floor: below it an unknown --agent silently ran the
default coding agent. Below the floor, only --allow-degraded runs it, with the persona in the user
message under the default agent.
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
from pathlib import Path
from typing import List, Optional, Tuple

from er_run import Outcome, events
from er_text import ReviewError

NAME = "agy"
AGENT = "second-editor"
MIN_VERSION = (1, 3, 4)
OWN_TIMEOUT = True                    # agy has --print-timeout: the script's clock is a backstop
EFFORT_SUFFIX_RE = re.compile(r"-(low|medium|high|xhigh|max)$")
SETTINGS = {
    "toolPermission": "always-proceed",          # print mode cannot ask; every tool below is denied
    "permissions": {"deny": ["mcp(*)", "read_file(*)", "write_file(*)", "command(*)"]},
}
# The text travels as one argument of `agy -p`. Linux caps a single argument at 128 KiB (macOS allows
# more); stay under that on every system.
ARG_LIMIT_BYTES = 120_000
STALL_RE = re.compile(r"MCP: \d+ server\(s\) still connecting after \S+: (.+)")
TEXT_STEPS = ("user_input", "agent_response")   # anything else is a tool step or unknown: rejected
LEAKS = ("agy still lists three residual tools to the model (list_resources, read_resource, manage_task); "
         "the run denies them, and any tool call rejects the reply.",
         "agy keeps the conversation, with the text, in its own history on this machine.")


def available() -> bool:
    return shutil.which(NAME) is not None


def version() -> Optional[Tuple[int, ...]]:
    try:
        done = subprocess.run([NAME, "--version"], capture_output=True, text=True, timeout=20)
    except (OSError, subprocess.SubprocessError):
        return None
    match = re.search(r"(\d+)\.(\d+)\.(\d+)", done.stdout + done.stderr)
    return tuple(int(part) for part in match.groups()) if match else None


def check(allow_degraded: bool) -> Tuple[str, bool]:
    """(version, degraded). Raises ReviewError 2 when agy cannot run the persona."""
    found = version()
    shown = ".".join(map(str, found)) if found else "unknown"
    if found and found >= MIN_VERSION:
        return shown, False
    if allow_degraded:
        return shown, True
    floor = ".".join(map(str, MIN_VERSION))
    raise ReviewError(f"agy {shown} is older than {floor}, the first version that refuses an unknown custom "
                      f"agent instead of running its coding agent on the text. Run `agy update`, or pass "
                      f"--allow-degraded to send the persona in the user message (weaker isolation).",
                      2, "too-old")


def check_message(message: str) -> None:
    """Refuse, before anything runs, a message too large to pass as one command-line argument."""
    size = len(message.encode("utf-8"))
    if size > ARG_LIMIT_BYTES:
        raise ReviewError(f"the text is {size} bytes, more than agy can take as one argument "
                          f"({ARG_LIMIT_BYTES}): split the document by section, or use the claude or codex "
                          "harness, which read the text from stdin.", 1, "too-long")


def split_model(model: str, effort: str) -> Tuple[str, Optional[str], str]:
    """(model, --effort value or None, effective effort): a -high style suffix already sets the effort."""
    suffix = EFFORT_SUFFIX_RE.search(model)
    if suffix:
        return model, None, suffix.group(1)
    return model, effort, effort


def agent_file(prompt: str) -> str:
    return ("---\n"
            f"name: {AGENT}\n"
            "description: Second editor for prose revision.\n"
            "excludeDefaultComponents: true\n"
            "tools: []\nrules: []\nskills: []\nplugins: []\n"
            "inheritMcp: false\n"
            "---\n\n" + prompt)


def command(message: str, model: str, effort: str, run_dir: Path, timeout: int, degraded: bool) -> List[str]:
    model, effort_flag, _ = split_model(model, effort)
    cmd = [NAME, "-p", message]
    if not degraded:
        cmd += ["--agent", AGENT]
    cmd += ["--model", model]
    if effort_flag:
        cmd += ["--effort", effort_flag]
    return cmd + ["--output-format", "stream-json", "--disable-slash-commands", "--print-timeout", f"{timeout}s",
                  "--log-file", str(run_dir / "agy.log"), "--settings", json.dumps(SETTINGS)]


def prepare(run_dir: Path, prompt: str, message: str, model: str, effort: str, timeout: int,
            degraded: bool, **_: object) -> Tuple[List[str], Path, Optional[Path], List[str]]:
    """Write the agent file; return (command, working directory, stdin file or None, warnings)."""
    workspace = run_dir / "ws"
    if not degraded:
        agents = workspace / ".agents" / "agents"
        agents.mkdir(parents=True, exist_ok=True)
        (agents / f"{AGENT}.md").write_text(agent_file(prompt), encoding="utf-8")
    workspace.mkdir(parents=True, exist_ok=True)
    return command(message, model, effort, run_dir, timeout, degraded), workspace, None, []


def started(found: List[dict]) -> bool:
    """True once the trace shows a step: the turn has started (an MCP stall shows only `init`)."""
    return any("step_update" in event for event in found)


def outcome(run_dir: Path) -> Outcome:
    result = Outcome()
    for event in events(run_dir / "events.jsonl"):
        if event.get("event") == "init":
            result.agent = (event.get("init") or {}).get("agent")
        step = event.get("step_update") or {}
        kind = step.get("step_type")
        if kind and kind not in TEXT_STEPS and kind not in result.tool_calls:
            result.tool_calls.append(kind)
        if event.get("event") != "result":
            continue
        final = event.get("result") or {}
        result.reply = final.get("response")
        result.input_tokens = (final.get("usage") or {}).get("input_tokens")
        if final.get("status") != "SUCCESS" or final.get("finished_reason"):
            result.error = f"agy result status {final.get('status')}"
            for key in ("finished_reason", "error"):
                if final.get(key):
                    result.error += f", {key}: {final[key]}"
    return result


def diagnose(run_dir: Path) -> str:
    """A hint from agy's log about why the turn did not start, or an empty string."""
    log = run_dir / "agy.log"
    if not log.is_file():
        return ""
    stalled = STALL_RE.findall(log.read_text(encoding="utf-8", errors="replace"))
    if not stalled:
        return ""
    return (f" agy was still waiting for MCP server(s) to connect: {stalled[-1].strip()}."
            " A print-mode turn does not start until they do: repair them or run `agy mcp remove <name>`"
            " (`agy mcp disable` is not enough). That change is the user's decision.")


def leaks(degraded: bool, **_: object) -> List[str]:
    found = list(LEAKS)
    if degraded:
        found.insert(0, "degraded mode: the persona travels in the user message, under agy's default coding "
                        "agent with its own prompt, your agy rules and skills.")
    return found
