#!/usr/bin/env node
// Checks the built site, in each language: every page is reached by following the links in the text, from that language's Documentation page,
// and every link to a place in a page of the site finds that place. Prints one line per problem; exit status 1 if there is one.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = "/skills/";
const START = { en: "documentation/", it: "it/documentation/" };
const languageOf = (path) => (path.startsWith("it/") ? "it" : "en");

/** The built pages: path under the base ("" is the home) -> HTML. Redirect stubs and the 404 are not pages. */
export function readPages(dist) {
  const files = readdirSync(dist, { recursive: true }).map((f) => f.replace(/\\/g, "/")).filter((f) => /(^|\/)index\.html$/.test(f));
  return new Map(files.map((f) => [f.replace(/index\.html$/, ""), readFileSync(join(dist, f), "utf8")]).filter(([path, html]) => !path.endsWith("404/") && !/http-equiv="refresh"/i.test(html)));
}

const decode = (text) => text.replace(/&#x3C;|&lt;/g, "<").replace(/&#38;|&amp;/g, "&").replace(/&quot;/g, '"');

/** What the page itself says: the header and the sidebar, which link every page from everywhere, prove nothing. */
const mainOf = (html) => html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? "";

/** The links of a page to pages of the site: { path, anchor }. */
export function linksOf(path, html) {
  const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
  return [...text.matchAll(/<a\s[^>]*?href="([^"]*)"/g)].flatMap(([, href]) => {
    const url = new URL(decode(href), `https://site.example${BASE}${path}`);
    if (url.host !== "site.example" || !url.pathname.startsWith(BASE)) return [];
    return [{ path: url.pathname.slice(BASE.length).replace(/index\.html$/, ""), anchor: decodeURIComponent(url.hash.slice(1)) }];
  });
}

export function problems(pages) {
  const ids = new Map([...pages].map(([path, html]) => [path, new Set([...html.matchAll(/\sid="([^"]*)"/g)].map(([, id]) => decode(id)))]));
  const links = new Map([...pages].map(([path, html]) => [path, linksOf(path, html)]));
  const ways = new Map([...pages].map(([path, html]) => [path, linksOf(path, mainOf(html))]));
  const lost = [...links].flatMap(([from, list]) => list
    .filter(({ path, anchor }) => anchor && anchor !== "_top" && pages.has(path) && !ids.get(path).has(anchor))
    .map(({ path, anchor }) => `${from || "(home)"}: link to ${path}#${anchor}, which is not on that page`));
  const unreached = Object.entries(START).flatMap(([lang, start]) => {
    if (!pages.has(start)) return [`${start}: the Documentation page is missing`];
    const seen = new Set([start]);
    for (const page of seen) for (const { path } of ways.get(page)) if (pages.has(path) && languageOf(path) === lang) seen.add(path);
    return [...pages.keys()].filter((path) => languageOf(path) === lang && !seen.has(path)).map((path) => `${path || "(home)"}: no way to it from ${start}`);
  });
  return [...new Set([...lost, ...unreached])];
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dist = process.argv[2] ?? "dist";
  if (!existsSync(dist)) { console.error(`check-dist: ${dist}: build the site first`); process.exit(1); }
  const pages = readPages(dist);
  const found = problems(pages);
  for (const line of found) console.error(`check-dist: ${line}`);
  console.log(`check-dist: ${pages.size} pages, ${found.length} problem(s)`);
  process.exitCode = found.length > 0 ? 1 : 0;
}
