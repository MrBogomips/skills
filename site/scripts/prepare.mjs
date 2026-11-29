#!/usr/bin/env node
// Writes the site pages that come from the repository's own files, before every build, so the site
// keeps no second copy of them (all are ignored by git):
// - src/content/docs/plugins/<plugin>/index.md, one overview page per plugin, from its README;
// - src/content/docs/plugins/<plugin>/<skill>.md, one page per skill, from its README;
// - src/content/docs/install.md, from the "Skills and plugins", "Install" and "Plugins" sections of
//   the repository README.
// The pages are written in English only; the Italian site shows them as untranslated pages. Links
// between READMEs become links between the pages, other relative links point to the file on GitHub,
// and a link to a missing file fails the build and names it.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { catalog, pluginSlug, REPO_URL, skillSlug } from "../src/lib/catalog.mjs";

const SITE_NAME = "skills";
const TITLE_MAX = 60 - ` · ${SITE_NAME}`.length;
const DESCRIPTION = { min: 70, max: 160 };
export const INSTALL_SECTIONS = ["Skills and plugins", "Install", "Plugins"];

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
export function skillTitle(skill, plugin) {
  const title = `${skill} skill (${plugin} plugin)`;
  return title.length <= TITLE_MAX ? title : `${skill} skill`;
}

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
function resolveLink(target, from, { root, pages, here = "" }) {
  if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return target;
  const [beforeHash, anchor] = target.split("#");
  const [path, query] = beforeHash.split("?");
  const repoPath = posix.normalize(posix.join(posix.dirname(from), path));
  const hash = anchor ? `#${anchor}` : "";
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

function page(readmePath, title, context, { lead = "", here, sources = [] }) {
  const { summary, body } = parseReadme(readFileSync(join(context.root, readmePath), "utf8"), readmePath);
  const text = fenceLanguages(rewriteLinks(body, readmePath, { ...context, here }));
  const head = frontMatter({ title, description: metaDescription(summary), dates: pageDates(context, readmePath, sources), editPath: readmePath });
  return `${head}\n${lead ? `${lead}\n\n` : ""}${text}\n`;
}

/** A skill's page, from its README, after a line naming its plugin and its source. */
export function skillPage(plugin, skill, context) {
  const here = `${skillSlug(plugin, skill)}/`;
  const lead =
    `Part of the [\`${plugin.id}\`](${relativeLink(here, `${pluginSlug(plugin)}/`)}) plugin, version ${plugin.version}. ` +
    `Source: [\`${skill.dir}/\`](${REPO_URL}/tree/main/${skill.dir}).`;
  return page(skill.readme, skillTitle(skill.name, plugin.id), context, { lead, here, sources: [plugin.manifest] });
}

/** A plugin's overview page, from its README. */
export function pluginPage(plugin, context) {
  if (plugin.title.length > TITLE_MAX || plugin.title.length < 30 - ` · ${SITE_NAME}`.length) {
    throw new Error(`plugin ${plugin.id}: title ${JSON.stringify(plugin.title)} breaks the 30 to 60 characters of the title rule`);
  }
  const dir = posix.dirname(plugin.readme);
  const lead = `Version ${plugin.version}. Source: [\`${dir}/\`](${REPO_URL}/tree/main/${dir}).`;
  return page(plugin.readme, plugin.title, context, { lead, here: `${pluginSlug(plugin)}/`, sources: [plugin.manifest] });
}

/** The install page: the named H2 sections of the repository README, in their order there. */
export function installPage(context, sections = INSTALL_SECTIONS) {
  const path = "README.md";
  const lines = readFileSync(join(context.root, path), "utf8").replace(/\r\n/g, "\n").split("\n");
  const kinds = scanFences(lines);
  const heading = (i) => kinds[i].kind === "text" && /^## /.test(lines[i]);
  const blocks = sections.map((name) => {
    const at = lines.findIndex((l, i) => heading(i) && l.trim() === `## ${name}`);
    if (at < 0) throw new Error(`${path}: no "## ${name}" section`);
    let end = at + 1;
    while (end < lines.length && !heading(end)) end++;
    return lines.slice(at, end).join("\n").trim();
  });
  const text = fenceLanguages(rewriteLinks(blocks.join("\n\n"), path, { ...context, here: "install/" }));
  const head = frontMatter({
    title: "Install and use the skills",
    description: "Install the skills in any coding agent with the skills CLI, or in Claude Code as plugins from the mrbogomips marketplace.",
    dates: context.dates(path),
    editPath: path,
  });
  return `${head}\n${text}\n`;
}

/** Writes every generated page under `docs` from the repository at `root`. */
export function writePages(root, docs) {
  const plugins = catalog(root);
  const pages = new Map();
  for (const plugin of plugins) {
    pages.set(plugin.readme, `${pluginSlug(plugin)}/`);
    for (const skill of plugin.skills) pages.set(skill.readme, `${skillSlug(plugin, skill)}/`);
  }
  const context = { root, pages, dates: (path) => gitDates(root, path) };
  const out = join(docs, "plugins");
  rmSync(out, { recursive: true, force: true });
  const written = [];
  const write = (file, text) => {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
    written.push(file);
  };
  for (const plugin of plugins) {
    write(join(out, plugin.id, "index.md"), pluginPage(plugin, context));
    for (const skill of plugin.skills) write(join(out, plugin.id, `${skill.name}.md`), skillPage(plugin, skill, context));
  }
  write(join(docs, "install.md"), installPage(context));
  return written;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
    const docs = join(site, "src/content/docs");
    if (!existsSync(docs)) throw new Error(`${docs}: missing`);
    const written = writePages(resolve(site, ".."), docs);
    console.log(`prepare: ${written.length} pages written from the repository's READMEs`);
  } catch (err) {
    console.error(`prepare: ${err.message}`);
    process.exit(1);
  }
}
