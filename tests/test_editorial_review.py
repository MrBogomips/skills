"""Offline tests for the editorial-review scripts: no network, no real harness.

Run from the repo root: python3 -m unittest discover -s tests -p 'test_*.py'
"""
import contextlib
import gc
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

SCRIPTS = Path(__file__).resolve().parent.parent / "plugins" / "bogostudio" / "skills" / "editorial-review" / "scripts"
sys.path.insert(0, str(SCRIPTS))
import editorial_review as cli  # noqa: E402
import er_agy  # noqa: E402
import er_checks  # noqa: E402
import er_claude  # noqa: E402
import er_codex  # noqa: E402
import er_config  # noqa: E402
import er_models  # noqa: E402
import er_prompt  # noqa: E402
import er_run  # noqa: E402
import er_text  # noqa: E402

ITALIAN = ("Il sistema permette di gestire gli utenti e di configurare le regole. "
           "Questo è un testo che non ha bisogno di essere tradotto, ma solo rivisto.")
ENGLISH = ("The system lets you manage the users and configure the rules. "
           "This is a text that does not need to be translated, only reviewed.")
CLEAN_ENV = {"XDG_CONFIG_HOME": "", "EDITORIAL_REVIEW_HARNESS": "", er_run.GUARD_ENV: "", "CLAUDECODE": "",
             "CODEX_SANDBOX": "", "CODEX_THREAD_ID": ""}
NONCE = "abcd1234"
REAL_MKDTEMP = tempfile.mkdtemp


def reply(text, notes="Changes:\n- Tightened the opening.\nQueries:\n- none\nKept:\n- none"):
    return f"{text}\n<<<EDITOR-NOTES {NONCE}>>>\n{notes}\n"


# --------------------------------------------------------------------------- #
# Fake harness streams.
# --------------------------------------------------------------------------- #
def agy_stream(response, status="SUCCESS", started=True, agent=er_agy.AGENT, steps=()):
    events = [{"event": "init", "init": {"model": "m", "agent": agent}}]
    if started:
        events.append({"event": "step_update", "step_update": {"step_index": 0, "step_type": "user_input"}})
    events += [{"event": "step_update", "step_update": {"step_type": kind}} for kind in steps]
    result = {"status": status, "response": response, "usage": {"input_tokens": 900}}
    if status != "SUCCESS":
        result["error"] = response or "failure"
        result["response"] = None
    events.append({"event": "result", "result": result})
    return events, None


def claude_stream(response, is_error=False, tool=None):
    content = [{"type": "text", "text": response or ""}]
    if tool:
        content.append({"type": "tool_use", "name": tool})
    events = [{"type": "system", "subtype": "init", "tools": []},
              {"type": "assistant", "message": {"content": content}},
              {"type": "result", "subtype": "error_during_execution" if is_error else "success",
               "is_error": is_error, "result": response, "usage": {"input_tokens": 2, "cache_creation_input_tokens": 2500}}]
    return events, None


def codex_stream(response, item_types=(), failed=None):
    events = [{"type": "thread.started"}, {"type": "turn.started"}]
    events += [{"type": "item.completed", "item": {"type": kind}} for kind in item_types]
    if failed:
        events.append({"type": "turn.failed", "error": {"message": failed}})
    else:
        events.append({"type": "item.completed", "item": {"type": "agent_message", "text": response}})
        events.append({"type": "turn.completed", "usage": {"input_tokens": 9684}})
    return events, (None if failed else response)


def fake_popen(streams, calls):
    """A Popen stand-in that writes one stream per call into the run's events file and exits 0."""
    queue = list(streams)

    def _popen(cmd, cwd=None, stdout=None, stderr=None, env=None, **kw):
        item = queue.pop(0)
        if isinstance(item, Exception):
            raise item
        events, reply_text = item
        run_dir = Path(cwd).parent
        files = {str(p.relative_to(run_dir)): p.read_text(encoding="utf-8")
                 for p in run_dir.rglob("*.md") if p.is_file()}
        calls.append({"cmd": cmd, "cwd": cwd, "env": env, "kw": kw, "files": files})
        stdout.write("not json\n" + "\n".join(json.dumps(e) for e in events) + "\n")
        stdout.flush()
        if reply_text is not None:
            (Path(cwd).parent / "reply.txt").write_text(reply_text, encoding="utf-8")
        proc = mock.Mock(returncode=0, pid=4242)
        proc.wait.return_value = 0
        return proc
    return _popen


