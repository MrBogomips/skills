"""Unit tests of scripts/skill_lint.py."""

import os
import sys
import tempfile
import unittest

SCRIPTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "plugins", "bogoskills", "scripts")
sys.path.insert(0, SCRIPTS)

import skill_lint  # noqa: E402

DESCRIPTION = "Checks things. Use when the user asks to check things. Not for other things."


class SkillLintTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.dir = os.path.join(tmp.name, "alpha")
        os.makedirs(self.dir)
        self.skill(body="Run the check and report what you find.\n")

    def write(self, relative, text):
        path = os.path.join(self.dir, relative)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as handle:
            handle.write(text)

    def skill(self, body="", description=DESCRIPTION, extra=""):
        self.write("SKILL.md", "---\nname: alpha\ndescription: %s\n%s---\n\n# Alpha\n\n%s" % (description, extra, body))

    def found(self, portable=False, public=True):
        return [(f["severity"], f["section"]) for f in skill_lint.lint_skill(self.dir, portable, public)]

    def test_clean_skill_has_no_findings(self):
        self.assertEqual(self.found(), [])

    # S12 frontmatter keys
    def test_unknown_key_error_in_portable(self):
        self.skill(extra="colour: blue\n")
        self.assertIn(("error", "S12"), self.found(portable=True))

    def test_unknown_key_warning_in_plugin(self):
        self.skill(extra="colour: blue\n")
        self.assertEqual(self.found(portable=False), [("warning", "S12")])

    def test_cc_key_info_in_portable(self):
        self.skill(extra="argument-hint: \"<file>\"\n")
        self.assertEqual(self.found(portable=True), [("info", "S12")])

    def test_cc_key_fine_in_plugin(self):
        self.skill(extra="effort: high\n")
        self.assertEqual(self.found(portable=False), [])

    # P2 plugin-only skills, marked `metadata.internal: true`
    PLUGIN_ONLY = "metadata:\n  internal: true\n"

    def test_plugin_files_error_in_portable(self):
        self.skill(body='Run `python3 "${CLAUDE_PLUGIN_ROOT}/scripts/x.py"`.\n')
        self.assertEqual(self.found(portable=True), [("error", "P2")])
        self.assertEqual(self.found(portable=False), [])

    def test_plugin_files_in_a_reference_or_script_error_in_portable(self):
        self.write("references/steps.md", "Read `${user_config.store_dir}`.\n")
        self.write("scripts/x.sh", 'cat "$CLAUDE_PLUGIN_ROOT/shared/a.md"\n')
        self.assertEqual(self.found(portable=True), [("error", "P2"), ("error", "P2")])

    def test_plugin_environment_in_a_script_or_asset_error_in_portable(self):
        self.write("scripts/x.py", 'root = os.environ["CLAUDE_PLUGIN_ROOT"]\n')
        self.write("assets/template.txt", "${CLAUDE_PLUGIN_DATA}/store\n")
        self.assertEqual(self.found(portable=True), [("error", "P2"), ("error", "P2")])

    def test_readme_mention_of_the_plugin_folder_passes(self):
        self.write("README.md", "The skill reads `${CLAUDE_PLUGIN_ROOT}`.\n")
        self.assertEqual(self.found(portable=True), [])

    def test_marked_skill_is_not_held_to_the_portable_rules(self):
        self.skill(body="Read `${CLAUDE_PLUGIN_ROOT}/shared/a.md`.\n", extra="effort: high\n" + self.PLUGIN_ONLY)
        self.assertEqual(self.found(portable=True), [])

    def test_marker_among_other_metadata(self):
        for metadata, expected in (("metadata:\n  minimum-model: Sonnet\n  internal: \"true\" # hidden\n", True),
                                   ("metadata: {internal: true}\n", True),
                                   ("metadata:\n  internal: false\n", False),
                                   ("metadata:\n  audience: internal\n", False), ("", False)):
            self.skill(extra=metadata)
            self.assertEqual(skill_lint.is_plugin_only(self.dir), expected, metadata)

    # P1 reserved words in the name
    def named(self, name):
        os.rename(self.dir, os.path.join(os.path.dirname(self.dir), name))
        self.dir = os.path.join(os.path.dirname(self.dir), name)
        self.write("SKILL.md", "---\nname: %s\ndescription: %s\n---\n\n# X\n\nRun the check.\n" % (name, DESCRIPTION))

    def test_reserved_word_error_in_portable(self):
        self.named("claude-helper")
        self.assertEqual(self.found(portable=True), [("error", "P1")])

    def test_reserved_word_warning_in_plugin(self):
        self.named("tools-for-anthropic")
        self.assertEqual(self.found(portable=False), [("warning", "P1")])

    def test_reserved_word_only_as_a_whole_word(self):
        self.named("claudette-notes")
        self.assertEqual(self.found(portable=True), [])

    # S4 contents list in long references
    def test_long_reference_without_contents_warns(self):
        self.write("references/guide.md", "# Guide\n\n" + "A line.\n" * 101)
        self.assertEqual(self.found(), [("warning", "S4")])

    def test_long_reference_with_contents_line(self):
        self.write("references/guide.md", "# Guide\n\nContents: One \u00b7 Two.\n\n" + "A line.\n" * 101)
        self.assertEqual(self.found(), [])

    def test_long_reference_with_contents_heading(self):
        self.write("references/guide.md", "# Guide\n\n## Contents\n\n- One\n\n" + "A line.\n" * 101)
        self.assertEqual(self.found(), [])

    def test_short_reference_needs_no_contents(self):
        self.write("references/guide.md", "# Guide\n\n" + "A line.\n" * 90)
        self.assertEqual(self.found(), [])

    # S4 size
    def test_long_skill_warns(self):
        self.skill(body="Line.\n" * 501)
        self.assertEqual(self.found(), [("warning", "S4")])

    # P6 development files
    def test_dev_dirs_and_files_error(self):
        for relative in ("tests/a.md", "evals/evals.json", "alpha-workspace/x.md", "scenarios/s.md",
                         "scripts/test_a.py", "scripts/a_test.py"):
            self.write(relative, "x\n")
        self.assertEqual(self.found().count(("error", "P6")), 6)

    def test_ignored_artifacts_pass(self):
        self.write("scripts/__pycache__/a.cpython-313.pyc", "x")
        self.write(".DS_Store", "x")
        self.assertEqual(self.found(), [])

    # S7 script invocation
    def test_bare_script_in_code_block_warns(self):
        self.write("scripts/check.sh", "echo\n")
        self.skill(body="```bash\nscripts/check.sh --all\n```\n")
        self.assertEqual(self.found(), [("warning", "S7")])

    def test_run_inline_bare_script_warns(self):
        self.write("scripts/check.sh", "echo\n")
        self.skill(body="Re-run `scripts/check.sh` and compare.\n")
        self.assertEqual(self.found(), [("warning", "S7")])

    def test_bare_script_in_reference_warns(self):
        self.write("scripts/check.py", "pass\n")
        self.write("references/steps.md", "Then run `./scripts/check.py out`.\n")
        self.assertEqual(self.found(), [("warning", "S7")])

    def test_interpreter_call_passes(self):
        self.write("scripts/check.py", "pass\n")
        self.skill(body="```bash\npython3 scripts/check.py --all\n```\n\nRun `bash scripts/check.py`.\n")
        self.assertEqual(self.found(), [])

    def test_prose_mention_passes(self):
        self.write("scripts/check.py", "pass\n")
        self.skill(body="`scripts/check.py` writes the report.\n")
        self.assertEqual(self.found(), [])

    def test_unbundled_path_passes(self):
        self.skill(body="```text\nRun: scripts/sync.sh\n```\n\n```bash\nscripts/sync.sh\n```\n")
        self.assertEqual(self.found(), [])

    # P3 placeholders
    def test_placeholder_warns(self):
        self.skill(body="TODO: explain the second step.\n\nAsk {{user_name}} first.\n")
        self.assertEqual(self.found(), [("warning", "P3"), ("warning", "P3")])

    def test_placeholder_in_code_passes(self):
        self.skill(body="Flag `TODO` lines.\n\n```text\nTODO {{x}}\n```\n")
        self.assertEqual(self.found(), [])

    # S3 language
    def test_italian_trigger_warns(self):
        self.skill(description='Learns the voice. Use when the author says "non scrivo mai così" or '
                               '"fammi le domande difficili".')
        self.assertEqual(self.found(), [("warning", "S3"), ("warning", "S3")])

    def test_french_trigger_warns(self):
        self.skill(description='Writes text. Use for "rédige un message pour l\'équipe".')
        self.assertEqual(self.found(), [("warning", "S3")])

    def test_german_and_spanish_triggers_warn(self):
        self.skill(description='Writes text. Use for "schreib einen kurzen Bericht" or "escribe un post para LinkedIn".')
        self.assertEqual(self.found(), [("warning", "S3"), ("warning", "S3")])

    def test_loanwords_pass(self):
        self.skill(description='Makes images with "Nano Banana". Use for "kaizen" reviews, "ad hoc" fixes, '
                               '"per se" checks, a "résumé" or "make the sky purple". Not for "non-English" text.')
        self.assertEqual(self.found(), [])

    def test_foreign_in_code_fence_passes(self):
        self.skill(body='```text\n"non scrivo mai così"\nIl testo della mail non è pronto per il cliente.\n```\n')
        self.assertEqual(self.found(), [])

    def test_custom_skips_language(self):
        self.skill(description='Scrive. Usa quando l\'utente dice "non scrivo mai così".')
        self.assertEqual(self.found(public=False), [])

    def test_italian_body_warns(self):
        self.skill(body="Leggi il file e scrivi il riepilogo della sessione. Non cambiare i file che non sono "
                        "nel perimetro, e chiedi sempre prima di procedere con le modifiche della cartella.\n")
        self.assertEqual(self.found(), [("warning", "S3")])

    def test_english_body_passes(self):
        self.skill(body="Read the file and write the summary of the session. Do not change files outside the "
                        "scope, and always ask before you change the folder.\n")
        self.assertEqual(self.found(), [])

    # final review fixes
    def test_no_frontmatter_body_key_lines_are_not_keys(self):
        self.write("SKILL.md", "# Alpha\n\nArguments: here\n")
        self.assertNotIn(("warning", "S12"), self.found())

    def test_check_frontmatter_name_and_description(self):
        self.write("SKILL.md", "---\nname: Other_Name\n---\n\nBody.\n")
        sections = sorted(f["section"] for f in skill_lint.check_frontmatter(self.dir))
        self.assertEqual(sections, ["description", "name", "name"])
        self.write("SKILL.md", "no frontmatter\n")
        self.assertEqual([f["section"] for f in skill_lint.check_frontmatter(self.dir)], ["frontmatter"])

    def test_nested_reference_language_checked(self):
        self.write("references/languages/it.md", 'Use "fammi le domande difficili" here.\n')
        self.assertEqual(self.found(), [("warning", "S3")])

    def test_skill_readme_language_checked(self):
        self.write("README.md", '# Alpha\n\nAsk: "non scrivo mai così".\n')
        self.assertEqual(self.found(), [("warning", "S3")])

    # command line, for a skill outside any plugin
    def test_cli_reports_broken_frontmatter(self):
        import subprocess
        script = os.path.join(SCRIPTS, "skill_lint.py")
        self.write("SKILL.md", "---\nname: Other_Name\n---\n\nBody.\n")
        done = subprocess.run([sys.executable, script, self.dir], capture_output=True, text=True)
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("[name]", done.stdout)
        self.assertIn("[description]", done.stdout)

    def test_cli_lints_a_loose_skill(self):
        import subprocess
        script = os.path.join(SCRIPTS, "skill_lint.py")
        self.write("tests/a.md", "x\n")
        done = subprocess.run([sys.executable, script, self.dir], capture_output=True, text=True)
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("[P6]", done.stdout)
        os.remove(os.path.join(self.dir, "tests", "a.md"))
        os.rmdir(os.path.join(self.dir, "tests"))
        self.skill(description='Does it. Use for "non scrivo mai così".')
        done = subprocess.run([sys.executable, script, "--custom", self.dir], capture_output=True, text=True)
        self.assertEqual((done.returncode, "[S3]" in done.stdout), (0, False), done.stdout + done.stderr)
        done = subprocess.run([sys.executable, script, "--json", self.dir], capture_output=True, text=True)
        self.assertEqual(done.returncode, 0)
        self.assertIn('"S3"', done.stdout)

    # agents
    def test_agent_language_and_placeholder(self):
        path = os.path.join(self.dir, "agent.md")
        with open(path, "w", encoding="utf-8") as handle:
            handle.write('---\nname: a\ndescription: Reviews. Use for "fammi le domande difficili".\n---\n\nTBD.\n')
        found = [(f["severity"], f["section"]) for f in skill_lint.lint_agent(path, True)]
        self.assertEqual(sorted(found), [("warning", "P3"), ("warning", "S3")])


if __name__ == "__main__":
    unittest.main()
