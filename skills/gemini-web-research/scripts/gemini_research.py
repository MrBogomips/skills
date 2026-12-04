#!/usr/bin/env python3
"""Run one round of Gemini web research: one agy job per question, all in parallel.

Usage: gemini_research.py '<question 1>' '<question 2>' ...

Each job runs a Gemini model (default gemini-4-hydrogen-high, override with the environment
variable GEMINI_RESEARCH_MODEL) in agy print mode. The worker must search,
read the pages it cites with read_page.py, and back every claim with a verbatim quote. The script reads
the job's trace and checks that:
  - the worker called search_web (a job with no search fails),
  - the worker read at least one page (a job that read none fails),
  - each claim's URL is a page the worker read,
  - each claim's quote appears in the text of the pages it read,
  - every URL in the answer was read.
Prints one checked report per question. Traces are kept in the run directory printed
at the top.

Isolation: the workers' workspace holds a custom agent (research-worker) that keeps agy's own prompt and tools but
loads none of the user's skills, plugins, rules or MCP servers. agy older than AGENT_MIN_VERSION has no custom
agents, so there the workers run as before and the round says so.

There is no separate test call to agy: each job watches its own turn. A turn that has not
started within START_TIMEOUT_SECONDS (most often an MCP server configured in agy that never
connects) is killed. A job whose turn never started failed on agy's setup, not on the research.

Exit status: 0 all jobs succeeded; 1 some jobs failed; 2 agy is not installed, or every job
failed on agy's setup (the reason goes to stderr, no report is printed).
"""

import concurrent.futures
import datetime
import json
import os
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time
from pathlib import Path

MODEL = os.environ.get("GEMINI_RESEARCH_MODEL") or "gemini-4-hydrogen-high"
JOB_TIMEOUT_SECONDS = 900
START_TIMEOUT_SECONDS = 90
BACKSTOP_SECONDS = 60
POLL_SECONDS = 2
MAX_PAGES = 6
MAX_SEARCHES = 8
READER = Path(__file__).resolve().parent / "read_page.py"

# Each agy turn runs with only what the job needs, whatever the user's own agy settings are:
# no slash commands or skills, no MCP tools, no file writes, and no terminal command that fetches
# pages behind the checker's back or changes the machine. Terminal commands must stay approved
# without a prompt and outside agy's sandbox: print mode cannot ask, and the sandbox has no network.
AGY_SETTINGS = {
    "toolPermission": "always-proceed",
    "permissions": {"deny": [
        "mcp(*)", "write_file(*)",
        "command(curl)", "command(wget)", "command(rm)", "command(sudo)", "command(ssh)", "command(git)",
    ]},
}

# The workers' own agent, written into the workspace: it keeps agy's default prompt, lists the only tools the job
# needs (search and the terminal that runs the page reader; a custom agent with no `tools:` list gets no terminal)
# and cuts what the user's setup would add (skills, plugins, rules, MCP servers), which agy otherwise loads from
# ~/.gemini. Measured on agy 1.5.24: a one-word turn cost 15,915 input tokens without it and 7,806 with it.
# --agent needs agy 1.3.4: an older agy ignores the project agent, so there the job runs as before.
AGENT_NAME = "research-worker"
AGENT_FILE = Path(".agents") / "agents" / f"{AGENT_NAME}.md"
AGENT_MIN_VERSION = (1, 3, 4)
AGENT_DEFINITION = f"""---
name: {AGENT_NAME}
description: Web research worker. Follows the task in the user message.
tools: [search_web, run_command, command_status]
skills: []
plugins: []
rules: []
inheritMcp: false
---

# Web research worker

Do the task in the user message with the tools you have.
"""
VERSION_RE = re.compile(r"(\d+)\.(\d+)\.(\d+)")

SCHEMA = {
    "type": "object",
    "properties": {
        "answer": {"type": "string"},
        "claims": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "claim": {"type": "string"},
                    "url": {"type": "string"},
                    "quote": {"type": "string"},
                },
                "required": ["claim", "url", "quote"],
            },
        },
        "unconfirmed": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["answer", "claims", "unconfirmed"],
}

