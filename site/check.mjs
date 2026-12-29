#!/usr/bin/env node
// Checks the site's hand-written sources with Node alone, before the site is installed: the harness
// gates (build, browser, previews) run in the Pages workflow. Fails (exit 1) on: AI attribution or
// AI-service links in a source; a hand-written page that exists in one language only; a link between
// pages that leaves the page's language; a link to an anchor the target page does not declare; an old
// address in redirects.json that leads to no page, changes language or misses its Italian twin.
// The pages written from the READMEs and their translations (install, plugins/**, in both languages)
// may be missing when this runs: links to them are checked by the build. Prints one line per problem.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { catalog, pluginSlug, skillSlug } from "./src/lib/catalog.mjs";

/** AI attribution and AI-service links: never in the site, the commits or the pull request. */
export const FORBIDDEN = [
  /claude\.ai\/(code|chat|artifact)/i,
  /anthropic\.com/i,
  /co-authored-by/i,
  /generated (with|by) (claude|ai|chatgpt|codex|gemini)/i,
  /claude-session/i,
  /🤖/u,
];

const BASE = "/skills/";

/**
 * Pages that need no hand-written twin: the 404, which is English only (GitHub Pages serves only the
 * root 404.html), and the pages scripts/prepare.mjs writes from the READMEs and their translations.
 */
export const untwinned = (page) => page === "404" || page === "install" || page === "workflows" || page === "plugins" || page.startsWith("plugins/");

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** The hand-written pages of one language: page id → source text. */
function pagesOf(docs, lang) {
  const dir = lang === "en" ? docs : join(docs, lang);
  const pages = new Map();
  for (const file of walk(dir)) {
    const id = relative(dir, file).replace(/\\/g, "/").replace(/\.mdx?$/, "").replace(/(^|\/)index$/, "") || "index";
    if (!/\.mdx?$/.test(file) || (lang === "en" && id.startsWith("it/")) || id === "it") continue;
    if (!untwinned(id) || id === "404") pages.set(id, readFileSync(file, "utf8"));
  }
  return pages;
}

const anchorsOf = (text) => new Set([...text.matchAll(/<a id="([^"]+)"\s*\/?>/g)].map((m) => m[1]));

/** Links to the site's own pages in a page's text: { lang, page, anchor }. */
export function siteLinks(text) {
  const links = [];
  // Only links that start with the base: "/skills/" inside an external URL (github.com/MrBogomips/skills/...) is not one.
  const re = /(?<=[("'\s=])\/skills\/(it\/)?((?:[a-z0-9-]+\/)*)(#[a-z0-9-]+)?(?=[)"'\s])/g;
  for (const m of text.matchAll(re)) {
    links.push({ lang: m[1] ? "it" : "en", page: m[2].replace(/\/$/, "") || "index", anchor: m[3]?.slice(1) });
  }
  return links;
}

export function checkSources(siteDir) {
  const problems = [];
  const sources = ["src", "i18n", "astro.config.mjs", "README.md", "scripts"]
    .flatMap((p) => (statSync(join(siteDir, p), { throwIfNoEntry: false })?.isDirectory() ? walk(join(siteDir, p)) : [join(siteDir, p)]))
    .filter((f) => existsSync(f) && /\.(mdx?|astro|mjs|ts|css|json|svg)$/.test(f));
  for (const file of sources) {
    const text = readFileSync(file, "utf8");
    for (const re of FORBIDDEN) if (re.test(text)) problems.push(`${relative(siteDir, file)}: forbidden text ${re}`);
  }

  const docs = join(siteDir, "src/content/docs");
  const pages = { en: pagesOf(docs, "en"), it: pagesOf(docs, "it") };
  for (const [lang, other] of [["en", "it"], ["it", "en"]]) {
    for (const id of pages[lang].keys()) {
      if (!untwinned(id) && !pages[other].has(id)) problems.push(`${lang}/${id}: no ${other === "it" ? "Italian" : "English"} page`);
    }
  }
  for (const lang of ["en", "it"]) {
    for (const [id, text] of pages[lang]) {
      for (const link of siteLinks(text)) {
        const where = `${lang}/${id}`;
        if (link.lang !== lang) problems.push(`${where}: links to the ${link.lang} page ${link.page}`);
        if (untwinned(link.page)) continue;
        const target = pages[link.lang].get(link.page);
        if (!target) {
          problems.push(`${where}: links to a missing page ${link.lang}/${link.page}`);
          continue;
        }
        if (link.anchor && !anchorsOf(target).has(link.anchor)) problems.push(`${where}: links to #${link.anchor}, which ${link.lang}/${link.page} does not declare`);
      }
      for (const m of text.matchAll(/(?<=[("'])#([a-z0-9-]+)(?=[)"'])/g)) {
        if (!anchorsOf(text).has(m[1])) problems.push(`${lang}/${id}: links to #${m[1]}, which the page does not declare`);
      }
    }
  }
  return problems;
}

/** The addresses of the plugin and skill pages, in both languages, each with its trailing slash. */
export function catalogAddresses(plugins) {
  const english = plugins.flatMap((plugin) => [pluginSlug(plugin), ...plugin.skills.map((skill) => skillSlug(plugin, skill))]);
  return new Set(english.flatMap((slug) => [`${slug}/`, `it/${slug}/`]));
}

/**
 * The problems of the redirect map ({ old address: new address }, both below the base): other sites link the
 * old addresses, so each must lead to an existing page in its own language, and exist in both languages.
 */
export function checkRedirects(map, addresses) {
  const problems = [];
  for (const [from, to] of Object.entries(map)) {
    if (!addresses.has(to)) problems.push(`redirects.json: ${from} leads to ${to}, which is no plugin or skill page`);
    if (addresses.has(from)) problems.push(`redirects.json: ${from} is a page of the site`);
    if (from.startsWith("it/") !== to.startsWith("it/")) problems.push(`redirects.json: ${from} leads to the other language`);
    const twin = from.startsWith("it/") ? from.slice(3) : `it/${from}`;
    if (!(twin in map)) problems.push(`redirects.json: ${from} has no twin ${twin}`);
  }
  return problems;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = dirname(fileURLToPath(import.meta.url));
  const redirects = JSON.parse(readFileSync(join(site, "redirects.json"), "utf8"));
  const problems = [...checkSources(site), ...checkRedirects(redirects, catalogAddresses(catalog(resolve(site, ".."))))];
  for (const p of problems) console.error(p);
  if (problems.length) process.exit(1);
  console.log("site: sources checked");
}
