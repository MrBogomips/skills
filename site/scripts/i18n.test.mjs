// Unit tests of the Italian translations of the generated pages: their format, their freshness
// against the English sources, the Italian pages written from them and the export and import of
// translation units. On small repositories written to a temporary folder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import {
  anchorHeadings,
  exportUnits,
  formatTranslation,
  importUnits,
  parseTranslation,
  sourceHash,
  translationStatus,
  units,
} from "./i18n.mjs";
import { writePages } from "./prepare.mjs";

const README = `---
summary: Checks on evidence whether a session meets its Definition of Done, then tidies up.
---

# done

\`done\` checks whether a session is finished. See [Usage](#usage) and the [plugin](../README.md#installation).

## Usage

\`\`\`
/skills:done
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

## Installation

Install it.
`;

const ROOT_README = "# skills\n\n## Skills and plugins\n\nThe list.\n\n## Install\n\nRun it.\n\n## Plugins\n\nThat.\n\n## License\n\nMIT.\n";

const PLUGINS = [
  {
    id: "skills",
    readme: "skills/README.md",
    manifest: ".claude-plugin/plugin.json",
    skillsDir: "skills",
    title: { en: "skills plugin: standalone agent skills", it: "plugin skills: skill autonome per agenti" },
    label: { en: "skills", it: "skills" },
  },
];

/** The Italian translation of the done README, as the import writes it. */
const doneItalian = (hash) => `---
source: "skills/done/README.md"
sourceHash: "${hash}"
summary: "Verifica con prove se una sessione rispetta la sua Definition of Done, poi fa ordine."
---

# done

\`done\` verifica se una sessione è finita. Vedi [Uso](#usage) e il [plugin](../README.md#installation).

## Uso

\`\`\`
/skills:done
\`\`\`
`;