class Isolated(unittest.TestCase):
    """Each test runs in an empty repository with its own user settings file."""

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.tmp = Path(tmp.name)
        self.repo = self.tmp / "repo"
        (self.repo / ".git").mkdir(parents=True)
        self.user_file = self.tmp / "user" / "config.json"
        env = mock.patch.dict(os.environ, {**CLEAN_ENV, er_config.USER_ENV: str(self.user_file)})
        env.start()
        self.addCleanup(env.stop)
        for var in CLEAN_ENV:
            os.environ.pop(var, None)
        killpg = mock.patch.object(er_run.os, "killpg")  # the fake harness's pid belongs to nobody here
        killpg.start()
        self.addCleanup(killpg.stop)
        old = os.getcwd()
        os.chdir(self.repo)
        self.addCleanup(os.chdir, old)

    def run_main(self, argv, env=None, stdin=None):
        """Run cli.main(argv); return (exit code or None, stdout, stderr)."""
        out, err = io.StringIO(), io.StringIO()
        code = None
        gc.collect()
        stdin_patch = mock.patch("sys.stdin", io.StringIO(stdin)) if stdin is not None \
            else contextlib.nullcontext()
        with mock.patch.dict(os.environ, env or {}), stdin_patch, \
                contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            try:
                cli.main(argv)
            except SystemExit as exc:
                code = exc.code
        return code, out.getvalue(), err.getvalue()

    def run_harness(self, harness, argv, *streams, version="9.9.9", installed=("agy", "claude", "codex")):
        """Run a review with the harness faked; return (code, result JSON, stderr, Popen calls)."""
        calls = []
        module = cli.HARNESSES[harness]

        def mkdtemp(prefix=""):
            path = Path(REAL_MKDTEMP(prefix="run", dir=self.tmp))
            return str(path)
        patches = [mock.patch.object(er_run.subprocess, "Popen", fake_popen(streams, calls)),
                   mock.patch.object(cli.tempfile, "mkdtemp", mkdtemp),
                   mock.patch.object(module, "check", return_value=(version, False)),
                   mock.patch.object(er_prompt, "new_nonce", return_value=NONCE),
                   mock.patch.object(er_codex, "known_features", return_value=None)]
        patches += [mock.patch.object(m, "available", return_value=name in installed)
                    for name, m in cli.HARNESSES.items()]
        with contextlib.ExitStack() as stack:
            for patch in patches:
                stack.enter_context(patch)
            code, out, err = self.run_main(["--harness", harness, *argv])
        return code, json.loads(out) if out.strip() else None, err, calls


# --------------------------------------------------------------------------- #
# Text side.
# --------------------------------------------------------------------------- #
class Languages(unittest.TestCase):
    def test_detects_italian_and_english(self):
        self.assertEqual(er_text.detect_language(ITALIAN), "it")
        self.assertEqual(er_text.detect_language(ENGLISH), "en")
        self.assertEqual(er_text.detect_language("```\nthe and of to is in that it for\n```\n\n" + ITALIAN), "it")
        self.assertIsNone(er_text.detect_language("Lorem ipsum dolor sit amet consectetur adipiscing elit"))

    def test_names_and_codes(self):
        self.assertEqual(er_text.language_name("it"), "Italian")
        self.assertEqual(er_text.language_name("en-GB"), "English (United Kingdom)")
        self.assertEqual(er_text.language_name("Portuguese (Brazil)"), "Portuguese (Brazil)")
        self.assertEqual(er_text.language_code("Italian (Italy)"), "it")
        self.assertEqual(er_text.language_code("pt-BR"), "pt")
        self.assertIsNone(er_text.language_code("Klingon"))

    def test_figures_ignore_format_and_code(self):
        self.assertEqual(er_text.figures("Costa 1.250,5 euro, `v2` e https://x.io/3"), {"12505"})