PROMPT = """You are a web research worker. Answer the question below from live web sources.

Question: {question}

Rules:
1. Call search_web before writing anything, at least twice and at most {max_searches} times, with different queries, even if you think you already know the answer. Your memory is not a source.
2. Read pages only with this exact terminal command, one page per call: python3 {reader} '<url>'
   Run it from the current directory, where the file is.
   Run no other terminal commands, do not use read_url_content, and use no browser. Read at most {max_pages} pages, each once, chosen from your search results. For a file in a GitHub repository, read its raw.githubusercontent.com URL. Prefer primary sources: official docs, the project's own repository, release notes, the original announcement or paper. Use blogs, forums and aggregators only for what primary sources do not cover.
3. Every claim must come from a page you read in this session. Give the exact URL you read and a verbatim quote of 5 to 30 words from that page's output, copied character for character. Search result snippets are not quotable.
4. Never guess a URL, repository owner, version, date, price or number. Anything you could not confirm on a page you read goes in "unconfirmed".
5. When dates matter, say whether a date is the page's publication date or the date of the event.
6. Create, edit or delete no files.

Return JSON:
- "answer": a concise markdown answer of at most 250 words. Link only URLs you read.
- "claims": one entry per substantive fact in the answer: {{"claim", "url", "quote"}}.
- "unconfirmed": things the question asks about that you could not confirm.
"""

OK, FAILED, SETUP = "ok", "failed", "setup"  # job outcomes; SETUP: agy never started the turn


LIVE = set()  # agy processes still running; they are in their own process groups, so main() stops them
LIVE_LOCK = threading.Lock()  # guards LIVE and STOPPING, so no agy can start after kill_all()
STOPPING = threading.Event()


class TurnNotStarted(Exception):
    """agy did not start the turn within START_TIMEOUT_SECONDS and was killed."""


class RoundStopped(Exception):
    """The round was interrupted before this job launched agy."""


URL_RE = re.compile(r"https?://[^\s)\]>\"'`]+")
STALL_RE = re.compile(r"MCP: \d+ server\(s\) still connecting after \S+: (.+)")
SAVED_OUTPUT_RE = re.compile(r"file://(\S+?output\.txt)")
AGY_ERROR_RE = re.compile(r"^error:.*", re.MULTILINE)
FENCED_BLOCK_RE = re.compile(r"^[ \t]*```[\w-]*[ \t]*\n(.*?)\n[ \t]*```[ \t]*$", re.DOTALL | re.MULTILINE)


def normalize_text(text):
    return " ".join(re.sub(r"[^0-9a-z]+", " ", text.lower()).split())


def normalize_url(url):
    url = url.split("#", 1)[0].rstrip(".,;:")
    url = re.sub(r"^http://", "https://", url)
    url = re.sub(r"^https://www\.", "https://", url)
    return url.rstrip("/")


def read_trace(trace_path):
    """Return (search count, opened URLs, fetched text, final response, error)."""
    searches = 0
    opened = set()
    fetched = []
    response = None
    error = None
    for line in trace_path.read_text(errors="replace").splitlines():
        try:
            event = json.loads(line)
        except json.JSONDecodeError:
            continue
        if not isinstance(event, dict):
            continue
        step = event.get("step_update")
        if step and step.get("step_type") == "tool" and step.get("state") == "DONE":
            info = step.get("tool_info") or {}
            name = info.get("name") or step.get("tool_name")
            output = info.get("output") or ""
            if name == "search_web":
                searches += 1
            command = json.dumps(info.get("parameters") or {})
            if name == "run_command" and READER.name in command:
                for url in URL_RE.findall(command):
                    opened.add(normalize_url(url))
                fetched.append(output)
                for saved in SAVED_OUTPUT_RE.findall(output):
                    saved_path = Path(saved)
                    if saved_path.is_file():
                        fetched.append(saved_path.read_text(errors="replace"))
        if event.get("event") == "result":
            result = event["result"]
            if result.get("status") != "SUCCESS":
                error = f"agy result status {result.get('status')}"
                if result.get("error"):
                    error += f": {result['error']}"
            response = result.get("response")
    return searches, opened, normalize_text("\n".join(fetched)), response, error


