"""Command line of the editorial review: the review options and the `config` subcommand."""
from __future__ import annotations

import argparse
import sys
from pathlib import Path
from typing import List

import er_config
import er_models
import er_prompt
from er_text import ReviewError


class Parser(argparse.ArgumentParser):
    """Usage errors exit 1, so exit 2 keeps meaning "harness unavailable"."""

    def error(self, message: str) -> None:  # type: ignore[override]
        self.print_usage(sys.stderr)
        raise ReviewError(message)


def positive(value: str) -> int:
    number = int(value)
    if number <= 0:
        raise argparse.ArgumentTypeError("must be positive")
    return number


def review_parser() -> Parser:
    ap = Parser(prog="editorial_review.py", description="Editorial review of a text by a second editor. "
                "Run `editorial_review.py config` for the settings.")
    ap.add_argument("-t", "--text", help="Text to review.")
    ap.add_argument("-i", "--input", type=Path, help="File to review (default: stdin).")
    ap.add_argument("-o", "--output", type=Path, help="Where to write the revision (default: in the JSON result).")
    ap.add_argument("--notes", type=Path, help="Also write the editor's notes to this Markdown file.")
    ap.add_argument("--harness", choices=er_config.HARNESSES, help="Harness for this run (default: the setting).")
    ap.add_argument("--model", help="Model for this run (default: the harness's setting).")
    ap.add_argument("--effort", choices=er_config.EFFORTS, help="Effort for this run.")
    ap.add_argument("--timeout", type=positive, help="Seconds allowed for the review.")
    ap.add_argument("--purpose", default=er_prompt.AUTO,
                    help=f"One of {', '.join(er_prompt.PURPOSES)}, free text, or auto (default: the editor "
                         "identifies it).")
    ap.add_argument("--domain", help="Field or subject of the text.")
    ap.add_argument("--domain-notes", type=Path, help="Short file of fixed terms and conventions of the domain.")
    ap.add_argument("--audience", help="Who reads the text, in a few words.")
    ap.add_argument("--language", help="Language of the text, as a name with variant or a code "
                                       "(default: detected, Italian and English only).")
    ap.add_argument("--target-language", help="Deliver the revision in this language (a revision, not a "
                                              "faithful translation).")
    ap.add_argument("--brief", action="append", default=[], help="Special instruction for this run; repeatable.")
    ap.add_argument("--allow-cuts", action="store_true", help="A special instruction authorizes removing content.")
    ap.add_argument("--rules", type=Path, action="append", default=[],
                    help="House rules file (style guide, writing rules); repeatable, later files win.")
    ap.add_argument("--glossary", type=Path, help="Terminology file whose terms must be kept.")
    ap.add_argument("--writer", choices=er_models.WRITERS, default="unknown",
                    help="Model family that wrote the text, for the same-family warning.")
    ap.add_argument("--allow-degraded", action="store_true",
                    help="agy below 1.3.4: send the persona in the user message (weaker isolation).")
    ap.add_argument("--print-prompt", action="store_true", help="Print the command and the prompt; run nothing.")
    return ap


def config_parser() -> Parser:
    ap = Parser(prog="editorial_review.py config", description="Show or change the settings.")
    sub = ap.add_subparsers(dest="action")
    sub.add_parser("show", help="Each setting, its value and where it comes from (the default action).")
    for action in ("set", "unset"):
        cmd = sub.add_parser(action, help=f"{action.capitalize()} a setting in the user file (default) "
                                          "or the project file.")
        cmd.add_argument("key", choices=list(er_config.KEYS))
        if action == "set":
            cmd.add_argument("value")
        cmd.add_argument("--project", action="store_true", help="Write the project file instead.")
    return ap


def run_config(argv: List[str]) -> int:
    args = config_parser().parse_args(argv)
    cwd = Path.cwd()
    if args.action in (None, "show"):
        print(er_config.render(cwd))
        return 0
    scope = "project" if args.project else "user"
    if args.action == "set":
        path = er_config.set_value(scope, args.key, args.value, cwd)
        print(f"{args.key} = {er_config.read_file(path)[args.key]} in {path}")
    else:
        path = er_config.unset_value(scope, args.key, cwd)
        print(f"{args.key} removed from {path}")
    return 0
