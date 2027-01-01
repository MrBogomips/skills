# Route: plugin-dev

For the parts of a skill that are not a skill: an agent it dispatches, a hook that enforces one of its
rules, a command, plugin settings. The skill itself still takes the direct or the skill-creator route.

1. First decide that the part is needed. An agent earns its place when the work needs a fresh context
   or read-only tools; a hook when the runs with the skill show a step being skipped (C5, C6); a rule
   the model follows when told stays a sentence in the skill.
2. Hand plugin-dev the part to write, with these constraints:
   - an agent file is a contract: role, inputs, output format, and a "done when" that can be checked;
     `model` and `color` are optional (C1);
   - a read-only agent lists read-only tools (C2);
   - a hook uses a command for facts and a prompt only for judgement (C5);
   - when the skill ships in a plugin, paths stay inside it, through its root variable, and the skill is marked plugin-only (P2).
3. Do not take its skill template for the skill: it adds a `version` key and a title-case `name`, which
   break rules S12 and P1.
4. A new plugin gets a folder of its own, `plugins/<name>/` unless the project says otherwise: an install
   copies the whole folder, so tests, site and documentation stay outside it. Its marketplace entry is a
   `git-subdir` source with that `path` (P7).
5. When the skill ships in a plugin, these parts make it plugin-only: say so in the plugin's README.
6. Go back to step 7 of `SKILL.md`, or to step 8 of `procedure.md` for an operating procedure.