def turn_started(trace_path):
    """Return True once agy's trace shows a step: the turn has started."""
    if not trace_path.is_file():
        return False
    for line in trace_path.read_text(errors="replace").splitlines():
        try:
            event = json.loads(line)
        except json.JSONDecodeError:
            continue
        if isinstance(event, dict) and "step_update" in event:
            return True
    return False


def call_agy(prompt, trace_path, cwd, timeout, extra=()):
    """Run one agy print-mode turn, streaming its output to trace_path. Return the exit code.

    agy ends the turn itself after `timeout` seconds; the backstop kills it a little later
    (subprocess.TimeoutExpired). A turn that has not started within START_TIMEOUT_SECONDS
    is killed (TurnNotStarted). agy's own log goes next to the trace, where diagnose() reads it.
    """
    cmd = [
        "agy", "-p", prompt, "--model", MODEL, "--output-format", "stream-json",
        "--print-timeout", f"{timeout}s", "--log-file", str(trace_path.with_suffix(".log")),
        "--disable-slash-commands", "--settings", json.dumps(AGY_SETTINGS), *extra,
    ]
    started_at = time.monotonic()
    with trace_path.open("w") as trace:
        with LIVE_LOCK:  # launch and register in one step, so kill_all() never misses a process
            if STOPPING.is_set():
                raise RoundStopped()
            proc = subprocess.Popen(
                cmd, cwd=cwd, stdin=subprocess.DEVNULL, stdout=trace, stderr=subprocess.STDOUT, text=True,
                start_new_session=True,  # its own process group, so kill() also stops the MCP servers it spawned
            )
            LIVE.add(proc)
        try:
            return watch(proc, trace_path, timeout, started_at)
        except BaseException:  # the watchdog fired, or the watcher itself failed: never leave agy running
            kill(proc)
            raise
        finally:
            with LIVE_LOCK:
                LIVE.discard(proc)


def watch(proc, trace_path, timeout, started_at):
    """Wait for agy to exit, killing it if the turn never starts or outlives its timeout."""
    started = False
    while True:
        try:
            return proc.wait(timeout=POLL_SECONDS)
        except subprocess.TimeoutExpired:
            pass
        elapsed = time.monotonic() - started_at
        started = started or turn_started(trace_path)
        if not started and elapsed > START_TIMEOUT_SECONDS:
            raise TurnNotStarted()
        if elapsed > timeout + BACKSTOP_SECONDS:
            raise subprocess.TimeoutExpired("agy", timeout + BACKSTOP_SECONDS)


def kill(proc):
    """Kill agy and every process in its group."""
    try:
        os.killpg(proc.pid, signal.SIGKILL)
    except (ProcessLookupError, PermissionError):
        proc.kill()
    proc.wait()


def kill_all():
    """Kill every agy process still running, with its children, and launch no more."""
    with LIVE_LOCK:
        STOPPING.set()
        procs = list(LIVE)
    for proc in procs:
        kill(proc)


def on_signal(signum, frame):
    raise SystemExit(128 + signum)


def run_agy(question, trace_path, cwd):
    """Run one research job. Return the exit code."""
    prompt = PROMPT.format(question=question, max_pages=MAX_PAGES, max_searches=MAX_SEARCHES, reader=READER.name)
    extra = ["--json-schema", json.dumps(SCHEMA)]
    if (Path(cwd) / AGENT_FILE).is_file():  # written by main() only for an agy that supports custom agents
        extra += ["--agent", AGENT_NAME]
    return call_agy(prompt, trace_path, cwd, JOB_TIMEOUT_SECONDS, extra)


def agy_version():
    """Return agy's version as a tuple of ints, or None if it cannot be read."""
    try:
        out = subprocess.run(["agy", "--version"], capture_output=True, text=True, timeout=30, stdin=subprocess.DEVNULL)
    except (OSError, subprocess.TimeoutExpired):
        return None
    match = VERSION_RE.search(out.stdout)
    return tuple(int(part) for part in match.groups()) if match else None


