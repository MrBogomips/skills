#!/usr/bin/env node
// Writes the site pages that come from the repository's own files, before every build, so the site
// keeps no second copy of them (all are ignored by git):
// - src/content/docs/plugins/<plugin>/index.md, one overview page per plugin, from its README;
// - src/content/docs/plugins/<plugin>/<skill>.md, one page per skill, from its README;
// - src/content/docs/install.md, from the "Skills and plugins", "Install" and "Plugins" sections of
//   the repository README;
// - src/content/docs/workflows.md, from its "Workflows" section, when it has one. A README's link to
//   a workflow of the repository README (README.md#<workflow>) becomes a link to that page.
// Each page is also written in Italian, under it/, from its translation in site/i18n/it/ while that
// translation is fresh (see scripts/i18n.mjs); otherwise the Italian site shows the English page as an
// untranslated page and the build warns. Links between READMEs become relative links between the
// pages, so they stay in the reader's language; other relative links point to the file on GitHub,
// and a link to a missing file fails the build and names it.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { slug as headingSlug } from "github-slugger";
import { catalog, PLUGINS, pluginSlug, REPO_URL, skillSlug } from "../src/lib/catalog.mjs";
import { anchorHeadings, translationStatus } from "./i18n.mjs";

const SITE_NAME = "skills";
const TITLE_MAX = 60 - ` · ${SITE_NAME}`.length;
const DESCRIPTION = { min: 70, max: 160 };
export const INSTALL_SECTIONS = ["Skills and plugins", "Install", "Plugins"];
export const WORKFLOW_SECTIONS = ["Workflows"];

