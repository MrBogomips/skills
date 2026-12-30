#!/usr/bin/env node
// The Italian translations of the pages that scripts/prepare.mjs writes from the repository's files.
//
// A translation is a committed file under site/i18n/it/, at the path of its page (install.md,
// plugins/<plugin>/index.md, plugins/<plugin>/<skill>.md). Its front matter names the English
// source and the hash of the text it was translated from; its body is the translated README (H1 and
// body) or, for the install and workflows pages, the translated sections. prepare.mjs writes the Italian page only
// while the hash matches the source: when the README changes, the Italian site falls back to the
// English page (Starlight's notice and noindex) and the build warns, so a README edit never blocks a
// deploy.
//
//   node scripts/i18n.mjs status                 # every page: fresh, stale, missing or orphan
//   node scripts/i18n.mjs status --strict        # ... and exit 1 when one is not fresh
//   node scripts/i18n.mjs export <dir> [--all]   # writes <slug>.en.md for each page to translate
//   node scripts/i18n.mjs import <dir>           # reads each <slug>.it.md into site/i18n/it/
//
// An exported unit carries the README's summary and its text between two comment markers, so a
// translator can work on plain Markdown; the import puts the summary back in the front matter and
// records the hash of the source, refusing a unit whose source changed since the export.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import GithubSlugger from "github-slugger";
import { catalog, PLUGINS, pluginSlug, skillSlug } from "../src/lib/catalog.mjs";
import { hasSection, installSections, parseReadme, scanFences, WORKFLOW_SECTIONS } from "./prepare.mjs";

const SUMMARY_MARK = "<!-- summary -->";
const BODY_MARK = "<!-- body -->";

/** The hash a translation records: the first 16 hex digits of the SHA-256 of the source text. */
export function sourceHash(text) {
  return createHash("sha256").update(text.replace(/\r\n/g, "\n")).digest("hex").slice(0, 16);
}

/**
 * Every generated page as a unit of translation: its slug (the page path below the base, `index`
 * for a plugin's overview), its source file and the English text its hash is taken from.
 */
export function units(root, plugins = PLUGINS) {
  const read = (path) => readFileSync(join(root, path), "utf8").replace(/\r\n/g, "\n");
  const list = [];
  for (const plugin of catalog(root, plugins)) {
    list.push({ slug: `${pluginSlug(plugin)}/index`, source: plugin.readme, kind: "readme", text: read(plugin.readme) });
    for (const skill of plugin.skills) list.push({ slug: skillSlug(plugin, skill), source: skill.readme, kind: "readme", text: read(skill.readme) });
  }
  const readme = read("README.md");
  list.push({ slug: "install", source: "README.md", kind: "sections", text: installSections(readme, "README.md") });
  if (hasSection(readme, WORKFLOW_SECTIONS[0])) {
    list.push({ slug: "workflows", source: "README.md", kind: "sections", text: installSections(readme, "README.md", WORKFLOW_SECTIONS) });
  }
  return list;
}

