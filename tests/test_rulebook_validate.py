"""Unit tests of scripts/validate.py."""

import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

SCRIPTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "plugins", "bogoskills", "scripts")
sys.path.insert(0, SCRIPTS)

import validate  # noqa: E402

HEAD = "---\nsummary: One line.\n---\n\n# %s\n\nIntro paragraph.\n\n"
SKILL_README = HEAD + ("## Why\n\nText.\n\n## Use cases\n\n### Scenario\n\n**Context:** A.\n\n**Action:** B.\n\n**Result:** C.\n\n"
                       "## Usage\n\nText.\n\n## Inputs and outputs\n\nText.\n")
PLUGIN_README = HEAD + ("## Why\n\nText.\n\n## Use cases\n\n### Scenario\n\n**Context:** A.\n\n**Action:** B.\n\n**Result:** C.\n\n"
                        "## Included components\n\n- [alpha](skills/alpha/README.md)\n\n"
                        "## Agents\n\n`reviewer` checks things.\n\n"
                        "## Installation\n\nText.\n\n## Quick start\n\nText.\n\n## License\n\nMIT\n")


class ValidateTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = self.tmp.name
        self.addCleanup(self.tmp.cleanup)
        self.write(".claude-plugin/plugin.json",
                   json.dumps({"name": "demo", "version": "0.1.0", "description": "A demo."}))
        self.write("README.md", PLUGIN_README % "demo")
        self.write("skills/alpha/SKILL.md", "---\nname: alpha\ndescription: Does alpha.\n---\n")
        self.write("skills/alpha/README.md", SKILL_README % "alpha")
        self.write("agents/reviewer.md", "---\nname: reviewer\ndescription: Reviews.\n---\n")

    def write(self, relative, text):
        path = os.path.join(self.root, relative)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as handle:
            handle.write(text)

    def errors(self):
        found = validate.validate(self.root, run_claude=False)
        return [(os.path.relpath(f["path"], self.root), f["section"]) for f in found if f["severity"] == "error"]

    def test_complete_plugin_has_no_findings(self):
        self.assertEqual(validate.validate(self.root, run_claude=False), [])

    def test_manifest_fields(self):
        self.write(".claude-plugin/plugin.json", json.dumps({"name": "Demo_X", "version": "1.0"}))
        self.assertEqual(self.errors()[:3], [(".claude-plugin/plugin.json", "name"),
                                             (".claude-plugin/plugin.json", "version"),
                                             (".claude-plugin/plugin.json", "description")])

    def test_missing_manifest_is_one_error(self):
        os.remove(os.path.join(self.root, ".claude-plugin", "plugin.json"))
        found = validate.validate(self.root, run_claude=False)
        self.assertEqual([(f["severity"], f["section"]) for f in found], [("error", "manifest")])

    def test_skill_frontmatter(self):
        self.write("skills/alpha/SKILL.md", "---\nname: other\ndescription: %s\n---\n" % ("x" * 1025))
        found = [e for e in self.errors() if e[0] == "skills/alpha/SKILL.md"]
        self.assertEqual(found, [("skills/alpha/SKILL.md", "name"), ("skills/alpha/SKILL.md", "description")])
        self.write("skills/alpha/SKILL.md", "no frontmatter\n")
        self.assertEqual(self.errors(), [("skills/alpha/SKILL.md", "frontmatter")])

    def test_agent_frontmatter(self):
        self.write("agents/reviewer.md", "---\nname: reviewer\n---\n")
        self.assertEqual(self.errors(), [("agents/reviewer.md", "description")])

    def test_missing_and_broken_readmes(self):
        os.remove(os.path.join(self.root, "skills", "alpha", "README.md"))
        self.assertIn(("skills/alpha/README.md", "file"), self.errors())
        self.write("skills/alpha/README.md", (SKILL_README % "alpha").replace("## Usage", "## How"))
        self.assertIn(("skills/alpha/README.md", "Usage"), self.errors())

    def test_plugin_readme_is_checked_against_components(self):
        self.write("README.md", (PLUGIN_README % "demo").replace("## Agents\n\n`reviewer` checks things.\n\n", ""))
        self.assertEqual(self.errors(), [("README.md", "Agents")])

    def all_findings(self, **options):
        found = validate.validate(self.root, run_claude=False, **options)
        return [(f["severity"], f["section"]) for f in found]

    def test_skill_lint_findings_included(self):
        self.write("skills/alpha/SKILL.md", '---\nname: alpha\ndescription: Does alpha. Use for "non scrivo mai così".\n---\n')
        self.assertEqual(self.all_findings(), [("warning", "S3")])
        script = os.path.join(SCRIPTS, "validate.py")
        done = subprocess.run([sys.executable, script, "--no-claude", self.root], capture_output=True, text=True)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)

    def test_dev_file_fails_validation(self):
        self.write("skills/alpha/tests/case.md", "x\n")
        self.assertIn(("error", "P6"), self.all_findings())
        script = os.path.join(SCRIPTS, "validate.py")
        done = subprocess.run([sys.executable, script, "--no-claude", self.root], capture_output=True, text=True)
        self.assertEqual(done.returncode, 1)

    def test_development_material_in_the_plugin_is_an_error(self):
        for path in ("tests/validate.sh", "site/index.html", "docs/guide.md", ".github/workflows/ci.yml",
                     "scripts/test_run.py", "shared/evals/case.md"):
            with self.subTest(path):
                self.write(path, "x\n")
                self.assertEqual([f for f in self.all_findings() if f[0] == "error"], [("error", "P7")])
                shutil.rmtree(os.path.join(self.root, path.split("/")[0]))

    def test_a_plugin_inside_the_plugin_is_an_error(self):
        self.write("extra/.claude-plugin/plugin.json", "{}")
        self.assertIn(("error", "P7"), self.all_findings())

    def test_repository_files_in_the_plugin_are_a_warning(self):
        self.write("AGENTS.md", "# Rules\n")
        self.assertEqual(self.all_findings(), [("warning", "P7")])

    def test_a_plugin_at_the_repository_root_is_a_warning(self):
        subprocess.run(["git", "init", "-q", self.root], check=True)
        self.assertEqual(self.all_findings(), [("warning", "P7")])

    def test_what_git_ignores_does_not_count(self):
        subprocess.run(["git", "init", "-q", self.root], check=True)
        self.write(".gitignore", "drafts/\n")
        self.write("drafts/idea.md", "x\n")
        self.assertEqual(self.all_findings(), [("warning", "P7")])

    def test_a_folder_with_only_ignored_files_does_not_count(self):
        subprocess.run(["git", "init", "-q", self.root], check=True)
        self.write(".gitignore", "__pycache__/\nsettings.local.json\n")
        self.write("tests/__pycache__/a.pyc", "x\n")
        self.write(".claude/settings.local.json", "{}\n")
        self.assertEqual(self.all_findings(), [("warning", "P7")])
        self.write("tests/case.md", "x\n")
        self.assertIn(("error", "P7"), self.all_findings())

    def test_files_a_plugin_ships_are_fine(self):
        for path in ("LICENSE", "scripts/run.py", "shared/rules/testing.md", "skills/alpha/references/site.md"):
            self.write(path, "x\n")
        self.assertEqual([f for f in self.all_findings() if f[1] == "P7"], [])

    def test_agent_lint_findings_included(self):
        self.write("agents/reviewer.md", "---\nname: reviewer\ndescription: Reviews.\n---\n\nTODO\n")
        self.assertEqual(self.all_findings(), [("warning", "P3")])

    def test_custom_flag_skips_language(self):
        self.write("skills/alpha/SKILL.md", '---\nname: alpha\ndescription: Does alpha. Use for "non scrivo mai così".\n---\n')
        self.assertEqual(self.all_findings(public=False), [])
        script = os.path.join(SCRIPTS, "validate.py")
        done = subprocess.run([sys.executable, script, "--no-claude", "--custom", self.root],
                              capture_output=True, text=True)
        self.assertNotIn("S3", done.stdout)

    def test_portable_flag_makes_unknown_key_error(self):
        self.write("skills/alpha/SKILL.md", "---\nname: alpha\ndescription: Does alpha.\ncolour: blue\n---\n")
        self.assertEqual(self.all_findings(), [("warning", "S12")])
        self.assertEqual(self.all_findings(portable=True), [("error", "S12")])
        script = os.path.join(SCRIPTS, "validate.py")
        done = subprocess.run([sys.executable, script, "--no-claude", "--portable", self.root],
                              capture_output=True, text=True)
        self.assertEqual(done.returncode, 1)

    def test_portable_plugin_names_its_plugin_only_skills(self):
        self.write("skills/alpha/SKILL.md", "---\nname: alpha\ndescription: Does alpha.\nmetadata:\n  internal: true\n"
                                            "---\n\nRead `${CLAUDE_PLUGIN_ROOT}/shared/a.md`.\n")
        self.assertEqual(self.all_findings(portable=True), [("error", "Installation")])
        self.write("README.md", (PLUGIN_README % "demo").replace(
            "## Installation\n\nText.", "## Installation\n\n`alpha` works only in the plugin."))
        self.assertEqual(self.all_findings(portable=True), [])

    def test_plugin_only_skill_offers_no_standalone_install(self):
        self.write("skills/alpha/SKILL.md", "---\nname: alpha\ndescription: Does alpha.\nmetadata:\n  internal: true\n"
                                            "---\n\nRead `${CLAUDE_PLUGIN_ROOT}/shared/a.md`.\n")
        self.write("README.md", (PLUGIN_README % "demo").replace("## Installation\n\nText.", "## Installation\n\n`alpha`: no."))
        self.write("skills/alpha/README.md", (SKILL_README % "alpha").replace(
            "## Usage", "## Installation\n\n`npx skills add x`\n\n## Usage"))
        self.assertEqual(self.all_findings(portable=True), [("error", "Installation")])

    def test_needless_plugin_only_mark_is_an_error_in_portable(self):
        self.write("skills/alpha/SKILL.md", "---\nname: alpha\ndescription: Does alpha.\nmetadata:\n  internal: true\n---\n")
        self.write("README.md", (PLUGIN_README % "demo").replace("## Installation\n\nText.", "## Installation\n\n`alpha`: no."))
        self.assertEqual(self.all_findings(portable=True), [("error", "P2")])
        self.assertEqual(self.all_findings(), [])

    def test_cli_exit_status(self):
        script = os.path.join(SCRIPTS, "validate.py")
        done = subprocess.run([sys.executable, script, "--no-claude", self.root], capture_output=True, text=True)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)
        self.write("README.md", "# demo\n")
        done = subprocess.run([sys.executable, script, "--no-claude", "--json", self.root],
                              capture_output=True, text=True)
        self.assertEqual(done.returncode, 1)
        self.assertTrue(json.loads(done.stdout))

    def fake_claude(self, body):
        bin_dir = os.path.join(self.root, "fakebin")
        os.makedirs(bin_dir, exist_ok=True)
        path = os.path.join(bin_dir, "claude")
        with open(path, "w", encoding="utf-8") as handle:
            handle.write("#!/bin/sh\n" + body)
        os.chmod(path, 0o755)
        saved = os.environ.get("PATH", "")
        os.environ["PATH"] = bin_dir + os.pathsep + saved
        self.addCleanup(os.environ.__setitem__, "PATH", saved)

    def claude_findings(self):
        found = validate.validate(self.root)
        return [(f["severity"], f["message"]) for f in found if f["section"] == "claude plugin validate"]

    def test_claude_step_passes_the_root_and_strict(self):
        self.fake_claude('[ "$1 $2 $4" = "plugin validate --strict" ] && [ -d "$3" ]\n')
        self.assertEqual(self.claude_findings(), [("info", "passed with --strict")])

    def test_claude_step_failure_is_an_error_with_its_output(self):
        self.fake_claude('printf "bad field \\377\\n"; exit 1\n')
        found = self.claude_findings()
        self.assertEqual(found[0][0], "error")
        self.assertIn("bad field", found[0][1])

    def test_claude_step_reports_when_the_cli_is_missing(self):
        saved = os.environ.get("PATH", "")
        os.environ["PATH"] = self.root
        self.addCleanup(os.environ.__setitem__, "PATH", saved)
        found = validate.validate(self.root)
        self.assertEqual([(f["severity"], f["section"]) for f in found], [("info", "claude plugin validate")])


if __name__ == "__main__":
    unittest.main()
