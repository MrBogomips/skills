// Unit tests of the pages written from the repository's READMEs, on small repositories written to a
// temporary folder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { catalog, sidebar } from "../src/lib/catalog.mjs";
import {
  fenceLanguages,
  installPage,
  linkNames,
  metaDescription,
  parseReadme,
  pluginPage,
  relativeLink,
  rewriteLinks,
  scanFences,
  skillPage,
  skillTitle,
  usesSection,
  workflowAnchors,
  workflowsPage,
  writePages,
} from "./prepare.mjs";

const README = `---
summary: Checks on evidence whether a session meets its Definition of Done, then tidies up.
---

# done

\`done\` checks whether a session is finished. See [the format](references/init.md).

## Why

Agents call work done too early. See [Usage](#usage) and the [plugin](../README.md#installation).

\`\`\`
/skills:done --check
\`\`\`

## Usage

\`\`\`text
[not a link](nowhere.md)
\`\`\`
`;

const PLUGIN_README = `---
summary: Small general-purpose skills for daily work with coding agents, each on its own.
---

# skills

Small skills for daily work.

## Included components

| Skill | What it does |
|---|---|
| [\`done\`](done/README.md) | Checks a session. |
| [\`pause\`](pause/README.md) | Pauses a session. |

## Installation

Run it.

## License

[MIT](../LICENSE)
`;

const PLUGINS = [
  { id: "skills", readme: "skills/README.md", manifest: ".claude-plugin/plugin.json", skillsDir: "skills", title: { en: "skills plugin: standalone agent skills", it: "plugin skills: skill autonome per agenti" }, label: { en: "Standalone skills", it: "Skill autonome" } },
];

