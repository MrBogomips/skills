"""Process control shared by the three harnesses: environment, start watchdog, timeout, kill, diagnosis.

The harness runs in its own process group, so a kill also reaches its MCP servers and helpers. A turn
that shows no start within START_TIMEOUT_SECONDS (most often an MCP server that never connects) is
killed. The run directory is kept when anything fails, for the stream and the log.
"""
from __future__ import annotations

import json
import os
import re
import signal
import subprocess
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Callable, Dict, List, Optional, Sequence

START_TIMEOUT_SECONDS = 90
BACKSTOP_SECONDS = 60                # beyond a harness's own print timeout
POLL_SECONDS = 2
GUARD_ENV = "EDITORIAL_REVIEW_ACTIVE"   # set on the child: a nested run of this skill refuses to start

# Variables that tie a child to the host's own Claude Code session. Authentication and provider
# variables (ANTHROPIC_*, CLAUDE_CODE_OAUTH_TOKEN, CLAUDE_CODE_USE_*) are kept.
SESSION_ENV = ("CLAUDECODE", "CLAUDE_PID", "CLAUDE_EFFORT", "AI_AGENT", "CLAUDE_CODE_ENTRYPOINT",
               "CLAUDE_CODE_SSE_PORT", "CLAUDE_CODE_SESSION_ID", "CLAUDE_CODE_CHILD_SESSION",
               "CLAUDE_CODE_SESSION_ATTENDED", "CLAUDE_CODE_CHILD_NOTES_DIR", "CLAUDE_CODE_BRIDGE_SESSION_ID",
               "CLAUDE_CODE_EXECPATH", "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS", "CLAUDE_CODE_MESSAGING_SOCKET",
               "CLAUDE_CODE_MESSAGING_TOKEN", "CLAUDE_CODE_SAFE_MODE")

SIGN_IN_RE = re.compile(r"\b(401|403|unauthenticated|unauthori[sz]ed|not logged in|log ?in again|sign ?in|"
                        r"login required|invalid api key|authentication)\b", re.IGNORECASE)
QUOTA_RE = re.compile(r"\b(429|quota|rate.?limit|usage limit|credits?|resource.?exhausted)\b", re.IGNORECASE)
# HTTP 5xx only with its context, so a timeout of 500s or a token count is not read as a server error.
TRANSIENT_RE = re.compile(r"\b(?:http|status|code|error)[ :=]*5\d\d\b|\b5\d\d (?:service unavailable|internal "
                          r"server error|bad gateway|gateway timeout)\b|\b(overloaded|service unavailable|"
                          r"econnreset|etimedout|connection (?:reset|refused|closed)|network error)\b", re.IGNORECASE)
SECRET_RE = re.compile(r"\b(sk-[\w-]{16,}|AIza[\w-]{30,}|ya29\.[\w.-]{20,}|eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]+|"
                       r"gh[pousr]_\w{20,}|[A-Za-z0-9_\-]{40,})\b")


class NotStarted(Exception):
    """The harness showed no start within START_TIMEOUT_SECONDS and was killed."""


@dataclass
class Outcome:
    """What a finished run left in its stream."""

    reply: Optional[str] = None
    error: Optional[str] = None
    tool_calls: List[str] = field(default_factory=list)
    agent: Optional[str] = None
    input_tokens: Optional[int] = None
    init_tools: List[str] = field(default_factory=list)
    warnings: List[str] = field(default_factory=list)


def child_env(extra: Optional[Dict[str, str]] = None) -> Dict[str, str]:
    env = {key: value for key, value in os.environ.items() if key not in SESSION_ENV}
    env[GUARD_ENV] = "1"
    env.update(extra or {})
    return env


def events(path: Path) -> List[dict]:
    """The JSON objects of a JSONL stream; other lines are skipped."""
    if not path.is_file():
        return []
    found = []
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if isinstance(event, dict):
            found.append(event)
    return found


def scrub(text: str) -> str:
    """An error message fit to echo: home path shortened, token-shaped strings masked."""
    home = str(Path.home())
    text = text.replace(home, "~") if home not in ("", "/") else text
    return SECRET_RE.sub("[redacted]", text)


def tail(path: Path, lines: int = 6) -> str:
    if not path.is_file():
        return ""
    found = [line for line in path.read_text(encoding="utf-8", errors="replace").splitlines() if line.strip()]
    return scrub(" | ".join(found[-lines:]))


def classify(message: str) -> str:
    """The cause of a harness failure from its message: timeout, sign-in, quota, transient or harness-error."""
    if "print_timeout" in message:
        return "timeout"
    if SIGN_IN_RE.search(message):
        return "sign-in"
    if QUOTA_RE.search(message):
        return "quota"
    if TRANSIENT_RE.search(message):
        return "transient"
    return "harness-error"


def kill(proc: subprocess.Popen) -> None:
    """Kill the harness and every process in its group."""
    try:
        os.killpg(proc.pid, signal.SIGKILL)
    except (ProcessLookupError, PermissionError):
        proc.kill()
    proc.wait()


def reap_group(proc: subprocess.Popen) -> None:
    """Kill what is left of the harness's process group after it exited on its own."""
    try:
        os.killpg(proc.pid, signal.SIGKILL)
    except (ProcessLookupError, PermissionError):
        pass


def watch(proc: subprocess.Popen, stream: Path, started: Callable[[List[dict]], bool],
          deadline_s: int, started_at: float) -> int:
    """Wait for the harness to exit; raise NotStarted or TimeoutExpired when a clock runs out."""
    seen = False
    while True:
        try:
            return proc.wait(timeout=POLL_SECONDS)
        except subprocess.TimeoutExpired:
            pass
        elapsed = time.monotonic() - started_at
        seen = seen or started(events(stream))
        if not seen and elapsed > START_TIMEOUT_SECONDS:
            raise NotStarted()
        if elapsed > deadline_s:
            raise subprocess.TimeoutExpired("harness", deadline_s)


def launch(cmd: Sequence[str], cwd: Path, run_dir: Path, *, stdin_path: Optional[Path],
           started: Callable[[List[dict]], bool], deadline_s: int, env: Dict[str, str]) -> int:
    """Run the harness, its stdout to run_dir/events.jsonl and stderr to run_dir/stderr.txt."""
    stream, errors = run_dir / "events.jsonl", run_dir / "stderr.txt"
    started_at = time.monotonic()
    stdin = stdin_path.open("rb") if stdin_path else subprocess.DEVNULL
    try:
        with stream.open("w") as out, errors.open("w") as err:
            proc = subprocess.Popen(list(cmd), cwd=str(cwd), stdin=stdin, stdout=out, stderr=err, env=env,
                                    start_new_session=True)
            try:
                code = watch(proc, stream, started, deadline_s, started_at)
            except BaseException:  # watchdog, timeout, signal or a watcher failure: never leave it running
                kill(proc)
                raise
            reap_group(proc)  # helpers (MCP servers, exec servers) must not outlive the harness
            return code
    finally:
        if stdin_path:
            stdin.close()
