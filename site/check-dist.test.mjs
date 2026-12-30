import assert from "node:assert/strict";
import { test } from "node:test";
import { linksOf, problems } from "./check-dist.mjs";

const site = (extra = {}) => new Map(Object.entries({
  "documentation/": '<a href="../a/#two">a</a><a href="/skills/">home</a><a href="/skills/it/documentation/">it</a>',
  "a/": '<h2 id="two">Two</h2>',
  "": "",
  "it/documentation/": '<a href="/skills/it/">home</a>',
  "it/": "",
  ...extra,
}).map(([path, html]) => [path, `<nav><a href="/skills/side/">side</a></nav><main>${html}</main>`]));

test("a site where everything is linked has no problem", () => assert.deepEqual(problems(site()), []));
test("a page nothing leads to is reported", () => assert.deepEqual(problems(site({ "b/": "" })), ["b/: no way to it from documentation/"]));
test("a page that only the sidebar links is reported", () => assert.deepEqual(problems(site({ "side/": "" })), ["side/: no way to it from documentation/"]));
test("a link of the other language does not count as a way", () => assert.deepEqual(problems(site({ "documentation/": '<a href="../a/">a</a><a href="/skills/">h</a><a href="/skills/it/b/">b</a>', "it/b/": "" })), ["it/b/: no way to it from it/documentation/"]));
test("a link to a place that is not there is reported", () => assert.deepEqual(problems(site({ "a/": '<h2 id="one">One</h2>' })), ["documentation/: link to a/#two, which is not on that page"]));
test("a site with no Documentation page says so", () => { const pages = site(); pages.delete("it/documentation/"); assert.deepEqual(problems(pages), ["it/documentation/: the Documentation page is missing"]); });
test("links outside the site and in scripts are left out", () => assert.deepEqual(linksOf("a/", '<a href="https://example.com/">x</a><script>"<a href=\\"/skills/z/\\">"</script><a class="b" href="#file-&#x3C;x>">y</a>'), [{ path: "a/", anchor: "file-<x>" }]));