def install_agent(run_dir):
    """Write the workers' agent into the workspace. Return the isolation line for the round's header."""
    version = agy_version()
    if version is None or version < AGENT_MIN_VERSION:
        found = ".".join(map(str, version)) if version else "an unreadable version"
        need = ".".join(map(str, AGENT_MIN_VERSION))
        return (f"Isolation: off, agy is {found} and custom agents need {need} (`agy update`): the workers "
                "load your agy skills, plugins, rules and MCP servers.")
    path = run_dir / AGENT_FILE
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(AGENT_DEFINITION)
    return (f"Isolation: custom agent {AGENT_NAME}, without your agy skills, plugins, rules and MCP servers. "
            "agy's own prompt and its settings notice stay.")


def diagnose(trace_path):
    """Return a hint from agy's log or the trace's own error line about why the turn stalled, or an empty string."""
    log_path = trace_path.with_suffix(".log")
    stalled = STALL_RE.findall(log_path.read_text(errors="replace")) if log_path.is_file() else []
    if stalled:
        return (f" agy was still waiting for MCP server(s) to connect: {stalled[-1].strip()}."
                " A print-mode turn does not start until they do: repair them or run `agy mcp remove <name>`"
                " (`agy mcp disable` is not enough).")
    errors = AGY_ERROR_RE.findall(trace_path.read_text(errors="replace")) if trace_path.is_file() else []
    return f" agy said: {errors[-1].strip()}." if errors else ""  # e.g. "error: unknown agent ..."


def check_report(text):
    """Parse one JSON text and shape-check it as the worker's report. Raise ValueError if it is malformed."""
    try:
        report = json.loads(text)
    except (json.JSONDecodeError, TypeError):
        raise ValueError("final response is not the required JSON")
    if not isinstance(report, dict):
        raise ValueError("final response is not a JSON object")
    if not isinstance(report.get("answer"), str):
        raise ValueError('report field "answer" is missing or not a string')
    unconfirmed = report.get("unconfirmed")
    if not isinstance(unconfirmed, list) or not all(isinstance(i, str) for i in unconfirmed):
        raise ValueError('report field "unconfirmed" is missing or not a list of strings')
    claims = report.get("claims")
    if not isinstance(claims, list):
        raise ValueError('report field "claims" is missing or not a list')
    for number, claim in enumerate(claims, 1):
        ok = isinstance(claim, dict) and all(isinstance(claim.get(k), str) for k in ("claim", "url", "quote"))
        if not ok:
            raise ValueError(f"claim {number} lacks string fields claim, url, quote")
    return report


def parse_report(response):
    """Return the worker's report: the whole reply if it is bare JSON, else the last Markdown-fenced block that is
    a valid report (agy repeats the final answer when it is forced to answer again, and some models fence it).
    Raise ValueError if none is valid."""
    if not isinstance(response, str):
        raise ValueError("final response is not the required JSON")
    blocks = FENCED_BLOCK_RE.findall(response)[::-1]  # last first
    errors = []
    for text in [response] + blocks:
        try:
            return check_report(text)
        except ValueError as exc:
            errors.append(exc)
    raise errors[1] if blocks else errors[0]  # a fenced reply is judged by its last block


def check_claim(claim, opened, fetched):
    """Return the list of problems with one claim (empty means OK)."""
    problems = []
    if normalize_url(claim["url"]) not in opened:
        problems.append("URL was never read")
    quote = normalize_text(claim["quote"])
    if len(quote.split()) < 5:
        problems.append("quote is under 5 words")
    elif quote not in fetched:
        problems.append("quote not found in pages read")
    return problems


def render_report(report, opened, fetched):
    """Return (markdown lines, flagged count) for a well-formed report."""
    lines = [report["answer"].strip(), "", "### Claims", ""]
    flagged = 0
    for number, claim in enumerate(report["claims"], 1):
        problems = check_claim(claim, opened, fetched)
        mark = "OK" if not problems else "FLAG (" + "; ".join(problems) + ")"
        flagged += bool(problems)
        lines += [f"{number}. [{mark}] {claim['claim']}", f"   {claim['url']}", f"   > {claim['quote']}"]
    if not report["claims"]:
        lines.append("FLAG: the worker returned no sourced claims.")
        flagged += 1

    unopened = sorted({u for u in URL_RE.findall(report["answer"]) if normalize_url(u) not in opened})
    if unopened:
        lines += ["", "### URLs in the answer that were never read (FLAG)", ""]
        lines += [f"- {u}" for u in unopened]
        flagged += len(unopened)

    if report["unconfirmed"]:
        lines += ["", "### Unconfirmed", ""]
        lines += [f"- {item}" for item in report["unconfirmed"]]
    lines += ["", f"Checks: {len(report['claims'])} claims, {flagged} flagged.", ""]
    return lines, flagged