class Assembly(unittest.TestCase):
    def brief(self, **kw):
        return er_prompt.Brief(**{"purpose": "technical-doc", "language": "Italian", **kw})

    def test_order_one_h1_marker_last_and_no_placeholders(self):
        prompt = er_prompt.system_prompt(self.brief(), NONCE)
        self.assertTrue(prompt.startswith("# The second editor"))
        self.assertEqual(len([l for l in prompt.splitlines() if l.startswith("# ")]), 1)
        self.assertLess(prompt.index("### Purpose: technical documentation"), prompt.index("### Language: Italian"))
        self.assertGreater(prompt.index(f"<<<EDITOR-NOTES {NONCE}>>>"), prompt.index("## The form of your reply"))
        self.assertIsNone(re.search(r"\$[a-z_]+", prompt))
        self.assertIn("Notes on Italian", prompt)
        for absent in ("### Domain", "### Audience", "## House rules", "### Special", "`Purpose:`"):
            self.assertNotIn(absent, prompt)

    def test_auto_lists_every_purpose_and_asks_for_the_choice(self):
        prompt = er_prompt.system_prompt(self.brief(purpose="auto"), NONCE)
        for name in er_prompt.PURPOSES:
            self.assertIn(f"#### `{name}`", prompt)
        self.assertIn("`Purpose:` on the first line", prompt)

    def test_free_text_purpose_and_optional_modules(self):
        brief = self.brief(purpose="release notes", domain="Kubernetes", domain_notes="- SEV1 in capitals",
                           audience="SREs", special="Under 300 words",
                           rules=(("AGENTS.md", "No exclamation marks."), ("style.md", "Sentence case.")),
                           glossary="cluster -> cluster")
        prompt = er_prompt.system_prompt(brief, NONCE)
        for part in ("### Purpose: release notes", "### Domain: Kubernetes", "SEV1 in capitals", "**SREs**",
                     "Under 300 words", "## Glossary", "cluster -> cluster"):
            self.assertIn(part, prompt)
        self.assertLess(prompt.index("From AGENTS.md:"), prompt.index("From style.md:"))

    def test_translation_uses_target_notes_and_notes_language(self):
        brief = self.brief(purpose="email", target_language="English (United Kingdom)")
        prompt = er_prompt.system_prompt(brief, NONCE)
        self.assertIn("### Language: from Italian into English (United Kingdom)", prompt)
        self.assertIn("Notes on English", prompt)
        self.assertNotIn("Notes on Italian", prompt)
        self.assertIn("written in English (United Kingdom)", prompt)

    def test_the_notes_on_a_model_family_only_when_asked_for(self):
        heading = "## Where this pair goes wrong"
        self.assertNotIn(heading, er_prompt.system_prompt(self.brief(), NONCE))
        self.assertNotIn(heading, er_prompt.system_prompt(self.brief(), NONCE, "gpt"))
        prompt = er_prompt.system_prompt(self.brief(), NONCE, "claude")
        self.assertLess(prompt.index("## Order of authority"), prompt.index(heading))
        self.assertLess(prompt.index(heading), prompt.index("## The brief for this text"))

    def test_user_message_and_degraded_message(self):
        message = er_prompt.user_message("Testo {{x}} $HOME", NONCE)
        self.assertIn(f"<<<TEXT {NONCE}\nTesto {{{{x}}}} $HOME\nTEXT {NONCE}>>>", message)
        degraded = er_prompt.degraded_message("# The second editor\n...", "Testo", NONCE)
        self.assertLess(degraded.index("# The second editor"), degraded.index(f"<<<TEXT {NONCE}"))


class Reply(unittest.TestCase):
    def test_split_and_notes(self):
        notes = "Purpose: email\nChanges:\n- Uno\n- Due\nQueries: none\nKept:\n- La firma: voluta"
        parsed = er_checks.split_reply(reply("Testo rivisto", notes), NONCE, "Testo\n")
        self.assertEqual(parsed.text, "Testo rivisto\n")
        self.assertEqual(parsed.notes, {"purpose": "email", "changes": ["Uno", "Due"], "queries": [],
                                        "kept": ["La firma: voluta"]})

    def test_unusable_replies(self):
        for raw, cause in (("", "empty-reply"), ("Testo senza marcatore", "no-marker"),
                           (reply("   "), "empty-reply")):
            with self.assertRaisesRegex(ValueError, cause):
                er_checks.split_reply(raw, NONCE, "Testo")

    def test_echoed_markers_and_fence_are_removed(self):
        raw = reply(f"<<<TEXT {NONCE}\n```markdown\nTesto\n```\nTEXT {NONCE}>>>")
        parsed = er_checks.split_reply(raw, NONCE, "Testo")
        self.assertEqual(parsed.text, "Testo")
        self.assertEqual(len(parsed.warnings), 3)


