#!/usr/bin/env python3
"""Editorial review of a text by a second editor: another model, started as an editor through an agent CLI.

    editorial_review.py -i draft.md -o draft.reviewed.md [--harness agy|claude|codex]
    editorial_review.py --purpose technical-doc --rules docs/style.md -i README.md -o README.reviewed.md
    editorial_review.py -i mail.txt -o mail.en.txt --purpose email --target-language "English (United Kingdom)"
    editorial_review.py ... --print-prompt            command and assembled prompt, nothing is run
    editorial_review.py config [show] | config set KEY VALUE [--project] | config unset KEY [--project]

One JSON object on stdout for every run. Exit codes: 0 done; 1 error (bad call, harness failure, timeout,
empty reply); 2 harness unavailable or unable to start (not installed, too old, not signed in, no start);
4 the reply failed a check (protected content changed, no notes marker, a tool call): kept in
<output>.unchecked. `cause` in the JSON names the finer reason. Standard library only.
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import signal
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Dict, List, Optional

import er_agy
import er_checks
import er_claude
import er_codex
import er_config
import er_models
import er_prompt
import er_run
from er_cli import review_parser, run_config
from er_text import MAX_CHARS, ReviewError, detect_language, language_name, shorten, word_count

HARNESSES = {"agy": er_agy, "claude": er_claude, "codex": er_codex}


# --------------------------------------------------------------------------- #
# Input and output.
# --------------------------------------------------------------------------- #
def read_file(path: Path, what: str) -> str:
    if not path.is_file():
        raise ReviewError(f"{what} file not found: {path}")
    try:
        return path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as exc:
        raise ReviewError(f"cannot read {what} file {path}: {exc}") from None


def read_source(args: argparse.Namespace) -> str:
    if args.text is not None and args.input is not None:
        raise ReviewError("pass --text or --input, not both.")
    if args.text is not None:
        text = args.text
    elif args.input is not None:
        text = read_file(args.input, "input")
    elif sys.stdin.isatty():
        raise ReviewError("nothing to review: pass --text, --input or pipe the text on stdin.")
    else:
        text = sys.stdin.read()
    if not text.strip():
        raise ReviewError("nothing to review: the input is empty.")
    if len(text) > MAX_CHARS:
        raise ReviewError(f"the text has {len(text)} characters, more than {MAX_CHARS} for one call: split "
                          "the document (by chapter or section) and review each part.")
    return text


def check_output(out: Optional[Path], source: Optional[Path]) -> None:
    """Fail before spending anything if the output cannot be written or would replace the source."""
    if out is None:
        return
    if source is not None and out.resolve() == source.resolve():
        raise ReviewError("--output is the input file: the skill never overwrites the source. Choose another path.")
    if out.is_dir():
        raise ReviewError(f"--output is a directory, give a file path: {out}")
    parent = out.parent.resolve()
    while not parent.exists():
        parent = parent.parent
    if not parent.is_dir() or not os.access(parent, os.W_OK):
        raise ReviewError(f"cannot write under {parent}.")


def write(path: Path, text: str) -> str:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    return str(path.resolve())


# --------------------------------------------------------------------------- #
# Settings and brief.
# --------------------------------------------------------------------------- #
def resolve(args: argparse.Namespace, cwd: Path) -> Dict[str, object]:
    settings = {key: value for key, (value, _) in er_config.effective(cwd).items()}
    harness = args.harness or settings["harness"]
    if args.effort and args.effort not in er_config.HARNESS_EFFORTS[harness]:
        raise ReviewError(f"--effort {args.effort} is not an effort {harness} accepts: "
                          f"{', '.join(er_config.HARNESS_EFFORTS[harness])}.")
    return {"harness": harness, "model": args.model or settings[f"{harness}_model"],
            "effort": args.effort or settings[f"{harness}_effort"],
            "timeout": args.timeout or settings["timeout"], "user_config": settings["codex_user_config"]}


def build_brief(args: argparse.Namespace, source: str) -> er_prompt.Brief:
    language = args.language or detect_language(source)
    if not language:
        raise ReviewError("could not tell the language of the text: pass --language (for example "
                          "\"French\" or \"Portuguese (Brazil)\").")
    rules = tuple((path.name, read_file(path, "rules")) for path in args.rules)
    return er_prompt.Brief(
        purpose=(args.purpose or er_prompt.AUTO).strip(), language=language_name(language),
        target_language=language_name(args.target_language) if args.target_language else None,
        domain=args.domain or "", audience=args.audience or "", special="\n\n".join(args.brief),
        domain_notes=read_file(args.domain_notes, "domain notes") if args.domain_notes else "",
        rules=rules, glossary=read_file(args.glossary, "glossary") if args.glossary else "")


def brief_summary(brief: er_prompt.Brief) -> Dict[str, object]:
    return {"purpose": brief.purpose, "language": brief.language, "target_language": brief.target_language,
            "domain": brief.domain or None, "audience": brief.audience or None,
            "special": brief.special or None, "house_rules": [name for name, _ in brief.rules],
            "glossary": bool(brief.glossary.strip())}


# --------------------------------------------------------------------------- #
# The run.
# --------------------------------------------------------------------------- #
def usable_harnesses(but: str) -> List[str]:
    return [name for name, module in HARNESSES.items() if name != but and module.available()]


def start_failure(run: Dict[str, object], run_dir: Path, module, reason: str) -> ReviewError:
    hint = module.diagnose(run_dir)
    return ReviewError(f"{run['harness']} {reason}, so nothing was reviewed.{hint} Stream and log: {run_dir}",
                       2, "no-start")


def run_once(module, run: Dict[str, object], prompt: str, message: str, degraded: bool):
    """One harness turn in a fresh run directory: (outcome, run_dir). Raises ReviewError on failure."""
    run_dir = Path(tempfile.mkdtemp(prefix="editorial-review-"))
    try:
        return turn(module, run, prompt, message, degraded, run_dir)
    except ReviewError as exc:
        exc.run_dir = run_dir  # kept on failure, named in the result
        raise
    except OSError as exc:  # the harness could not be started (an argument too long, a broken install)
        error = ReviewError(f"cannot run {run['harness']}: {er_run.scrub(str(exc))}. Run directory: {run_dir}",
                            1, "harness-error")
        error.run_dir = run_dir
        raise error from None


def turn(module, run: Dict[str, object], prompt: str, message: str, degraded: bool, run_dir: Path):
    cmd, cwd, stdin, warnings = module.prepare(run_dir, prompt, message, str(run["model"]), str(run["effort"]),
                                               int(run["timeout"]), degraded, user_config=run["user_config"])
    deadline = int(run["timeout"]) + (er_run.BACKSTOP_SECONDS if module.OWN_TIMEOUT else 0)
    try:
        code = er_run.launch(cmd, cwd, run_dir, stdin_path=stdin, started=module.started,
                             deadline_s=deadline, env=er_run.child_env(getattr(module, "ENV", None)))
    except er_run.NotStarted:
        raise start_failure(run, run_dir, module,
                            f"did not start the turn within {er_run.START_TIMEOUT_SECONDS}s") from None
    except subprocess.TimeoutExpired:
        raise ReviewError(f"{run['harness']} did not finish within {run['timeout']}s. Stream and log: {run_dir}",
                          1, "timeout") from None
    outcome = module.outcome(run_dir)
    outcome.warnings = warnings + outcome.warnings
    if outcome.error or (code != 0 and not outcome.reply):
        message_text = er_run.scrub(outcome.error or f"{run['harness']} exited with status {code}")
        stderr = er_run.tail(run_dir / "stderr.txt")
        full = f"{message_text}{' | ' + stderr if stderr else ''}"
        if not module.started(er_run.events(run_dir / "events.jsonl")):
            raise start_failure(run, run_dir, module, f"failed before the turn started ({full})")
        cause = er_run.classify(full)
        code_out = 2 if cause == "sign-in" else 1
        raise ReviewError(f"{full}. Stream and log: {run_dir}", code_out, cause)
    return outcome, run_dir


def call_harness(module, run, prompt, message, degraded):
    """run_once, retried once on a transient provider failure; never on sign-in or quota."""
    try:
        return run_once(module, run, prompt, message, degraded)
    except ReviewError as exc:
        if exc.cause != "transient":
            raise
        print(f"retrying once after a transient failure: {shorten(str(exc), 200)}", file=sys.stderr)
        if getattr(exc, "run_dir", None):
            shutil.rmtree(exc.run_dir, ignore_errors=True)  # the retry's own directory replaces it
        return run_once(module, run, prompt, message, degraded)


def keep_write(path: Path, text: str, run_dir: Path, what: str) -> str:
    """Write a file; when that fails, keep the text in the run directory so a paid reply is not lost."""
    try:
        return write(path, text)
    except OSError as exc:
        kept = run_dir / f"kept-{path.name}"
        kept.write_text(text, encoding="utf-8")
        raise ReviewError(f"cannot write the {what} to {path}: {exc.strerror or exc}. It is kept in {kept}.",
                          1, "write-failed") from None


def reject(result: dict, raw: str, out: Optional[Path], cause: str, message: str, run_dir: Path) -> None:
    """Keep the reply aside as <output>.unchecked (or in the JSON) and fail with exit 4."""
    if out:
        result["output"] = keep_write(out.with_name(out.name + ".unchecked"), raw, run_dir, "unchecked revision")
    else:
        result["revised"] = raw
    result["status"] = "unchecked"
    raise ReviewError(message, 4, cause)


def deliver(result: dict, outcome, source: str, nonce: str, brief, args, degraded: bool, run_dir: Path) -> None:
    out = args.output
    if outcome.tool_calls:
        reject(result, outcome.reply or "", out, "tool-call",
               f"the editor called a tool ({', '.join(outcome.tool_calls)}): the text may have steered it, so "
               "the reply is not trusted.", run_dir)
    if not degraded and result["harness"] == "agy" and outcome.agent and outcome.agent != er_agy.AGENT:
        reject(result, outcome.reply or "", out, "persona-not-installed",
               f"agy ran the agent {outcome.agent!r}, not the editor persona.", run_dir)
    try:
        reply = er_checks.split_reply(outcome.reply or "", nonce, source)
    except ValueError as exc:
        if str(exc) == "empty-reply":
            raise ReviewError("the editor returned an empty reply (possibly blocked by the provider); nothing "
                              "was written.", 1, "empty-reply") from None
        reject(result, outcome.reply or "", out, "no-marker",
               "the reply has no notes marker: the persona was not installed or was ignored.", run_dir)
    checked = er_checks.check(source, reply.text, translating=brief.translating, allow_cuts=args.allow_cuts)
    result["editor_notes"] = reply.notes
    result["warnings"] += [{"code": "reply", "message": w} for w in reply.warnings]
    result["warnings"] += [{"code": code, "message": msg} for code, msg in checked.warnings]
    result["checks"] = {"passed": checked.passed, "restored": checked.restored, "findings": checked.findings,
                        "info": checked.info}
    result["stats"]["words_out"] = word_count(checked.text)
    if args.notes:
        result["notes_file"] = keep_write(args.notes, er_checks.notes_markdown(reply.notes), run_dir, "notes")
    if not checked.passed:
        reject(result, checked.text, out, "checks-failed",
               "the revision changed protected content:\n  - " + "\n  - ".join(checked.findings), run_dir)
    if out:
        result["output"] = keep_write(out, checked.text, run_dir, "revision")
    else:
        result["revised"] = checked.text
    result["status"] = "ok"


def base_result(run: Dict[str, object], brief, source: str) -> dict:
    harness, model = str(run["harness"]), str(run["model"])
    effort = er_agy.split_model(model, str(run["effort"]))[2] if harness == "agy" else run["effort"]
    return {"status": "error", "exit": 1, "cause": None, "message": None, "output": None,
            "harness": harness, "harness_version": None, "model": model, "effort": effort,
            "family": er_models.family(model, harness), "persona": "system-prompt",
            "brief": brief_summary(brief), "editor_notes": None, "checks": None,
            "stats": {"words_in": word_count(source), "words_out": None, "input_tokens": None, "seconds": None},
            "warnings": []}


def add_warnings(result: dict, run, brief, args, degraded: bool) -> None:
    module = HARNESSES[result["harness"]]
    fitness = er_models.fitness_warning(result["model"], result["harness"])
    if fitness:
        result["warnings"].append({"code": "model", "message": fitness})
    same = er_models.same_family_warning(args.writer, result["family"], usable_harnesses(result["harness"]))
    if same:
        result["warnings"].append({"code": same[0], "message": same[1]})
    if er_prompt.rules_size(brief) > er_prompt.RULES_WARN_BYTES:
        result["warnings"].append({"code": "rules-size", "message": "the house rules exceed 24 KB: the editor "
                                   "reads a prompt that is mostly rules; pass only the rules about writing."})
    for leak in module.leaks(degraded=degraded, user_config=run["user_config"]):
        result["warnings"].append({"code": "leak", "message": leak})


def print_prompt(run, prompt: str, message: str, degraded: bool) -> None:
    module = HARNESSES[str(run["harness"])]
    run_dir = Path("<run-dir>")
    if module is er_agy:
        cmd = er_agy.command("<user message below>", str(run["model"]), str(run["effort"]), run_dir,
                             int(run["timeout"]), degraded)
    elif module is er_claude:
        cmd = er_claude.command(run_dir, str(run["model"]), str(run["effort"])) + ["< <run-dir>/user.txt"]
    else:
        cmd = er_codex.command(run_dir, str(run["model"]), str(run["effort"]), str(run["user_config"]),
                               er_codex.known_features()) + \
            ["< <run-dir>/user.txt"]
    shown = " ".join(json.dumps(part) if (" " in part or "{" in part or not part) and not part.startswith("<")
                     else part for part in cmd)
    print(f"# harness: {run['harness']} · model: {run['model']} · effort: {run['effort']} · "
          f"persona: {'user-message' if degraded else 'system-prompt'}\n\n{shown}\n")
    if not degraded:
        print("## System prompt\n\n" + prompt)
    print("## User message\n\n" + message)


def run_review(argv: List[str]) -> int:
    if os.environ.get(er_run.GUARD_ENV):
        raise ReviewError("refusing to start: this process runs inside an editorial review (the second editor "
                          "cannot start another one).", 1, "recursion")
    args = review_parser().parse_args(argv)
    source = read_source(args)
    run = resolve(args, Path.cwd())
    brief = build_brief(args, source)
    module = HARNESSES[str(run["harness"])]
    nonce = er_prompt.new_nonce()
    prompt = er_prompt.system_prompt(brief, nonce, getattr(module, "PROMPT_FAMILY", ""))
    if args.print_prompt:
        degraded = bool(args.allow_degraded and module is er_agy)
        message = (er_prompt.degraded_message(prompt, source, nonce) if degraded
                   else er_prompt.user_message(source, nonce))
        print_prompt(run, prompt, message, degraded)
        return 0
    check_output(args.output, args.input)
    check_output(args.notes, args.input)
    result = base_result(run, brief, source)
    started_at = time.monotonic()
    run_dir = None
    try:
        if not module.available():
            raise ReviewError(f"{result['harness']} is not installed (not on PATH).", 2, "not-installed")
        result["harness_version"], degraded = module.check(args.allow_degraded)
        message = er_prompt.user_message(source, nonce)
        if degraded:
            message = er_prompt.degraded_message(prompt, source, nonce)
            result["persona"] = "user-message"
        if module is er_agy:
            er_agy.check_message(message)
        add_warnings(result, run, brief, args, degraded)
        outcome, run_dir = call_harness(module, run, prompt, message, degraded)
        result["stats"]["input_tokens"] = outcome.input_tokens
        if outcome.init_tools:
            result["warnings"].append({"code": "leak", "message": "the harness listed tools at start: "
                                       + ", ".join(outcome.init_tools)})
        result["warnings"] += [{"code": "isolation", "message": w} for w in outcome.warnings]
        deliver(result, outcome, source, nonce, brief, args, degraded, run_dir)
    except (ReviewError, OSError) as caught:
        exc = caught if isinstance(caught, ReviewError) else \
            ReviewError(f"unexpected system error: {er_run.scrub(str(caught))}", 1, "harness-error")
        message = str(exc)
        if exc.code == 2:  # the harness cannot run: name the ones that can, never switch to them
            result["usable_harnesses"] = usable_harnesses(result["harness"])
            message += (f" Installed harnesses that could run it: {', '.join(result['usable_harnesses']) or 'none'};"
                        " switching is the user's choice.")
        result.update({"exit": exc.code, "cause": exc.cause, "message": message})
        if result["status"] != "unchecked":
            result["status"] = "error"
        run_dir = run_dir or getattr(exc, "run_dir", None)
        if run_dir:
            result["run_dir"] = str(run_dir)
    finally:
        result["stats"]["seconds"] = round(time.monotonic() - started_at)
    if result["status"] == "ok":
        result["exit"] = 0
        if run_dir:
            shutil.rmtree(run_dir, ignore_errors=True)  # kept on failure, for the stream and the log
    print(json.dumps(result, ensure_ascii=False, indent=2))
    if result["exit"]:
        print(f"ERROR: {result['message']}", file=sys.stderr)
    return int(result["exit"])


def on_signal(signum: int, frame: object) -> None:
    raise SystemExit(128 + signum)  # unwinds through er_run.launch, which kills the harness's group


def main(argv: Optional[List[str]] = None) -> None:
    argv = sys.argv[1:] if argv is None else argv
    config = argv[:1] == ["config"]
    try:
        code = run_config(argv[1:]) if config else run_review(argv)
    except ReviewError as exc:
        if not config:
            print(json.dumps({"status": "error", "exit": exc.code, "cause": exc.cause, "message": str(exc)},
                             ensure_ascii=False, indent=2))
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(exc.code)
    if code:
        sys.exit(code)


if __name__ == "__main__":
    for _signum in (signal.SIGTERM, signal.SIGHUP):
        signal.signal(_signum, on_signal)
    main()