function repo(files = {}) {
  const root = mkdtempSync(join(tmpdir(), "site-i18n-"));
  const all = {
    LICENSE: "MIT\n",
    "README.md": ROOT_README,
    ".claude-plugin/plugin.json": JSON.stringify({ name: "skills", version: "3.1.0" }),
    "skills/README.md": PLUGIN_README,
    "skills/done/SKILL.md": "---\nname: done\n---\n",
    "skills/done/README.md": README,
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

const dates = () => ({ published: "2026-11-01", updated: "2026-11-20" });
const i18nOf = (root) => join(root, "site/i18n/it");
const docsOf = (root) => join(root, "site/src/content/docs");

function translate(root, slug, text) {
  const file = join(i18nOf(root), `${slug}.md`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

const write = (root) => writePages(root, docsOf(root), { plugins: PLUGINS, i18n: i18nOf(root), dates, warn: () => {} });

test("hashes the source text, line endings aside", () => {
  assert.equal(sourceHash("a\r\nb\n"), sourceHash("a\nb\n"));
  assert.notEqual(sourceHash("a\n"), sourceHash("b\n"));
  assert.match(sourceHash("a"), /^[0-9a-f]{16}$/);
});

test("lists one unit per generated page, with the source each is translated from", () =>
  withRepo({}, (root) => {
    const list = units(root, PLUGINS);
    assert.deepEqual(list.map((u) => [u.slug, u.source]), [
      ["plugins/skills/index", "skills/README.md"],
      ["plugins/skills/done", "skills/done/README.md"],
      ["install", "README.md"],
    ]);
    const install = list.find((u) => u.slug === "install");
    assert.match(install.text, /^## Skills and plugins\n\nThe list\.\n\n## Install\n\nRun it\.\n\n## Plugins\n\nThat\.$/);
    assert.doesNotMatch(install.text, /License/, "the install page's hash ignores the rest of the README");
  }));

test("reads a translation's source, hash, summary, title and body", () => {
  const t = parseTranslation(doneItalian("0123456789abcdef"), "x.md");
  assert.equal(t.source, "skills/done/README.md");
  assert.equal(t.sourceHash, "0123456789abcdef");
  assert.equal(t.summary, "Verifica con prove se una sessione rispetta la sua Definition of Done, poi fa ordine.");
  assert.match(t.body, /^`done` verifica/);
  assert.throws(() => parseTranslation("---\nsummary: x\n---\n\n# a\n", "x.md"), /x\.md: no "source:"/);
});

test("states each translation: fresh, stale when the source changed, missing, and orphan", () =>
  withRepo({}, (root) => {
    const hash = sourceHash(README);
    translate(root, "plugins/skills/done", doneItalian(hash));
    translate(root, "plugins/skills/gone", doneItalian(hash).replace("skills/done/README.md", "skills/gone/README.md"));
    const states = Object.fromEntries(translationStatus(root, i18nOf(root), PLUGINS).map((s) => [s.slug, s.state]));
    assert.deepEqual(states, { "plugins/skills/index": "missing", "plugins/skills/done": "fresh", install: "missing", "plugins/skills/gone": "orphan" });
    writeFileSync(join(root, "skills/done/README.md"), README.replace("is finished", "is really finished"));
    const done = translationStatus(root, i18nOf(root), PLUGINS).find((s) => s.slug === "plugins/skills/done");
    assert.equal(done.state, "stale");
  }));

test("a translation of another source is stale, not fresh", () =>
  withRepo({}, (root) => {
    translate(root, "plugins/skills/done", doneItalian(sourceHash(README)).replace("skills/done/README.md", "skills/README.md"));
    assert.equal(translationStatus(root, i18nOf(root), PLUGINS).find((s) => s.slug === "plugins/skills/done").state, "stale");
  }));

test("anchors translated headings with the English ids, so the English links still land", () => {
  const out = anchorHeadings("## Usage\n\n```\n## not a heading\n```\n\n### Why it exists\n", "## Uso\n\n```\n## not a heading\n```\n\n### Perché esiste\n");
  assert.equal(out, '## <a id="usage"></a>Uso\n\n```\n## not a heading\n```\n\n### <a id="why-it-exists"></a>Perché esiste\n');
  assert.equal(anchorHeadings("## Plugins\n", "## Plugins\n"), "## Plugins\n", "no anchor when the id does not change");
  assert.throws(() => anchorHeadings("## A\n## B\n", "## A\n"), /headings differ/);
  assert.throws(() => anchorHeadings("## A\n", "### A\n"), /headings differ/);
});

test("writes the Italian page of a fresh translation, with Italian title, lead and links", () =>
  withRepo({}, (root) => {
    translate(root, "plugins/skills/done", doneItalian(sourceHash(README)));
    const report = write(root);
    const page = readFileSync(join(docsOf(root), "it/plugins/skills/done.md"), "utf8");
    assert.match(page, /^---\ntitle: "skill done \(plugin skills\)"\ndescription: "Verifica con prove se una sessione/);
    assert.match(page, /editUrl: "https:\/\/github\.com\/MrBogomips\/skills\/edit\/main\/skills\/done\/README\.md"/, "edit the English source");
    assert.match(page, /Fa parte del plugin \[`skills`\]\(\.\.\/\), versione 3\.1\.0\. Sorgente: \[`skills\/done\/`\]/);
    assert.match(page, /\[plugin\]\(\.\.\/#installation\)/, "relative, so it stays in Italian");
    assert.match(page, /## <a id="usage"><\/a>Uso/);
    assert.match(page, /```text\n\/skills:done/);
    assert.deepEqual(report.italian, ["plugins/skills/done"]);
  }));

test("leaves a stale or missing translation to the English fallback and warns, without failing", () =>
  withRepo({}, (root) => {
    translate(root, "plugins/skills/done", doneItalian("0000000000000000"));
    const warnings = [];
    const report = writePages(root, docsOf(root), { plugins: PLUGINS, i18n: i18nOf(root), dates, warn: (w) => warnings.push(w) });
    assert.equal(existsSync(join(docsOf(root), "it/plugins/skills/done.md")), false);
    assert.equal(existsSync(join(docsOf(root), "plugins/skills/done.md")), true, "the English page is still written");
    assert.deepEqual(report.italian, []);
    assert.ok(warnings.some((w) => /it\/plugins\/skills\/done: stale translation of skills\/done\/README\.md/.test(w)), warnings.join("\n"));
    assert.ok(warnings.some((w) => /it\/install: no translation of README\.md/.test(w)), warnings.join("\n"));
  }));

test("falls back, with a warning, when a fresh translation's headings no longer match", () =>
  withRepo({}, (root) => {
    translate(root, "plugins/skills/done", doneItalian(sourceHash(README)).replace("## Uso", "Uso"));
    const warnings = [];
    writePages(root, docsOf(root), { plugins: PLUGINS, i18n: i18nOf(root), dates, warn: (w) => warnings.push(w) });
    assert.equal(existsSync(join(docsOf(root), "it/plugins/skills/done.md")), false);
    assert.ok(warnings.some((w) => /headings differ/.test(w)), warnings.join("\n"));
  }));

test("removes Italian pages of an earlier build that are no longer fresh", () =>
  withRepo({}, (root) => {
    translate(root, "plugins/skills/done", doneItalian(sourceHash(README)));
    write(root);
    writeFileSync(join(root, "skills/done/README.md"), README.replace("is finished", "is done"));
    write(root);
    assert.equal(existsSync(join(docsOf(root), "it/plugins/skills/done.md")), false);
  }));

test("writes the Italian install page and plugin overview with their own titles", () =>
  withRepo({}, (root) => {
    const [install, overview] = ["install", "plugins/skills/index"].map((slug) => units(root, PLUGINS).find((u) => u.slug === slug));
    translate(root, "install", formatTranslation(install, "## Skill e plugin\n\nL'elenco.\n\n## Installazione\n\nEseguilo.\n\n## Plugin\n\nQuello.\n"));
    translate(root, "plugins/skills/index", formatTranslation(overview, "<!-- summary -->\n\nPiccole skill di uso generale per il lavoro quotidiano con gli agenti di coding.\n\n<!-- body -->\n\n# skills\n\nPiccole skill.\n\n## Componenti inclusi\n\n| Skill | Cosa fa |\n|---|---|\n| [`done`](done/README.md) | Verifica. |\n\n## Installazione\n\nInstallalo.\n"));
    write(root);
    const installPage = readFileSync(join(docsOf(root), "it/install.md"), "utf8");
    assert.match(installPage, /^---\ntitle: "Installare e usare le skill"/);
    assert.match(installPage, /## <a id="install"><\/a>Installazione/);
    const plugin = readFileSync(join(docsOf(root), "it/plugins/skills/index.md"), "utf8");
    assert.match(plugin, /title: "plugin skills: skill autonome per agenti"/);
    assert.match(plugin, /^Versione 3\.1\.0\. Sorgente:/m);
    assert.match(plugin, /\[`done`\]\(done\/\)/);
  }));

test("exports the units to translate and imports their translations with the source hash", () =>
  withRepo({}, (root) => {
    const dir = join(root, ".scratch");
    const exported = exportUnits(root, i18nOf(root), dir, { plugins: PLUGINS });
    assert.deepEqual(exported.sort(), ["install", "plugins/skills/done", "plugins/skills/index"]);
    const en = readFileSync(join(dir, "plugins/skills/done.en.md"), "utf8");
    assert.match(en, /^<!-- summary -->\n\nChecks on evidence whether a session meets its Definition of Done, then tidies up\.\n\n<!-- body -->\n\n# done\n/);
    writeFileSync(
      join(dir, "plugins/skills/done.it.md"),
      "<!-- summary -->\n\nVerifica con prove se una sessione rispetta la sua Definition of Done, poi fa ordine.\n\n<!-- body -->\n\n# done\n\nTesto.\n\n## Uso\n\nAltro.\n",
    );
    assert.deepEqual(importUnits(root, i18nOf(root), dir, { plugins: PLUGINS }), ["plugins/skills/done"]);
    const t = parseTranslation(readFileSync(join(i18nOf(root), "plugins/skills/done.md"), "utf8"), "done.md");
    assert.equal(t.sourceHash, sourceHash(README));
    assert.equal(t.summary, "Verifica con prove se una sessione rispetta la sua Definition of Done, poi fa ordine.");
    assert.deepEqual(exportUnits(root, i18nOf(root), join(root, ".scratch2"), { plugins: PLUGINS }).sort(), ["install", "plugins/skills/index"], "a fresh unit is not exported again");
  }));

test("refuses to import a translation whose source changed since the export", () =>
  withRepo({}, (root) => {
    const dir = join(root, ".scratch");
    exportUnits(root, i18nOf(root), dir, { plugins: PLUGINS });
    writeFileSync(join(dir, "plugins/skills/done.it.md"), "<!-- summary -->\n\nRiassunto abbastanza lungo da essere una descrizione valida per la pagina.\n\n<!-- body -->\n\n# done\n");
    writeFileSync(join(root, "skills/done/README.md"), README.replace("is finished", "is done"));
    assert.throws(() => importUnits(root, i18nOf(root), dir, { plugins: PLUGINS }), /plugins\/skills\/done: skills\/done\/README\.md changed since the export/);
  }));

test("adds a unit for the workflows page when the repository README has the section", () =>
  withRepo({}, (root) => {
    const readme = join(root, "README.md");
    writeFileSync(readme, `${readFileSync(readme, "utf8")}\n## Workflows\n\n### Ship\n\n1. Do it.\n`);
    const workflows = units(root, PLUGINS).find((u) => u.slug === "workflows");
    assert.equal(workflows.source, "README.md");
    assert.match(workflows.text, /^## Workflows\n\n### Ship\n\n1\. Do it\.$/);
  }));

