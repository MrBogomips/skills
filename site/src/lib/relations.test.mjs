import assert from "node:assert/strict";
import { resolve } from "node:path";
import { test } from "node:test";
import { catalog } from "./catalog.mjs";
import { readMaps } from "./names.mjs";
import { relationsOf } from "./relations.mjs";

const root = resolve(import.meta.dirname, "../../..");
const { tools } = relationsOf(readMaps(root).en);

test("every skill of the repository has an entry, and every entry is a skill", () => {
  assert.deepEqual(Object.keys(tools).sort(), catalog(root).flatMap(({ skills }) => skills.map(({ name }) => name)).sort());
});

test("files are named as the skills name them, and what is not a file is left out", () => {
  assert.ok(tools["solution-shaping"].creates.includes("component-"));
  assert.ok(tools["solution-shaping"].creates.includes("status.md"));
  assert.ok(!Object.values(tools).some(({ reads }) => reads.some((file) => file.includes(" "))));
});
