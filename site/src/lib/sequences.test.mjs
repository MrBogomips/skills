import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { catalog } from "./catalog.mjs";
import { described, inline, readRepository, sequences } from "./sequences.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const href = (path) => `/${path}`;

test("a step is named after the skill it opens with, and keeps the other links", () => {
  const [found] = sequences("## Workflows\n\n### Write\n\n1. [`a`](a/README.md): the draft; [`b`](b/README.md) helps.\n", href);
  assert.equal(found.title, "Write");
  assert.deepEqual(found.steps[0].skills, [{ name: "a", href: "/a/README.md" }]);
  assert.equal(found.steps[0].html, 'The draft; <a href="/b/README.md"><code translate="no">b</code></a> helps.');
});

test("a step that opens with words is named after every skill it links", () => {
  const [found] = sequences("### Stop\n\n1. When it stops: [`a`](a) to resume, or [`b`](b) to pass it on.\n", href);
  assert.deepEqual(found.steps[0].skills.map(({ name }) => name), ["a", "b"]);
  assert.equal(found.steps[0].html, 'When it stops: <code translate="no">a</code> to resume, or <code translate="no">b</code> to pass it on.');
});

test("a workflow with no steps, or no workflow, is an error", () => {
  assert.throws(() => sequences("### Empty\n", href), /"Empty" has no steps/);
  assert.throws(() => sequences("nothing", href), /none found/);
});

test("inline text is escaped and its apostrophes are curled, code left alone", () => {
  assert.equal(inline("l'editor <b> `don't`", href), "l’editor &lt;b&gt; <code translate=\"no\">don't</code>");
});

test("a plugin table gives what each skill does", () => {
  assert.equal(described("| [`a`](a/README.md) | Does `x`. |\n").get("a"), "Does `x`.");
});

test("every skill of the repository is in a sequence or on its own, in both languages", () => {
  const skills = catalog(root).flatMap((plugin) => plugin.skills.map(({ name }) => name));
  for (const lang of ["en", "it"]) {
    const { sequences: found, alone, count } = readRepository(root, lang);
    const shown = new Set([...found.flatMap(({ steps }) => steps.flatMap((s) => [...s.skills.map(({ name }) => name), ...[...s.html.matchAll(/>([\w-]+)<\/code><\/a>/g)].map((m) => m[1])])), ...alone.map(({ name }) => name)]);
    assert.deepEqual(skills.filter((name) => !shown.has(name)), []);
    assert.equal(count, skills.length);
    assert.ok(alone.every(({ html }) => html.length > 20));
  }
});