class Checks(unittest.TestCase):
    SRC = ("---\ntitle: Guide\n---\n\n# Install\n\nRun `make build`, then open https://example.com/docs.\n\n"
           "## Notes\n\nHello {name}, see [the guide](docs/guide.md) or write to a@b.io.\n\n```bash\necho hi\n```\n")

    def test_reordered_text_passes(self):
        out = ("---\ntitle: Guide\n---\n\n## Notes\n\nHello {name}, read [this](docs/guide.md) or mail a@b.io.\n\n"
               "# Install\n\nOpen https://example.com/docs after `make build`.\n\n```bash\necho hi\n```\n")
        self.assertTrue(er_checks.check(self.SRC, out).passed)

    def test_a_name_in_code_mentioned_less_or_more_often_passes(self):
        source = "`tool` is fast. `tool` runs `tool --all`."
        less = er_checks.check(source, "`tool` runs `tool --all`.")
        self.assertEqual((less.passed, less.info), (True, ["inline code mentioned fewer times: `tool`"]))
        more = er_checks.check(source, source + " `tool` stops.")
        self.assertEqual((more.passed, more.info), (True, ["inline code mentioned more times: `tool`"]))
        self.assertEqual(er_checks.check(source, "`tool` is fast and runs.").findings,
                         ["inline code missing or changed: `tool --all`"])
        self.assertEqual(er_checks.check(source, source + " Use `tool -a`.").findings,
                         ["inline code not in the source: `tool -a`"])

    def test_changed_link_placeholder_email_fail(self):
        out = (self.SRC.replace("{name}", "there").replace("docs/guide.md", "guide.md")
               .replace("a@b.io", "us"))
        findings = " | ".join(er_checks.check(self.SRC, out).findings)
        for kind in ("placeholder", "link target", "e-mail address"):
            self.assertIn(kind, findings)

    def test_altered_code_block_and_frontmatter_are_restored(self):
        out = self.SRC.replace("echo hi", "echo hello").replace("title: Guide", "title: The guide")
        result = er_checks.check(self.SRC, out)
        self.assertTrue(result.passed, result.findings)
        self.assertEqual(result.restored, ["frontmatter", "code block 1"])
        self.assertIn("echo hi", result.text)

    def test_moved_code_blocks_are_not_restored(self):
        source = "Uno:\n\n```\nA\n```\n\nDue:\n\n```\nB\n```\n"
        moved = "Due:\n\n```\nB\n```\n\nUno:\n\n```\nA\n```\n"
        result = er_checks.check(source, moved)
        self.assertEqual((result.text, result.restored, result.passed), (moved, [], True))
        altered = moved.replace("```\nA\n```", "```\nA2\n```")
        result = er_checks.check(source, altered)
        self.assertEqual((result.text, result.restored), (moved, ["code block 2"]))

    def test_numbers_and_length_are_warnings(self):
        source = " ".join(["parola"] * 60) + " costa 1.250 euro dal 2026."
        result = er_checks.check(source, "parola " * 10)
        self.assertTrue(result.passed)
        self.assertEqual({code for code, _ in result.warnings}, {"numbers", "length"})
        cut = er_checks.check(source, "parola " * 10, allow_cuts=True)
        self.assertEqual(cut.warnings, [])

    def test_allow_cuts_turns_removals_into_info(self):
        result = er_checks.check("Usa `a` e `b`.", "Usa `a`.", allow_cuts=True)
        self.assertTrue(result.passed)
        self.assertIn("inline code missing or changed: `b`", result.info)

    def test_allow_cuts_never_covers_code_blocks_placeholders_or_frontmatter(self):
        source = "---\nt: 1\n---\nCiao {name}.\n\n```\nA\n```\n"
        result = er_checks.check(source, "Ciao.\n", allow_cuts=True)
        kinds = " | ".join(result.findings)
        for kind in ("code block", "placeholder", "frontmatter"):
            self.assertIn(kind, kinds)

    def test_figures_added_by_the_editor_are_warned(self):
        result = er_checks.check("Costa 15 euro.", "Costa 15 euro, cioè 18 dollari.")
        self.assertIn("18", " ".join(msg for code, msg in result.warnings if code == "numbers"))


class Models(unittest.TestCase):
    def test_family_and_fitness(self):
        self.assertEqual(er_models.family("gemini-4-neon-high", "agy"), "gemini")
        self.assertEqual(er_models.family("claude-opus-5-5", "agy"), "claude")
        self.assertEqual(er_models.family("opus", "claude"), "claude")
        self.assertEqual(er_models.family("default", "codex"), "gpt")
        self.assertIn("below", er_models.fitness_warning("gemini-4-carbon-high", "agy"))
        self.assertEqual(er_models.fitness_warning("gemini-4-neon-high", "agy"), "")
        self.assertIn("not the top", er_models.fitness_warning("sonnet", "claude"))

    def test_same_family(self):
        self.assertEqual(er_models.same_family_warning("gemini", "gemini", ["claude"])[0], "same-family")
        self.assertIsNone(er_models.same_family_warning("human", "gemini", []))
        with mock.patch.dict(os.environ, {"CLAUDECODE": "1"}):
            self.assertEqual(er_models.same_family_warning("unknown", "claude", [])[0], "possible-same-family")