function repo(files) {
  const root = mkdtempSync(join(tmpdir(), "site-prepare-"));
  const all = {
    LICENSE: "MIT\n",
    ".claude-plugin/plugin.json": JSON.stringify({ name: "skills", version: "3.1.0" }),
    "skills/README.md": PLUGIN_README,
    "skills/done/SKILL.md": "---\nname: done\n---\n",
    "skills/done/README.md": README,
    "skills/done/references/init.md": "# init\n",
    "skills/pause/SKILL.md": "---\nname: pause\n---\n",
    "skills/pause/README.md": README.replace(/done/g, "pause"),
    ...files,
  };
  for (const [path, text] of Object.entries(all)) {
    if (text === null) continue;
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  return root;
}

function withRepo(files, fn) {
  const root = repo(files);
  try {
    return fn(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("reads the summary and the body without front matter and H1", () => {
  const { summary, name, body } = parseReadme(README, "skills/done/README.md");
  assert.equal(summary, "Checks on evidence whether a session meets its Definition of Done, then tidies up.");
  assert.equal(name, "done");
  assert.match(body, /^`done` checks whether/);
  assert.doesNotMatch(body, /^# done/m);
});

test("refuses a README with no summary or no H1", () => {
  assert.throws(() => parseReadme("# done\n\nText.\n", "x/README.md"), /x\/README\.md: no "summary:"/);
  assert.throws(() => parseReadme("---\nsummary: A.\n---\n\nText.\n", "x/README.md"), /x\/README\.md: no "# " title/);
});

test("keeps a description that fits and shortens a long one at a word boundary", () => {
  const fits = "Checks on evidence whether a work session meets its Definition of Done, then tidies up.";
  assert.equal(metaDescription(fits), fits);
  const long = `${"Checks on evidence whether a work session meets its Definition of Done, ".repeat(3)}then tidies up.`;
  const short = metaDescription(long);
  assert.ok(short.length <= 160 && short.length >= 70, `${short.length}: ${short}`);
  assert.match(short, /\w…$/);
  assert.ok(long.startsWith(short.slice(0, -1)));
  assert.throws(() => metaDescription("Too short."), /shorter than 70/);
  assert.throws(() => metaDescription(`A summary that starts well ${"x".repeat(150)}.`), /cannot be shortened/);
});

test("names a skill page within the title limits", () => {
  assert.equal(skillTitle("done", "skills"), "done skill (skills plugin)");
  for (const [s, p] of [["tldr", "skills"], ["editorial-review", "skills"], ["voice-maintain", "personal-voice"]]) {
    for (const lang of ["en", "it"]) {
      const full = `${skillTitle(s, p, lang)} · skills`;
      assert.ok(full.length >= 30 && full.length <= 60, full);
    }
  }
  assert.equal(skillTitle("done", "skills", "it"), "skill done (plugin skills)");
});

test("gives a language to bare code fences only", () => {
  const out = fenceLanguages("```\na\n```\n\n```sh\nb\n```\n");
  assert.equal(out, "```text\na\n```\n\n```sh\nb\n```\n");
});

test("rewrites README links to site pages and repository files, leaving code alone", () =>
  withRepo({}, (root) => {
    const pages = new Map([["skills/README.md", "plugins/skills/"], ["skills/done/README.md", "plugins/skills/done/"]]);
    const out = rewriteLinks(parseReadme(README, "skills/done/README.md").body, "skills/done/README.md", { root, pages, here: "plugins/skills/done/" });
    assert.match(out, /\[the format\]\(https:\/\/github\.com\/MrBogomips\/skills\/blob\/main\/skills\/done\/references\/init\.md\)/);
    assert.match(out, /\[plugin\]\(\.\.\/#installation\)/);
    assert.match(out, /\[Usage\]\(#usage\)/);
    assert.match(out, /\[not a link\]\(nowhere\.md\)/);
  }));

test("links a folder to its tree and refuses a link to a missing file", () =>
  withRepo({}, (root) => {
    const ctx = { root, pages: new Map() };
    assert.equal(rewriteLinks("[r](references/)", "skills/done/README.md", ctx), "[r](https://github.com/MrBogomips/skills/tree/main/skills/done/references/)");
    assert.throws(() => rewriteLinks("[x](missing.md)", "skills/done/README.md", ctx), /skills\/done\/README\.md: link to a missing file skills\/done\/missing\.md/);
  }));

test("links pages relatively, so the Italian copies stay in Italian", () => {
  assert.equal(relativeLink("plugins/kaizen/kaizen/", "plugins/kaizen/"), "../");
  assert.equal(relativeLink("plugins/kaizen/", "plugins/kaizen/kaizen/"), "kaizen/");
  assert.equal(relativeLink("install/", "plugins/skills/"), "../plugins/skills/");
  assert.equal(relativeLink("plugins/skills/", "plugins/skills/"), "./");
});

test("keeps a link's title and query, and checks the file without them", () =>
  withRepo({}, (root) => {
    const ctx = { root, pages: new Map([["skills/done/README.md", "plugins/skills/done/"]]), here: "plugins/skills/" };
    assert.equal(rewriteLinks('[d](done/README.md "Done")', "skills/README.md", ctx), '[d](done/ "Done")');
    assert.equal(
      rewriteLinks("[d](done/README.md?plain=1#usage)", "skills/README.md", ctx),
      "[d](https://github.com/MrBogomips/skills/blob/main/skills/done/README.md?plain=1#usage)",
    );
  }));

test("closes a fence only on the same marker, at least as long", () => {
  const kinds = scanFences(["~~~~md", "~~~", "```", "~~~~", "after"]).map((k) => k.kind);
  assert.deepEqual(kinds, ["open", "code", "code", "close", "text"]);
  assert.equal(fenceLanguages("~~~~\n~~~\n[x](y.md)\n~~~~\n"), "~~~~text\n~~~\n[x](y.md)\n~~~~\n");
  assert.equal(rewriteLinks("~~~~\n~~~\n[x](missing.md)\n~~~~\n", "README.md", { root: "/", pages: new Map() }), "~~~~\n~~~\n[x](missing.md)\n~~~~\n");
});

test("orders the skills as the plugin README lists them, with the plugin's version", () =>
  withRepo({}, (root) => {
    const [plugin] = catalog(root, PLUGINS);
    assert.equal(plugin.version, "3.1.0");
    assert.deepEqual(plugin.skills.map((s) => s.name), ["done", "pause"]);
  }));

test("refuses a skill named index, whose page would replace the plugin overview", () =>
  withRepo({ "skills/index/SKILL.md": "---\nname: index\n---\n", "skills/index/README.md": README }, (root) => {
    assert.throws(() => catalog(root, PLUGINS), /skills\/index: a skill named "index"/);
  }));

test("refuses a skill the plugin README does not list, or one with no README", () => {
  withRepo({ "skills/tldr/SKILL.md": "---\nname: tldr\n---\n", "skills/tldr/README.md": README }, (root) => {
    assert.throws(() => catalog(root, PLUGINS), /skills\/README\.md: "Included components" does not list tldr/);
  });
  withRepo({ "skills/pause/README.md": null }, (root) => {
    assert.throws(() => catalog(root, PLUGINS), /skills\/pause: no README\.md/);
  });
});

test("builds one sidebar group per plugin, overview first", () =>
  withRepo({}, (root) => {
    const [group] = sidebar(catalog(root, PLUGINS));
    assert.equal(group.label, "Standalone skills");
    assert.deepEqual(group.translations, { it: "Skill autonome" });
    assert.deepEqual(group.items.map((i) => i.slug), ["plugins/skills", "plugins/skills/done", "plugins/skills/pause"]);
    assert.equal(group.items[0].label, "skills plugin", "not a bare Overview, which the pagination would repeat");
    assert.deepEqual(group.items[0].translations, { it: "plugin skills" });
  }));

test("writes a skill page with its front matter, plugin line and rewritten links", () =>
  withRepo({}, (root) => {
    const [plugin] = catalog(root, PLUGINS);
    const dates = (path) => (path.endsWith("plugin.json") ? { published: "2026-10-01", updated: "2026-11-25" } : { published: "2026-11-01", updated: "2026-11-20" });
    const page = skillPage(plugin, plugin.skills[0], { root, pages: new Map([["skills/README.md", "plugins/skills/"]]), dates });
    assert.match(page, /^---\ntitle: "done skill \(skills plugin\)"\ndescription: "Checks on evidence whether a session meets its Definition of Done, then tidies up\."/);
    assert.match(page, /\npublished: 2026-11-01\nlastUpdated: 2026-11-25\n/, "updated with the manifest, published with the README");
    assert.match(page, /editUrl: "https:\/\/github\.com\/MrBogomips\/skills\/edit\/main\/skills\/done\/README\.md"/);
    assert.match(page, /Part of the \[`skills`\]\(\.\.\/\) plugin, version 3\.1\.0/);
    assert.match(page, /```text\n\/skills:done --check/);
  }));

test("writes a plugin page that links its skills' pages", () =>
  withRepo({}, (root) => {
    const [plugin] = catalog(root, PLUGINS);
    const pages = new Map([["skills/done/README.md", "plugins/skills/done/"], ["skills/pause/README.md", "plugins/skills/pause/"]]);
    const page = pluginPage(plugin, { root, pages, dates: () => ({ published: "2026-11-01", updated: "2026-11-20" }) });
    assert.match(page, /title: "skills plugin: standalone agent skills"/);
    assert.match(page, /\[`done`\]\(done\/\)/);
    assert.match(page, /\[MIT\]\(https:\/\/github\.com\/MrBogomips\/skills\/blob\/main\/LICENSE\)/);
  }));

test("writes the install page from the named sections of the repository README", () =>
  withRepo({ "README.md": "# skills\n\nIntro.\n\n## Install\n\nRun it.\n\n### Any agent\n\nThis.\n\n```md\n## Example\n```\n\n## Skills\n\nNot this.\n\n## Plugins\n\nThat.\n" }, (root) => {
    const page = installPage({ root, pages: new Map(), dates: () => ({ published: "2026-11-01", updated: "2026-11-20" }) }, ["Install", "Plugins"]);
    assert.match(page, /## Install\n\nRun it\.\n\n### Any agent\n\nThis\.\n\n```md\n## Example\n```\n\n## Plugins\n\nThat\./, "a heading inside a fence does not end the section");
    assert.doesNotMatch(page, /Not this|Intro/);
    assert.throws(() => installPage({ root, pages: new Map(), dates: () => ({}) }, ["Missing"]), /README\.md: no "## Missing" section/);
  }));

const WORKFLOWS_README = "# skills\n\n## Install\n\nRun it.\n\n## Workflows\n\nIn sequence.\n\n### Close a session, then `hand` over\n\n1. [`done`](skills/done/README.md): check it.\n\n```md\n### Not a workflow\n```\n\n## License\n\nMIT.\n";

test("finds the workflows of the repository README by their heading ids", () => {
  assert.deepEqual(workflowAnchors(WORKFLOWS_README), ["close-a-session-then-hand-over"]);
  assert.deepEqual(workflowAnchors("# skills\n\n## Install\n\nRun it.\n"), []);
});

test("writes the workflows page and points a README's workflow link to it", () =>
  withRepo({ "README.md": WORKFLOWS_README }, (root) => {
    const pages = new Map([["skills/done/README.md", "plugins/skills/done/"]]);
    const anchors = new Map([["README.md#close-a-session-then-hand-over", "workflows/"]]);
    const context = { root, pages, anchors, dates: () => ({ published: "2026-11-01", updated: "2026-11-20" }) };
    const page = workflowsPage(context);
    assert.match(page, /^---\ntitle: "Workflows: skills that work in sequence"/);
    assert.match(page, /\[`done`\]\(\.\.\/plugins\/skills\/done\/\)/);
    assert.doesNotMatch(page, /Run it|MIT/);
    const link = rewriteLinks("[Close](../../README.md#close-a-session-then-hand-over)", "skills/done/README.md", { ...context, here: "plugins/skills/done/" });
    assert.equal(link, "[Close](../../../workflows/#close-a-session-then-hand-over)");
    const other = rewriteLinks("[Install](../../README.md#install)", "skills/done/README.md", { ...context, here: "plugins/skills/done/" });
    assert.equal(other, "[Install](https://github.com/MrBogomips/skills/blob/main/README.md#install)");
  }));

test("writes the workflows page only when the repository README has the section", () => {
  const dates = () => ({ published: "2026-11-01", updated: "2026-11-20" });
  const base = "# skills\n\n## Skills and plugins\n\nL.\n\n## Install\n\nR.\n\n## Plugins\n\nP.\n";
  const withWorkflows = `${base}\n## Workflows\n\n### Ship\n\n1. [\`done\`](skills/done/README.md): check it.\n`;
  for (const [readme, expected] of [[withWorkflows, true], [base, false]]) {
    withRepo({ "README.md": readme, "skills/pause/references/init.md": "# init\n" }, (root) => {
      const docs = join(root, "docs");
      mkdirSync(docs);
      const { written } = writePages(root, docs, { plugins: PLUGINS, dates });
      assert.equal(written.some((f) => f.endsWith("workflows.md")), expected);
    });
  }
});

const LEADS = (name) => ({ done: "plugins/skills/done/", "status.md": "map/#file-status" })[name];

test("links the first mention of a name in each section, and only that one", () => {
  const text = "`done` and `done`.\n\n## `done` here\n\n`done`, `status.md`, `other`.\n\n#### Deeper\n\n`done`\n\n### Next\n\n`done`\n\n```text\n`done`\n```";
  assert.equal(linkNames(text, "plugins/skills/pause/", LEADS),
    "[`done`](../done/) and `done`.\n\n## `done` here\n\n[`done`](../done/), [`status.md`](../../../map/#file-status), `other`.\n\n#### Deeper\n\n`done`\n\n### Next\n\n[`done`](../done/)\n\n```text\n`done`\n```");
});

test("a name already linked in its section is not linked again, and a link's own code is left alone", () =>
  assert.equal(linkNames("See [`done`](x/) and `done`; [the `status.md` file](y/).", "a/", LEADS), "See [`done`](x/) and `done`; [the `status.md` file](y/)."));

const MAP = {
  artifacts: { status: { path: "status.md" }, code: { path: "code and commits" } },
  skills: { done: { plugin: "skills", starts: "the person", creates: {}, updates: { status: "Now line" }, reads: { status: "where it is", code: "facts" }, calls: {}, next: { tldr: "to sum up" } }, tldr: { plugin: "skills", starts: "the person", creates: {}, updates: {}, reads: {}, calls: {}, next: {} } },
};

test("says who starts a skill and what it does to each file, leaving out what it does to none", () => {
  const text = usesSection("done", MAP, "plugins/skills/done/", "en");
  assert.match(text, /- \*\*Started by\*\*: the person\.\n- \*\*Updates\*\*:\n  - \[`status\.md`\]\(\.\.\/\.\.\/\.\.\/map\/#file-status\): Now line\n- \*\*Reads\*\*:/);
  assert.match(text, /- \*\*Leads to\*\*:\n  - `tldr`: to sum up/);
  assert.doesNotMatch(text, /\*\*Calls\*\*/);
  assert.doesNotMatch(text, /\*\*Creates\*\*/);
  assert.match(usesSection("tldr", MAP, "plugins/skills/tldr/", "it"), /Non crea, non aggiorna e non legge nessun file\./);
});

test("refuses a link to a heading that is not there, in the same README or in another", () =>
  withRepo({ "skills/pause/references/init.md": "# init\n", "skills/done/README.md": README.replace("#usage", "#use"), "skills/pause/README.md": README.replace("README.md#installation", "README.md#install") }, (root) => {
    const [plugin] = catalog(root, PLUGINS);
    const context = { root, pages: new Map([["skills/README.md", "plugins/skills/"]]), dates: () => ({}) };
    assert.throws(() => skillPage(plugin, plugin.skills[0], context), /skills\/done\/README\.md: link to #use, a heading the page does not have/);
    assert.throws(() => skillPage(plugin, plugin.skills[1], context), /skills\/pause\/README\.md: link to skills\/README\.md#install, a heading/);
  }));
