// The sequences of skills the home shows, read from the repository's own files: the "Workflows" section of README.md and the
// "Included components" table of each plugin README, or their Italian translations while these are fresh. The home keeps no
// list of its own: a workflow or a skill added there appears here, and a link to no known skill fails the build.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { translationStatus } from "../../scripts/i18n.mjs";
import { installSections, scanFences, WORKFLOW_SECTIONS } from "../../scripts/prepare.mjs";
import { BASE, catalog, pluginSlug, skillSlug } from "./catalog.mjs";

const LINK = /\[`?([^\]`]+)`?\]\(([^)\s]+)\)/g;
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Inline Markdown as HTML: links to skills, code, bold. The repository's texts write apostrophes straight; the page curls them. */
export function inline(markdown, hrefOf) {
  return markdown
    .split(/(\[`?[^\]`]+`?\]\([^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*)/)
    .map((part) => {
      const link = part.match(/^\[(`?)([^\]`]+)`?\]\(([^)\s]+)\)$/);
      if (link) return `<a href="${hrefOf(link[3])}">${link[1] ? `<code translate="no">${escape(link[2])}</code>` : escape(link[2])}</a>`;
      if (/^`/.test(part)) return `<code translate="no">${escape(part.slice(1, -1))}</code>`;
      if (/^\*\*/.test(part)) return `<b>${escape(part.slice(2, -2))}</b>`;
      return escape(part).replace(/(\p{L})'(?=\p{L})/gu, "$1’");
    })
    .join("");
}

const capital = (text) => text.replace(/^\p{Ll}/u, (letter) => letter.toUpperCase());

/**
 * The workflows of a "## Workflows" section: `{ title, steps: [{ skills: [{ name, href }], html }] }`. A step is named after the
 * skill it opens with, or after every skill it links when it opens with words.
 */
export function sequences(markdown, hrefOf) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const kinds = scanFences(lines);
  const found = [];
  lines.forEach((line, i) => {
    if (kinds[i].kind !== "text") return;
    const title = line.match(/^### (.+)$/);
    if (title) found.push({ title: title[1].trim(), steps: [] });
    const step = line.match(/^\d+\. (.+)$/);
    if (!step || found.length === 0) return;
    const opening = step[1].match(/^\[`?([^\]`]+)`?\]\(([^)\s]+)\)(?:: | )(.+)$/);
    const linked = [...step[1].matchAll(LINK)].map((m) => ({ name: m[1], href: hrefOf(m[2]) }));
    found.at(-1).steps.push(
      opening
        ? { skills: [{ name: opening[1], href: hrefOf(opening[2]) }], html: capital(inline(opening[3], hrefOf)) }
        : // The names above are the links: here they are plain words.
          { skills: linked, html: inline(step[1].replace(LINK, "`$1`"), hrefOf) },
    );
  });
  const empty = found.find(({ steps }) => steps.length === 0);
  if (found.length === 0 || empty) throw new Error(`workflows: ${empty ? `"${empty.title}" has no steps` : "none found"}`);
  return found;
}

/** What a plugin README's table says of each skill, by name. */
export function described(readme) {
  const rows = readme.matchAll(/^\|\s*\[`?([^\]`]+)`?\]\([^)\s]+\/README\.md\)\s*\|\s*(.+?)\s*\|\s*$/gm);
  return new Map([...rows].map((m) => [m[1], m[2]]));
}

/** What the home shows of the repository, in a language: the sequences, the skills in none of them, and each plugin's version. */
export function readRepository(root, lang) {
  const plugins = catalog(root);
  const base = `${BASE}${lang === "it" ? "it/" : ""}`;
  const pages = new Map(plugins.flatMap((plugin) => plugin.skills.map((skill) => [skill.readme, `${base}${skillSlug(plugin, skill)}/`])));
  const hrefOf = (path) => {
    const href = /^https?:/.test(path) ? path : pages.get(path);
    if (!href) throw new Error(`README.md: a workflow links ${path}, which is the README of no skill`);
    return href;
  };
  const translated = lang === "it" ? new Map(translationStatus(root, join(root, "site/i18n/it")).filter(({ state }) => state === "fresh").map((s) => [s.slug, s.translation.body])) : new Map();
  const read = (path) => readFileSync(join(root, path), "utf8");
  const found = sequences(translated.get("workflows") ?? installSections(read("README.md"), "README.md", WORKFLOW_SECTIONS), hrefOf);

  const placed = new Set(found.flatMap(({ steps }) => steps.flatMap(({ skills, html }) => [...skills.map(({ href }) => href), ...[...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1])])));
  const alone = plugins.flatMap((plugin) => {
    const says = described(translated.get(`${pluginSlug(plugin)}/index`) ?? read(plugin.readme));
    return plugin.skills
      .map(({ name, readme }) => ({ name, href: pages.get(readme), html: inline(says.get(name) ?? "", hrefOf) }))
      .filter(({ href }) => !placed.has(href));
  });
  return { sequences: found, alone, versions: Object.fromEntries(plugins.map(({ id, version }) => [id, version])), count: pages.size };
}