/** The `summary:`, the H1 and the body of a README (front matter and H1 removed). */
export function parseReadme(text, path) {
  const src = text.replace(/\r\n/g, "\n");
  const front = src.match(/^---\n([\s\S]*?)\n---\n/);
  const summary = front?.[1].match(/^summary:\s*(.+)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
  if (!summary) throw new Error(`${path}: no "summary:" in the front matter`);
  const rest = front ? src.slice(front[0].length) : src;
  const h1 = rest.match(/^# (.+)$/m);
  if (!h1) throw new Error(`${path}: no "# " title`);
  const body = rest.slice(h1.index + h1[0].length).trim();
  return { summary, name: h1[1].trim().replace(/`/g, ""), body };
}

/** A meta description within the limits: the summary, or the summary cut at a word boundary. */
export function metaDescription(summary) {
  const text = summary.replace(/`/g, "").replace(/\s+/g, " ").trim();
  if (text.length < DESCRIPTION.min) throw new Error(`summary shorter than ${DESCRIPTION.min} characters: ${JSON.stringify(text)}`);
  if (text.length <= DESCRIPTION.max) return text;
  const cut = text.slice(0, DESCRIPTION.max - 1);
  const short = `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.(—-]+$/, "")}…`;
  if (short.length < DESCRIPTION.min) throw new Error(`summary cannot be shortened to ${DESCRIPTION.min} to ${DESCRIPTION.max} characters at a word boundary: ${JSON.stringify(text)}`);
  return short;
}

/** The title of a skill's page: with the site name appended, within the title rule's limits. */
export function skillTitle(skill, plugin, lang = "en") {
  const [full, short] = lang === "it" ? [`skill ${skill} (plugin ${plugin})`, `skill ${skill}`] : [`${skill} skill (${plugin} plugin)`, `${skill} skill`];
  return full.length <= TITLE_MAX ? full : short;
}

/** The words of the generated pages that do not come from a README, in each language. */
const TEXT = {
  en: {
    skillLead: (plugin, link, dir) => `Part of the [\`${plugin.id}\`](${link}) plugin, version ${plugin.version}. Source: [\`${dir}/\`](${REPO_URL}/tree/main/${dir}).`,
    pluginLead: (plugin, dir) => `Version ${plugin.version}. Source: [\`${dir}/\`](${REPO_URL}/tree/main/${dir}).`,
    installTitle: "Install and use the skills",
    installDescription: "Install the skills in any coding agent with the skills CLI, or in Claude Code as plugins from the mrbogomips marketplace.",
    workflowsTitle: "Workflows: skills that work in sequence",
    workflowsDescription: "Sequences of skills that work well together across plugins: writing an article, shaping a design, creating a skill, closing a session.",
  },
  it: {
    skillLead: (plugin, link, dir) => `Fa parte del plugin [\`${plugin.id}\`](${link}), versione ${plugin.version}. Sorgente: [\`${dir}/\`](${REPO_URL}/tree/main/${dir}).`,
    pluginLead: (plugin, dir) => `Versione ${plugin.version}. Sorgente: [\`${dir}/\`](${REPO_URL}/tree/main/${dir}).`,
    installTitle: "Installare e usare le skill",
    installDescription: "Installa le skill in qualsiasi agente di coding con la CLI skills, o in Claude Code come plugin dal marketplace mrbogomips.",
    workflowsTitle: "Workflow: skill da usare in sequenza",
    workflowsDescription: "Sequenze di skill che funzionano bene insieme tra plugin diversi: scrivere un articolo, progettare, creare una skill, chiudere una sessione.",
  },
};

/**
 * What each line of a Markdown text is: "text", or "open", "code" and "close" for a fenced code
 * block. A fence closes only on the same character, at least as long as the opener, with nothing
 * after it, as CommonMark says; a backtick opener cannot carry a backtick in its info string.
 */
export function scanFences(lines) {
  let fence = null;
  return lines.map((line) => {
    const m = line.match(/^(\s*)(`{3,}|~{3,})(.*)$/);
    if (!fence) {
      if (!m || (m[2][0] === "`" && m[3].includes("`"))) return { kind: "text" };
      fence = { char: m[2][0], length: m[2].length };
      return { kind: "open", indent: m[1], marker: m[2], info: m[3] };
    }
    if (m && m[2][0] === fence.char && m[2].length >= fence.length && !m[3].trim()) {
      fence = null;
      return { kind: "close" };
    }
    return { kind: "code" };
  });
}

/** Bare code fences get the language `text`, which the code-language rule wants. */
export function fenceLanguages(markdown) {
  const lines = markdown.split("\n");
  const kinds = scanFences(lines);
  return lines.map((line, i) => (kinds[i].kind === "open" && !kinds[i].info.trim() ? `${kinds[i].indent}${kinds[i].marker}text` : line)).join("\n");
}

/** The link from the site page at `here` to the site page at `there` (both below the base), relative, so it stays in the reader's language. */
export function relativeLink(here, there) {
  const rel = posix.relative(here.replace(/\/$/, ""), there.replace(/\/$/, ""));
  return rel ? `${rel}/` : "./";
}

/**
 * A relative link of the README at `from` (a repository path), as the site links it: a README that
 * has a page becomes a relative link to that page from `here`, any other file or folder a link to
 * it on GitHub. Absolute links, anchors and other schemes are kept.
 */
function resolveLink(target, from, { root, pages, anchors, here = "" }) {
  if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return target;
  const [beforeHash, anchor] = target.split("#");
  const [path, query] = beforeHash.split("?");
  const repoPath = posix.normalize(posix.join(posix.dirname(from), path));
  const hash = anchor ? `#${anchor}` : "";
  const section = anchors?.get(`${repoPath}#${anchor}`);
  if (section && !query) return `${relativeLink(here, section)}${hash}`;
  if (pages.has(repoPath) && !query) return `${relativeLink(here, pages.get(repoPath))}${hash}`;
  const stat = statSync(join(root, repoPath), { throwIfNoEntry: false });
  if (!stat) throw new Error(`${from}: link to a missing file ${repoPath}`);
  const kind = stat.isDirectory() ? "tree" : "blob";
  const slash = stat.isDirectory() && path.endsWith("/") ? "/" : "";
  return `${REPO_URL}/${kind}/main/${repoPath.replace(/\/$/, "")}${slash}${query ? `?${query}` : ""}${hash}`;
}

/** Rewrites the Markdown links of a README outside code: see `resolveLink`. */
export function rewriteLinks(markdown, from, context) {
  const lines = markdown.split("\n");
  const kinds = scanFences(lines);
  return lines
    .map((line, i) => {
      if (kinds[i].kind !== "text") return line;
      // Inline code is kept as it is: split on backtick spans and rewrite only the text between them.
      return line
        .split(/(`[^`]*`)/)
        .map((part, j) => (j % 2 ? part : part.replace(/\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/g, (_, t, title) => `](${resolveLink(t, from, context)}${title})`)))
        .join("");
    })
    .join("\n");
}

/** The first and the last commit dates of a file, or its modification date when git has none. */
export function gitDates(root, path) {
  const git = (...args) => {
    try {
      return execFileSync("git", ["-C", root, "log", ...args, "--format=%cs", "--", path], { encoding: "utf8" }).trim().split("\n").filter(Boolean);
    } catch {
      return [];
    }
  };
  const all = git("--follow");
  if (all.length) return { published: all[all.length - 1], updated: all[0] };
  const day = statSync(join(root, path)).mtime.toISOString().slice(0, 10);
  return { published: day, updated: day };
}

function frontMatter({ title, description, dates, editPath }) {
  return [
    "---",
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `published: ${dates.published}`,
    `lastUpdated: ${dates.updated}`,
    `editUrl: ${JSON.stringify(`${REPO_URL}/edit/main/${editPath}`)}`,
    "---",
    "",
  ].join("\n");
}

/** The dates of a page: published with its README, updated with the newest of its sources. */
function pageDates(context, readmePath, others = []) {
  const own = context.dates(readmePath);
  const updated = [own.updated, ...others.map((p) => context.dates(p).updated)].filter(Boolean).sort().pop();
  return { published: own.published, updated };
}

/**
 * A page from a README, or from its Italian `translation` (`{ summary, body }`), whose headings take
 * the ids of the English ones. The edit link always opens the English README.
 */
function page(readmePath, title, context, { lead = "", here, sources = [], translation }) {
  const english = parseReadme(readFileSync(join(context.root, readmePath), "utf8"), readmePath);
  const { summary, body } = translation ? { summary: translation.summary, body: anchorHeadings(english.body, translation.body) } : english;
  const text = fenceLanguages(rewriteLinks(body, readmePath, { ...context, here }));
  const dates = translation ? translationDates(context, readmePath, translation.file, sources) : pageDates(context, readmePath, sources);
  const head = frontMatter({ title, description: metaDescription(summary), dates, editPath: readmePath });
  return `${head}\n${lead ? `${lead}\n\n` : ""}${text}\n`;
}

/** The dates of a translated page: published with its translation, updated with the newest of it and its sources. */
function translationDates(context, readmePath, file, sources) {
  const own = context.dates(file);
  const updated = [own.updated, pageDates(context, readmePath, sources).updated].filter(Boolean).sort().pop();
  return { published: own.published, updated };
}

/** A skill's page, from its README or its translation, after a line naming its plugin and its source. */
export function skillPage(plugin, skill, context, { lang = "en", translation } = {}) {
  const here = `${skillSlug(plugin, skill)}/`;
  const lead = TEXT[lang].skillLead(plugin, relativeLink(here, `${pluginSlug(plugin)}/`), skill.dir);
  return page(skill.readme, skillTitle(skill.name, plugin.id, lang), context, { lead, here, sources: [plugin.manifest], translation });
}

/** A plugin's overview page, from its README or its translation. */
export function pluginPage(plugin, context, { lang = "en", translation } = {}) {
  const title = plugin.title[lang];
  if (!title || title.length > TITLE_MAX || title.length < 30 - ` · ${SITE_NAME}`.length) {
    throw new Error(`plugin ${plugin.id}: ${lang} title ${JSON.stringify(title)} breaks the 30 to 60 characters of the title rule`);
  }
  const dir = posix.dirname(plugin.readme);
  return page(plugin.readme, title, context, { lead: TEXT[lang].pluginLead(plugin, dir), here: `${pluginSlug(plugin)}/`, sources: [plugin.manifest], translation });
}

/** The named H2 sections of a README, in their order there, joined. */
export function installSections(text, path, sections = INSTALL_SECTIONS) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const kinds = scanFences(lines);
  const heading = (i) => kinds[i].kind === "text" && /^## /.test(lines[i]);
  return sections
    .map((name) => {
      const at = lines.findIndex((l, i) => heading(i) && l.trim() === `## ${name}`);
      if (at < 0) throw new Error(`${path}: no "## ${name}" section`);
      let end = at + 1;
      while (end < lines.length && !heading(end)) end++;
      return lines.slice(at, end).join("\n").trim();
    })
    .join("\n\n");
}

/** Whether the repository README has a `## <name>` section outside code. */
export function hasSection(text, name) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const kinds = scanFences(lines);
  return lines.some((l, i) => kinds[i].kind === "text" && l.trim() === `## ${name}`);
}

/** The ids of the H3 headings of a README's `## Workflows` section: the anchors other READMEs link to. */
export function workflowAnchors(text) {
  if (!hasSection(text, WORKFLOW_SECTIONS[0])) return [];
  const body = installSections(text, "README.md", WORKFLOW_SECTIONS).split("\n");
  const kinds = scanFences(body);
  return body.filter((l, i) => kinds[i].kind === "text" && /^### /.test(l)).map((l) => headingSlug(l.slice(4).replace(/`/g, "").trim()));
}

/** A page made of named H2 sections of the repository README, or of their translation. */
function sectionsPage(context, sections, slug, { lang = "en", translation } = {}) {
  const path = "README.md";
  const english = installSections(readFileSync(join(context.root, path), "utf8"), path, sections);
  const body = translation ? anchorHeadings(english, translation.body) : english;
  const text = fenceLanguages(rewriteLinks(body, path, { ...context, here: `${slug}/` }));
  const dates = translation ? translationDates(context, path, translation.file, []) : context.dates(path);
  const head = frontMatter({ title: TEXT[lang][`${slug}Title`], description: TEXT[lang][`${slug}Description`], dates, editPath: path });
  return `${head}\n${text}\n`;
}

/** The install page: the named H2 sections of the repository README, or their translation. */
export function installPage(context, sections = INSTALL_SECTIONS, options = {}) {
  return sectionsPage(context, sections, "install", options);
}

/** The workflows page: the `## Workflows` section of the repository README, or its translation. */
export function workflowsPage(context, options = {}) {
  return sectionsPage(context, WORKFLOW_SECTIONS, "workflows", options);
}

/**
 * Writes every generated page under `docs` from the repository at `root`: in English, and in Italian
 * under `it/` for each fresh translation in `i18n`. A missing or stale translation, or one that no
 * longer fits its source, is reported through `warn` and leaves the page to Starlight's fallback.
 * Returns the files written and the slugs of the Italian pages.
 */
export function writePages(root, docs, { plugins: list = PLUGINS, i18n, dates = (path) => gitDates(root, path), warn = console.warn } = {}) {
  const plugins = catalog(root, list);
  const pages = new Map();
  for (const plugin of plugins) {
    pages.set(plugin.readme, `${pluginSlug(plugin)}/`);
    for (const skill of plugin.skills) pages.set(skill.readme, `${skillSlug(plugin, skill)}/`);
  }
  const readme = readFileSync(join(root, "README.md"), "utf8");
  const workflows = hasSection(readme, WORKFLOW_SECTIONS[0]);
  const anchors = new Map(workflowAnchors(readme).map((id) => [`README.md#${id}`, "workflows/"]));
  const context = { root, pages, anchors, dates };
  const generated = ["plugins", "it/plugins", "install.md", "it/install.md", "workflows.md", "it/workflows.md"];
  for (const dir of generated.map((p) => join(docs, p))) rmSync(dir, { recursive: true, force: true });
  const written = [];
  const write = (file, text) => {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
    written.push(file);
  };

  const status = new Map(i18n ? translationStatus(root, i18n, list).map((s) => [s.slug, s]) : []);
  const italian = [];
  const translated = (slug, render) => {
    const s = status.get(slug);
    if (!i18n) return;
    if (!s || s.state === "missing") return warn(`prepare: it/${slug.replace(/\/index$/, "")}: no translation of ${s?.source ?? "its source"}; the Italian site shows the English page`);
    if (s.state !== "fresh") return warn(`prepare: it/${slug.replace(/\/index$/, "")}: stale translation of ${s.source} (the source changed); the Italian site shows the English page`);
    try {
      const text = render({ ...s.translation, file: relative(root, join(i18n, `${slug}.md`)) });
      write(join(docs, "it", `${slug}.md`), text);
      italian.push(slug);
    } catch (err) {
      warn(`prepare: it/${slug.replace(/\/index$/, "")}: ${err.message}; the Italian site shows the English page`);
    }
  };

  for (const plugin of plugins) {
    const overview = `${pluginSlug(plugin)}/index`;
    write(join(docs, `${overview}.md`), pluginPage(plugin, context));
    translated(overview, (translation) => pluginPage(plugin, context, { lang: "it", translation }));
    for (const skill of plugin.skills) {
      const slug = skillSlug(plugin, skill);
      write(join(docs, `${slug}.md`), skillPage(plugin, skill, context));
      translated(slug, (translation) => skillPage(plugin, skill, context, { lang: "it", translation }));
    }
  }
  write(join(docs, "install.md"), installPage(context));
  translated("install", (translation) => installPage(context, INSTALL_SECTIONS, { lang: "it", translation }));
  if (workflows) {
    write(join(docs, "workflows.md"), workflowsPage(context));
    translated("workflows", (translation) => workflowsPage(context, { lang: "it", translation }));
  }
  for (const s of status.values()) if (s.state === "orphan") warn(`prepare: ${relative(root, join(i18n, `${s.slug}.md`))}: a translation of no page; remove it`);
  return { written, italian };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
    const docs = join(site, "src/content/docs");
    if (!existsSync(docs)) throw new Error(`${docs}: missing`);
    const { written, italian } = writePages(resolve(site, ".."), docs, { i18n: join(site, "i18n/it") });
    console.log(`prepare: ${written.length} pages written from the repository's READMEs, ${italian.length} of them in Italian`);
  } catch (err) {
    console.error(`prepare: ${err.message}`);
    process.exit(1);
  }
}