class Run(unittest.TestCase):
    def test_scrub_and_classify(self):
        secret = "sk-" + "a" * 30
        text = er_run.scrub(f"failed for {Path.home()}/x with {secret}")
        self.assertNotIn(secret, text)
        self.assertNotIn(str(Path.home()), text)
        self.assertEqual(er_run.classify("HTTP 401 Unauthorized"), "sign-in")
        self.assertEqual(er_run.classify("429 rate limit"), "quota")
        self.assertEqual(er_run.classify("503 overloaded"), "transient")
        self.assertEqual(er_run.classify("boom"), "harness-error")
        self.assertEqual(er_run.classify("agy result status ERROR, finished_reason: print_timeout"), "timeout")
        for not_transient in ("no reply after 500s", "used 503 tokens"):
            self.assertEqual(er_run.classify(not_transient), "harness-error")
        self.assertEqual(er_run.classify("HTTP 502 Bad Gateway"), "transient")

    def test_child_env_drops_the_session_and_sets_the_guard(self):
        with mock.patch.dict(os.environ, {"CLAUDECODE": "1", "CLAUDE_CODE_OAUTH_TOKEN": "t"}):
            env = er_run.child_env()
        self.assertNotIn("CLAUDECODE", env)
        self.assertEqual(env["CLAUDE_CODE_OAUTH_TOKEN"], "t")
        self.assertEqual(env[er_run.GUARD_ENV], "1")

    def test_turn_that_never_starts_is_killed_with_its_group(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        run_dir = Path(tmp.name)
        proc = mock.Mock(pid=4242, returncode=None)
        proc.wait.side_effect = lambda timeout=None: (_ for _ in ()).throw(
            subprocess.TimeoutExpired("agy", timeout)) if timeout else None
        clock = iter(range(0, 100000, 10))
        with mock.patch.object(er_run.subprocess, "Popen", return_value=proc), \
                mock.patch.object(er_run.os, "killpg") as killpg, \
                mock.patch.object(er_run.time, "monotonic", lambda: next(clock)):
            with self.assertRaises(er_run.NotStarted):
                er_run.launch(["agy"], run_dir, run_dir, stdin_path=None, started=er_agy.started,
                              deadline_s=900, env={})
        killpg.assert_called_once_with(4242, er_run.signal.SIGKILL)

    def test_group_is_reaped_after_a_normal_exit(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        run_dir = Path(tmp.name)
        proc = mock.Mock(pid=4242, returncode=0)
        proc.wait.return_value = 0
        with mock.patch.object(er_run.subprocess, "Popen", return_value=proc), \
                mock.patch.object(er_run.os, "killpg", side_effect=ProcessLookupError) as killpg:
            self.assertEqual(er_run.launch(["x"], run_dir, run_dir, stdin_path=None, started=bool,
                                           deadline_s=9, env={}), 0)
        killpg.assert_called_once_with(4242, er_run.signal.SIGKILL)


class Commands(unittest.TestCase):
    def test_agy_agent_file_and_command(self):
        cmd = er_agy.command("msg", "gemini-4-neon-high", "low", Path("/r"), 900, degraded=False)
        self.assertEqual(cmd[cmd.index("--agent") + 1], er_agy.AGENT)
        self.assertNotIn("--effort", cmd)  # the model's suffix sets it
        deny = json.loads(cmd[cmd.index("--settings") + 1])["permissions"]["deny"]
        self.assertIn("read_file(*)", deny)
        cmd = er_agy.command("msg", "gemini-4-neon", "high", Path("/r"), 900, degraded=True)
        self.assertNotIn("--agent", cmd)
        self.assertEqual(cmd[cmd.index("--effort") + 1], "high")
        agent = er_agy.agent_file("# The second editor")
        for line in ("excludeDefaultComponents: true", "rules: []", "inheritMcp: false", "tools: []"):
            self.assertIn(line, agent)

    def test_agy_version_floor(self):
        with mock.patch.object(er_agy, "version", return_value=(1, 2, 0)):
            with self.assertRaises(er_text.ReviewError) as caught:
                er_agy.check(False)
            self.assertEqual((caught.exception.code, caught.exception.cause), (2, "too-old"))
            self.assertEqual(er_agy.check(True), ("1.2.0", True))

    def test_claude_command(self):
        cmd = er_claude.command(Path("/r"), "opus", "high")
        for flag in ("--safe-mode", "--strict-mcp-config", "--no-session-persistence", "--disable-slash-commands"):
            self.assertIn(flag, cmd)
        self.assertEqual(cmd[cmd.index("--tools") + 1], "")
        self.assertEqual(cmd[cmd.index("--permission-mode") + 1], "dontAsk")
        self.assertEqual(cmd[cmd.index("--system-prompt-file") + 1], "/r/prompt.md")

    def test_codex_features_list_failure_disables_nothing_and_warns(self):
        failed = mock.Mock(returncode=1, stdout="garbage\n")
        with mock.patch.object(er_codex.subprocess, "run", return_value=failed):
            self.assertIsNone(er_codex.known_features())
        self.assertNotIn("--disable", er_codex.command(Path("/r"), "default", "high", "ignore", None))
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        with mock.patch.object(er_codex, "known_features", return_value=None):
            warnings = er_codex.prepare(Path(tmp.name), "p", "m", "default", "high", 9, False)[3]
        self.assertIn("isolation is partial", warnings[0])

    def test_codex_command(self):
        cmd = er_codex.command(Path("/r"), "default", "high", "ignore", features={"plugins", "shell_tool"})
        self.assertIn("--ignore-user-config", cmd)
        self.assertNotIn("-m", cmd)
        self.assertEqual([cmd[i + 1] for i, part in enumerate(cmd) if part == "--disable"], ["plugins", "shell_tool"])
        self.assertIn('model_instructions_file="/r/prompt.md"', cmd)
        cmd = er_codex.command(Path("/r"), "gpt-6", "high", "keep")
        self.assertNotIn("--ignore-user-config", cmd)
        self.assertEqual(cmd[cmd.index("-m") + 1], "gpt-6")


# --------------------------------------------------------------------------- #
# Settings.
# --------------------------------------------------------------------------- #
class Settings(Isolated):
    def test_defaults(self):
        values = er_config.effective(self.repo)
        self.assertEqual(values["harness"], ("agy", "default"))
        self.assertEqual(values["agy_model"][0], "gemini-4-neon-high")
        self.assertEqual(values["timeout"][0], 900)

    def test_project_overrides_user_and_env_overrides_both(self):
        er_config.set_value("user", "harness", "claude", self.repo)
        sub = self.repo / "docs"
        sub.mkdir()
        er_config.set_value("project", "harness", "codex", sub)
        self.assertTrue((self.repo / er_config.PROJECT_FILE).is_file())
        self.assertEqual(er_config.effective(sub)["harness"][0], "codex")
        with mock.patch.dict(os.environ, {"EDITORIAL_REVIEW_HARNESS": "agy"}):
            self.assertEqual(er_config.effective(sub)["harness"], ("agy", "env EDITORIAL_REVIEW_HARNESS"))

    def test_validation_and_unset(self):
        with self.assertRaisesRegex(er_text.ReviewError, "one of"):
            er_config.set_value("user", "harness", "carrier-pigeon", self.repo)
        with self.assertRaisesRegex(er_text.ReviewError, "positive"):
            er_config.set_value("user", "timeout", "0", self.repo)
        er_config.set_value("user", "timeout", "60", self.repo)
        er_config.unset_value("user", "timeout", self.repo)
        self.assertFalse(self.user_file.exists())
        self.user_file.parent.mkdir(parents=True, exist_ok=True)
        self.user_file.write_text('{"backend": "api"}')
        with self.assertRaisesRegex(er_text.ReviewError, "unknown setting"):
            er_config.effective(self.repo)

    def test_config_cli(self):
        code, out, err = self.run_main(["config", "set", "claude_effort", "max", "--project"])
        self.assertIsNone(code, err)
        code, out, _ = self.run_main(["config"])
        self.assertIn("claude_effort = max    (project", out)
        code, _, _ = self.run_main(["config", "set", "colour", "blue"])
        self.assertEqual(code, 1)
        code, _, err = self.run_main(["config", "set", "claude_effort", "ultra"])
        self.assertEqual(code, 1)
        code, _, err = self.run_main(["config", "set", "codex_effort", "ultra"])
        self.assertIsNone(code, err)
        code, _, err = self.run_main(["--harness", "agy", "--effort", "ultra", "-t", ITALIAN, "--print-prompt"])
        self.assertEqual(code, 1)
        self.assertIn("not an effort agy accepts", err)


# --------------------------------------------------------------------------- #
# The review, end to end with a faked harness.
# --------------------------------------------------------------------------- #
class Review(Isolated):
    def test_print_prompt_shows_command_and_prompt(self):
        code, out, _ = self.run_main(["-t", ITALIAN, "--harness", "claude", "--print-prompt"])
        self.assertIsNone(code)
        self.assertIn("# harness: claude · model: opus", out)
        self.assertIn("--system-prompt-file <run-dir>/prompt.md", out)
        self.assertIn("## System prompt\n\n# The second editor", out)
        self.assertIn("## User message", out)

    def test_agy_review_writes_the_output_and_reports(self):
        out = self.tmp / "doc.reviewed.md"
        notes = self.tmp / "doc.notes.md"
        code, result, err, calls = self.run_harness(
            "agy", ["-t", "Testo {name}", "--language", "it", "-o", str(out), "--notes", str(notes),
                    "--writer", "gemini"], agy_stream(reply("Testo rivisto {name}")))
        self.assertIsNone(code, err)
        self.assertEqual(out.read_text(encoding="utf-8"), "Testo rivisto {name}")
        self.assertEqual(result["status"], "ok")
        self.assertEqual(result["editor_notes"]["changes"], ["Tightened the opening."])
        self.assertEqual(result["effort"], "high")
        self.assertIn("Changes:", notes.read_text(encoding="utf-8"))
        codes = {w["code"] for w in result["warnings"]}
        self.assertTrue({"same-family", "leak"} <= codes)
        cmd = calls[0]["cmd"]
        self.assertEqual(cmd[cmd.index("--agent") + 1], er_agy.AGENT)
        agent = calls[0]["files"][f"ws/.agents/agents/{er_agy.AGENT}.md"]
        self.assertIn("# The second editor", agent)
        self.assertNotIn("## Where this pair goes wrong", agent)
        self.assertEqual(calls[0]["env"][er_run.GUARD_ENV], "1")
        self.assertTrue(calls[0]["kw"]["start_new_session"])
        self.assertFalse(Path(calls[0]["cwd"]).parent.exists())  # run dir removed after success

    def test_claude_review_to_json_on_stdin_input(self):
        code, result, err, calls = self.run_harness("claude", ["-t", ITALIAN], claude_stream(reply("Rivisto.")))
        self.assertIsNone(code, err)
        self.assertEqual(result["revised"], "Rivisto.")
        self.assertEqual(result["stats"]["input_tokens"], 2502)
        self.assertEqual(calls[0]["env"]["CLAUDE_CODE_DISABLE_ADVISOR_TOOL"], "1")
        self.assertIn("## Where this pair goes wrong", calls[0]["files"]["prompt.md"])
        self.assertEqual(Path(calls[0]["cwd"]).name, "ws")

    def test_codex_review_reads_the_last_message_file(self):
        code, result, err, _ = self.run_harness("codex", ["-t", ITALIAN], codex_stream(reply("Rivisto.")))
        self.assertIsNone(code, err)
        self.assertEqual((result["revised"], result["family"]), ("Rivisto.", "gpt"))

    def test_protected_change_exits_4_with_unchecked_file(self):
        out = self.tmp / "out.md"
        code, result, _, _ = self.run_harness("agy", ["-t", "Ciao {name}", "--language", "it", "-o", str(out)],
                                              agy_stream(reply("Ciao Mario")))
        self.assertEqual((code, result["cause"], result["status"]), (4, "checks-failed", "unchecked"))
        self.assertFalse(out.exists())
        self.assertEqual((self.tmp / "out.md.unchecked").read_text(encoding="utf-8"), "Ciao Mario")

    def test_no_marker_and_tool_call_exit_4(self):
        code, result, _, _ = self.run_harness("claude", ["-t", ITALIAN], claude_stream("Solo testo"))
        self.assertEqual((code, result["cause"]), (4, "no-marker"))
        code, result, _, _ = self.run_harness("codex", ["-t", ITALIAN],
                                              codex_stream(reply("Rivisto."), item_types=("command_execution",)))
        self.assertEqual((code, result["cause"]), (4, "tool-call"))
        code, result, _, _ = self.run_harness("agy", ["-t", ITALIAN], agy_stream(reply("R."), steps=("run_command",)))
        self.assertEqual((code, result["cause"]), (4, "tool-call"))
        code, result, _, _ = self.run_harness("agy", ["-t", ITALIAN], agy_stream(reply("R."), agent="default"))
        self.assertEqual((code, result["cause"]), (4, "persona-not-installed"))

    def test_empty_reply_exits_1(self):
        code, result, _, _ = self.run_harness("claude", ["-t", ITALIAN], claude_stream(""))
        self.assertEqual((code, result["cause"]), (1, "empty-reply"))
        self.assertIn("possibly blocked", result["message"])

    def test_stdin_input_and_degraded_agy(self):
        calls = []
        with mock.patch.object(er_run.subprocess, "Popen", fake_popen([agy_stream(reply("R."), agent=None)], calls)), \
                mock.patch.object(er_agy, "available", return_value=True), \
                mock.patch.object(er_agy, "version", return_value=(1, 2, 0)), \
                mock.patch.object(er_prompt, "new_nonce", return_value=NONCE):
            code, out, err = self.run_main(["--harness", "agy", "--allow-degraded"], stdin=ITALIAN)
        result = json.loads(out)
        self.assertIsNone(code, err)
        self.assertEqual((result["persona"], result["harness_version"]), ("user-message", "1.2.0"))
        self.assertIn("degraded mode", " ".join(w["message"] for w in result["warnings"]))
        cmd = calls[0]["cmd"]
        self.assertNotIn("--agent", cmd)
        self.assertIn("# The second editor", cmd[cmd.index("-p") + 1])
        self.assertEqual(calls[0]["files"], {})  # no agent file in degraded mode

    def test_timeout_exits_1_and_keeps_the_run(self):
        with mock.patch.object(er_run, "launch", side_effect=subprocess.TimeoutExpired("claude", 5)):
            code, result, _, _ = self.run_harness("claude", ["-t", ITALIAN, "--timeout", "5"])
        self.assertEqual((code, result["cause"]), (1, "timeout"))
        self.assertTrue(Path(result["run_dir"]).is_dir())

    def test_every_exit_2_lists_the_usable_harnesses(self):
        too_old = er_text.ReviewError("old", 2, "too-old")
        with mock.patch.object(er_claude, "check", side_effect=too_old), \
                mock.patch.object(er_agy, "available", return_value=True), \
                mock.patch.object(er_claude, "available", return_value=True), \
                mock.patch.object(er_codex, "available", return_value=False):
            code, out, _ = self.run_main(["--harness", "claude", "-t", ITALIAN])
        result = json.loads(out)
        self.assertEqual((code, result["cause"], result["usable_harnesses"]), (2, "too-old", ["agy"]))
        self.assertIn("could run it: agy", result["message"])

    def test_missing_harness_exits_2_and_lists_the_others(self):
        code, result, _, calls = self.run_harness("codex", ["-t", ITALIAN], installed=("agy",))
        self.assertEqual((code, result["cause"]), (2, "not-installed"))
        self.assertIn("agy", result["message"])
        self.assertEqual(calls, [])

    def test_agy_turn_never_started_exits_2_with_the_mcp_hint(self):
        def popen_and_log(*a, **kw):
            raise er_run.NotStarted()
        with mock.patch.object(er_run, "launch", side_effect=popen_and_log), \
                mock.patch.object(er_agy, "diagnose", return_value=" stalled: markitdown."):
            code, result, _, _ = self.run_harness("agy", ["-t", ITALIAN])
        self.assertEqual((code, result["cause"]), (2, "no-start"))
        self.assertIn("markitdown", result["message"])
        self.assertIn("run_dir", result)

    def test_failures_by_cause(self):
        code, result, _, _ = self.run_harness("codex", ["-t", ITALIAN], codex_stream(None, failed="401 Unauthorized"))
        self.assertEqual((code, result["cause"]), (2, "sign-in"))
        code, result, _, _ = self.run_harness("agy", ["-t", ITALIAN], agy_stream("quota exhausted", status="ERROR"))
        self.assertEqual((code, result["cause"]), (1, "quota"))

    def test_transient_failure_is_retried_once(self):
        code, result, err, calls = self.run_harness(
            "claude", ["-t", ITALIAN], claude_stream("503 overloaded", is_error=True), claude_stream(reply("R.")))
        self.assertIsNone(code, err)
        self.assertEqual(len(calls), 2)
        self.assertIn("retrying once", err)
        self.assertFalse(Path(calls[0]["cwd"]).parent.exists())  # the failed run's directory is gone

    def test_popen_failure_exits_1_and_keeps_the_run(self):
        code, result, _, _ = self.run_harness("claude", ["-t", ITALIAN], OSError(7, "Argument list too long"))
        self.assertEqual((code, result["cause"]), (1, "harness-error"))
        self.assertIn("Argument list too long", result["message"])
        self.assertTrue(Path(result["run_dir"]).is_dir())

    def test_agy_refuses_a_text_too_large_for_one_argument(self):
        text = (ITALIAN + " ") * (er_agy.ARG_LIMIT_BYTES // len(ITALIAN) + 5)
        code, result, _, calls = self.run_harness("agy", ["-t", text])
        self.assertEqual((code, result["cause"], calls), (1, "too-long", []))

    def test_unwritable_output_keeps_the_reply_in_the_run_dir(self):
        out = self.tmp / "out.md"
        with mock.patch.object(cli, "write", side_effect=OSError(13, "Permission denied")):
            code, result, _, _ = self.run_harness("claude", ["-t", ITALIAN, "-o", str(out)],
                                                  claude_stream(reply("Rivisto.")))
        self.assertEqual((code, result["cause"]), (1, "write-failed"))
        kept = Path(result["run_dir"]) / "kept-out.md"
        self.assertEqual(kept.read_text(encoding="utf-8"), "Rivisto.")
        self.assertIn(str(kept), result["message"])

    def test_codex_without_a_feature_list_warns(self):
        code, result, _, calls = self.run_harness("codex", ["-t", ITALIAN], codex_stream(reply("R.")))
        self.assertIsNone(code)
        self.assertIn("isolation", {w["code"] for w in result["warnings"]})
        self.assertNotIn("--disable", calls[0]["cmd"])

    def test_guards_before_spending(self):
        code, _, err = self.run_main(["-t", ITALIAN], env={er_run.GUARD_ENV: "1"})
        self.assertEqual(code, 1)
        self.assertIn("inside an editorial review", err)
        src = self.tmp / "doc.md"
        src.write_text(ITALIAN, encoding="utf-8")
        code, _, err = self.run_main(["-i", str(src), "-o", str(src)])
        self.assertEqual(code, 1)
        self.assertIn("overwrite", err)
        code, _, err = self.run_main(["-t", "Lorem ipsum dolor sit amet"])
        self.assertEqual(code, 1)
        self.assertIn("--language", err)
        code, _, err = self.run_main(["-t", "a " * (er_text.MAX_CHARS // 2 + 10)])
        self.assertEqual(code, 1)
        code, _, err = self.run_main(["--harness", "pigeon", "-t", "x"])
        self.assertEqual(code, 1)


if __name__ == "__main__":
    unittest.main()