/** A translation file: `{ source, sourceHash, summary?, name?, body }`. */
export function parseTranslation(text, path) {
  const src = text.replace(/\r\n/g, "\n");
  const front = src.match(/^---\n([\s\S]*?)\n---\n/);
  const field = (name) => front?.[1].match(new RegExp(`^${name}:\\s*(.+)$`, "m"))?.[1].trim().replace(/^"(.*)"$/, "$1");
  const source = field("source");
  if (!source) throw new Error(`${path}: no "source:" in the front matter`);
  const hash = field("sourceHash");
  if (!hash) throw new Error(`${path}: no "sourceHash:" in the front matter`);
  const summary = field("summary") && JSON.parse(`"${field("summary")}"`);
  const rest = front ? src.slice(front[0].length).trim() : src.trim();
  const h1 = rest.match(/^# (.+)$/m);
  if (!h1) return { source, sourceHash: hash, summary, body: rest };
  return { source, sourceHash: hash, summary, name: h1[1].trim(), body: rest.slice(h1.index + h1[0].length).trim() };
}

/** The headings outside code: `{ index, level, text }`. */
function headings(markdown) {
  const lines = markdown.split("\n");
  const kinds = scanFences(lines);
  return lines.flatMap((line, index) => {
    const m = kinds[index].kind === "text" && line.match(/^(#{1,6}) +(.+?)\s*#*\s*$/);
    return m ? [{ index, level: m[1].length, text: m[2] }] : [];
  });
}

/** The id the site gives a heading, as Astro does: the text without Markdown and HTML, slugged. */
const plain = (text) => text.replace(/<[^>]+>/g, "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "");

/** The ids of a Markdown text: those its headings take, and the anchors written in it. */
export function headingIds(markdown) {
  const slugger = new GithubSlugger();
  return new Set([...headings(markdown).map(({ text }) => slugger.slug(plain(text))), ...[...markdown.matchAll(/<a id="([^"]+)"/g)].map((m) => m[1])]);
}

/**
 * The translated Markdown with each heading anchored by the id of its English heading, so the
 * links the READMEs make to `#installation` and the like still land. Fails when the two texts do
 * not have the same headings at the same levels.
 */
export function anchorHeadings(english, italian) {
  const en = headings(english);
  const it = headings(italian);
  if (en.length !== it.length || en.some((h, i) => h.level !== it[i].level)) {
    throw new Error(`headings differ from the source (${en.length} in English, ${it.length} in Italian, or at other levels)`);
  }
  const enSlugger = new GithubSlugger();
  const itSlugger = new GithubSlugger();
  const lines = italian.split("\n");
  it.forEach((h, i) => {
    const id = enSlugger.slug(plain(en[i].text));
    if (itSlugger.slug(plain(h.text)) === id) return;
    lines[h.index] = `${"#".repeat(h.level)} <a id="${id}"></a>${h.text}`;
  });
  return lines.join("\n");
}

/** The file of a page's translation. */
export const translationFile = (i18n, slug) => join(i18n, `${slug}.md`);

/** Every `.md` file below a folder, as slugs. */
function slugsBelow(dir, base = dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return slugsBelow(p, base);
    return f.endsWith(".md") ? [relative(base, p).replace(/\\/g, "/").replace(/\.md$/, "")] : [];
  });
}

/**
 * The state of each page's translation: `fresh` (its hash matches the source), `stale` (the source
 * changed, or it translates another file), `missing`, or `orphan` (a translation with no page).
 */
export function translationStatus(root, i18n, plugins = PLUGINS) {
  const list = units(root, plugins).map((unit) => {
    const file = translationFile(i18n, unit.slug);
    if (!existsSync(file)) return { slug: unit.slug, source: unit.source, state: "missing", unit };
    const translation = parseTranslation(readFileSync(file, "utf8"), relative(root, file));
    const fresh = translation.source === unit.source && translation.sourceHash === sourceHash(unit.text);
    return { slug: unit.slug, source: unit.source, state: fresh ? "fresh" : "stale", unit, translation };
  });
  const known = new Set(list.map((s) => s.slug));
  for (const slug of slugsBelow(i18n)) if (!known.has(slug)) list.push({ slug, source: null, state: "orphan" });
  return list;
}

/** The text of a unit to translate: for a README, its summary and its H1 and body between markers. */
export function exportText(unit) {
  if (unit.kind === "sections") return `${unit.text}\n`;
  const { summary } = parseReadme(unit.text, unit.source);
  const rest = unit.text.replace(/^---\n[\s\S]*?\n---\n/, "").trim();
  return `${SUMMARY_MARK}\n\n${summary}\n\n${BODY_MARK}\n\n${rest}\n`;
}

/** The translation file for `unit` from its translated unit text. */
export function formatTranslation(unit, translated) {
  const text = translated.replace(/\r\n/g, "\n").trim();
  const head = ["---", `source: ${JSON.stringify(unit.source)}`, `sourceHash: ${JSON.stringify(sourceHash(unit.text))}`];
  if (unit.kind === "sections") return `${[...head, "---"].join("\n")}\n\n${text}\n`;
  const at = { summary: text.indexOf(SUMMARY_MARK), body: text.indexOf(BODY_MARK) };
  if (at.summary < 0 || at.body < at.summary) throw new Error(`${unit.slug}: the translation lost the ${SUMMARY_MARK} and ${BODY_MARK} markers`);
  const summary = text.slice(at.summary + SUMMARY_MARK.length, at.body).trim().replace(/\s+/g, " ");
  const body = text.slice(at.body + BODY_MARK.length).trim();
  return `${[...head, `summary: ${JSON.stringify(summary)}`, "---"].join("\n")}\n\n${body}\n`;
}

/** Writes `<dir>/<slug>.en.md` for every page whose translation is not fresh (every page with `all`). */
export function exportUnits(root, i18n, dir, { plugins = PLUGINS, all = false } = {}) {
  const todo = translationStatus(root, i18n, plugins).filter((s) => s.unit && (all || s.state !== "fresh"));
  for (const { unit } of todo) {
    const file = join(dir, `${unit.slug}.en.md`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, exportText(unit));
  }
  return todo.map((s) => s.slug);
}

/** Reads every `<dir>/<slug>.it.md` into the translation of its page; refuses a unit whose source changed. */
export function importUnits(root, i18n, dir, { plugins = PLUGINS } = {}) {
  const imported = [];
  for (const unit of units(root, plugins)) {
    const file = join(dir, `${unit.slug}.it.md`);
    if (!existsSync(file)) continue;
    const exported = join(dir, `${unit.slug}.en.md`);
    if (existsSync(exported) && readFileSync(exported, "utf8") !== exportText(unit)) {
      throw new Error(`${unit.slug}: ${unit.source} changed since the export; export and translate it again`);
    }
    const out = translationFile(i18n, unit.slug);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, formatTranslation(unit, readFileSync(file, "utf8")));
    imported.push(unit.slug);
  }
  return imported;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const root = resolve(site, "..");
  const i18n = join(site, "i18n/it");
  const [command, arg] = process.argv.slice(2);
  const flags = new Set(process.argv.slice(2).filter((a) => a.startsWith("--")));
  try {
    if (command === "status") {
      const list = translationStatus(root, i18n);
      for (const s of list) console.log(`${s.state.padEnd(7)} it/${s.slug}${s.source ? ` (${s.source})` : ""}`);
      const open = list.filter((s) => s.state !== "fresh");
      console.log(`i18n: ${list.length - open.length} of ${list.length} pages translated and fresh`);
      if (flags.has("--strict") && open.length) process.exit(1);
    } else if (command === "export" && arg && !arg.startsWith("--")) {
      const slugs = exportUnits(root, i18n, resolve(arg), { all: flags.has("--all") });
      console.log(`i18n: ${slugs.length} units written to ${arg}`);
    } else if (command === "import" && arg) {
      const slugs = importUnits(root, i18n, resolve(arg));
      console.log(`i18n: ${slugs.length} translations written to ${relative(process.cwd(), i18n) || "."}`);
    } else {
      console.error("usage: i18n.mjs status [--strict] | export <dir> [--all] | import <dir>");
      process.exit(2);
    }
  } catch (err) {
    console.error(`i18n: ${err.message}`);
    process.exit(1);
  }
}