def trace_failure(returncode, error, searches, opened, response):
    """Return why a job's trace disqualifies it, or None."""
    if error:
        return error
    if returncode != 0:
        return f"agy exited {returncode}"
    if searches == 0:
        return "the worker ran no web search, so its answer came from memory"
    if not opened:
        return "the worker read no pages, so its answer came from search snippets or memory"
    if response is None:
        return "no final response in the trace"
    return None


def run_job(index, question, run_dir):
    """Run and check one job. Return (OK | FAILED | SETUP, report text). Never raises."""
    trace_path = run_dir / f"job-{index}.jsonl"
    started = time.monotonic()
    lines = [f"## Job {index}: {question}", ""]
    try:
        returncode = run_agy(question, trace_path, run_dir)
        seconds = round(time.monotonic() - started)
        searches, opened, fetched, response, error = read_trace(trace_path)
        header = f"{searches} searches · {len(opened)} pages read · {seconds}s · trace {trace_path}"
        failure = trace_failure(returncode, error, searches, opened, response)
        if failure is None:
            report = parse_report(response)
    except TurnNotStarted:
        failure, header = f"the agy turn did not start within {START_TIMEOUT_SECONDS}s", f"trace {trace_path}"
    except subprocess.TimeoutExpired:
        failure, header = f"agy did not finish within {JOB_TIMEOUT_SECONDS}s", f"trace {trace_path}"
    except ValueError as exc:
        failure = str(exc)
    except Exception as exc:  # one bad job must not abort the round
        failure, header = f"unexpected {type(exc).__name__}: {exc}", f"trace {trace_path}"
    if failure:
        status = FAILED if turn_started(trace_path) else SETUP
        return status, "\n".join(lines + [f"FAILED: {failure}.{diagnose(trace_path)} {header}", ""])
    body, _ = render_report(report, opened, fetched)
    return OK, "\n".join(lines + [header, ""] + body)


def main():
    questions = sys.argv[1:]
    if not questions:
        sys.exit("usage: gemini_research.py '<question 1>' '<question 2>' ...")
    if shutil.which("agy") is None:
        print("gemini_research: agy not found on PATH; install the Antigravity CLI and log in.", file=sys.stderr)
        sys.exit(2)
    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    run_dir = Path(tempfile.mkdtemp(prefix=f"gemini-research-{stamp}-"))
    shutil.copy(READER, run_dir / READER.name)  # the workers' workspace holds the page reader and nothing else
    isolation = install_agent(run_dir)
    print(f"# Gemini research round: {len(questions)} jobs, {MODEL}\nRun directory: {run_dir}\n{isolation}\n", flush=True)

    for signum in (signal.SIGTERM, signal.SIGHUP):  # the jobs no longer get these from the terminal
        signal.signal(signum, on_signal)
    pool = concurrent.futures.ThreadPoolExecutor(max_workers=len(questions))
    try:
        jobs = [pool.submit(run_job, i, q, run_dir) for i, q in enumerate(questions, 1)]
        results = [job.result() for job in jobs]
    finally:  # interrupted or terminated: the jobs are in their own process groups, so stop them here
        kill_all()
        pool.shutdown(cancel_futures=True)

    if all(status == SETUP for status, _ in results):
        reason = results[0][1].split("FAILED: ", 1)[-1].strip()
        reason = reason[:1].upper() + reason[1:]
        print(f"gemini_research: agy could not start a turn, so no research was done. {reason}\n"
              "This is a problem with agy's installation or configuration: do not retry the round,"
              f" report it to the user. Traces and logs: {run_dir}", file=sys.stderr)
        sys.exit(2)
    for _, text in results:
        print(text)
    failed = sum(1 for status, _ in results if status != OK)
    if failed:
        print(f"{failed} of {len(questions)} jobs FAILED.")
        sys.exit(1)


if __name__ == "__main__":
    main()
