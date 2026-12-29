// Unit tests of the site's source check (check.mjs) on small sites written to a temporary folder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { catalogAddresses, checkRedirects, checkSources, siteLinks } from "./check.mjs";
import { catalog } from "./src/lib/catalog.mjs";

function site(files) {
  const root = mkdtempSync(join(tmpdir(), "site-check-"));
  const all = {
    "src/content/docs/index.mdx": "# Home\n\nSee [why](/skills/#why) and [done](/skills/plugins/skills/done/).\n\n## <a id=\"why\" />Why\n",
    "src/content/docs/it/index.mdx": "Vedi [perché](/skills/it/#perche) e [done](/skills/it/plugins/skills/done/).\n\n## <a id=\"perche\" />Perché\n",
    "src/content/docs/404.md": "Not found.\n",
    "src/content/docs/plugins/skills/done.md": "Generated.\n",
    ...files,
  };
  for (const [path, text] of Object.entries(all)) {
    if (text === null) continue;
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  return root;
}

function problemsOf(files) {
  const root = site(files);
  try {
    return checkSources(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("a site with both languages, kept anchors and links to generated pages passes", () => {
  assert.deepEqual(problemsOf({}), []);
});

test("passes before the generated pages are written", () => {
  assert.deepEqual(problemsOf({ "src/content/docs/plugins/skills/done.md": null }), []);
});

test("reads the language, page and anchor of nested links to the site", () => {
  assert.deepEqual(siteLinks("[a](/skills/it/plugins/kaizen/#why) [b](/skills/) [c](/skills/install/)"), [
    { lang: "it", page: "plugins/kaizen", anchor: "why" },
    { lang: "en", page: "index", anchor: undefined },
    { lang: "en", page: "install", anchor: undefined },
  ]);
});

test("ignores the base path inside an external URL", () => {
  assert.deepEqual(siteLinks("[repo](https://github.com/MrBogomips/skills/tree/main/skills/) [x](/skills/install/)"), [
    { lang: "en", page: "install", anchor: undefined },
  ]);
});

test("reports a link to an anchor of the same page that it does not declare", () => {
  assert.deepEqual(problemsOf({ "src/content/docs/index.mdx": "[a](#why) [b](#nope)\n\n## <a id=\"why\" />Why\n" }), ["en/index: links to #nope, which the page does not declare"]);
});

test("reports a hand-written page missing in one language", () => {
  assert.deepEqual(problemsOf({ "src/content/docs/guide.mdx": "Guide.\n" }), ["en/guide: no Italian page"]);
});

test("reports an Italian page that links an English page, and a missing anchor", () => {
  const problems = problemsOf({ "src/content/docs/it/index.mdx": "Vedi [qui](/skills/plugins/kaizen/) e [là](/skills/it/#nope).\n" });
  assert.deepEqual(problems, ["it/index: links to the en page plugins/kaizen", "it/index: links to #nope, which it/index does not declare"]);
});

test("reports AI attribution", () => {
  const problems = problemsOf({ "src/content/docs/index.mdx": "## <a id=\"why\" />Why\n\nGenerated with Claude.\n" });
  assert.ok(problems.some((p) => p.startsWith("src/content/docs/index.mdx: forbidden text")), problems.join("\n"));
});

test("reports AI attribution in a translation", () => {
  const problems = problemsOf({ "i18n/it/plugins/skills/done.md": "---\nsource: x\n---\n\nCo-Authored-By: someone\n" });
  assert.deepEqual(problems, ["i18n/it/plugins/skills/done.md: forbidden text /co-authored-by/i"]);
});

// The pages published before 5.0.0 under other plugins: other sites link them, so this list never shrinks.
const FORMER = {
  "plugins/skills/": ["done", "editorial-review", "gemini-translate", "gemini-web-research", "ghost-writer", "handoff", "image-gen", "maieutic", "optimize-agents-md", "pause", "pr-status", "solution-shaping", "tldr"],
  "plugins/skill-maker/": ["skill-audit", "skill-check", "skill-new", "skill-readme"],
};

test("every address published before 5.0.0 leads to its page, in both languages", () => {
  const map = JSON.parse(readFileSync(new URL("./redirects.json", import.meta.url), "utf8"));
  const addresses = catalogAddresses(catalog(fileURLToPath(new URL("..", import.meta.url))));
  for (const [folder, skills] of Object.entries(FORMER)) {
    for (const from of [folder, ...skills.map((name) => `${folder}${name}/`)].flatMap((path) => [path, `it/${path}`])) {
      assert.ok(from in map, `${from} is not redirected`);
    }
  }
  assert.deepEqual(checkRedirects(map, addresses), []);
});

test("reports a redirect to no page, from a live page, to the other language or without its twin", () => {
  const addresses = new Set(["plugins/a/", "it/plugins/a/"]);
  assert.deepEqual(checkRedirects({ "plugins/old/": "plugins/a/", "it/plugins/old/": "it/plugins/a/" }, addresses), []);
  assert.deepEqual(checkRedirects({ "plugins/old/": "plugins/gone/", "it/plugins/old/": "plugins/a/", "plugins/a/": "plugins/a/" }, addresses), [
    "redirects.json: plugins/old/ leads to plugins/gone/, which is no plugin or skill page",
    "redirects.json: it/plugins/old/ leads to the other language",
    "redirects.json: plugins/a/ is a page of the site",
    "redirects.json: plugins/a/ has no twin it/plugins/a/",
  ]);
});
