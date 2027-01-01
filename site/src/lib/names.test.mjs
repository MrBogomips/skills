import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { catalog } from "./catalog.mjs";
import { fileNames, pageNames, readMaps } from "./names.mjs";

const root = resolve(import.meta.dirname, "../../..");
const maps = readMaps(root);
const fileOf = fileNames(Object.values(maps));

test("a file of the method is found by its path in either language and by the name of a sample", () => {
  assert.equal(fileOf("status.md"), "status");
  assert.equal(fileOf("component-<nome>.md"), "component");
  assert.equal(fileOf("component-stampa.md"), "component");
  assert.equal(fileOf("changes/<name>/decisions.md"), "decisions");
  assert.equal(fileOf("queue-decisions.md"), "decisions");
  assert.equal(fileOf("CLAUDE.md"), "instructions");
  assert.equal(fileOf("package.json"), undefined);
});

test("skills, plugins and agents lead to their pages, and a skill wins over a plugin of its name", () => {
  const names = pageNames(root, catalog(root));
  assert.equal(names.get("maieutic"), "plugins/bogoskills/maieutic/");
  assert.equal(names.get("bogostudio"), "plugins/bogostudio/");
  assert.equal(names.get("kaizen"), "plugins/kaizen/kaizen/");
  assert.equal(names.get("fresh-reader"), "plugins/bogoskills/#agents");
});

test("every skill of the bogoskills plugin is on the map", () => {
  const { skills } = maps.en;
  const missing = catalog(root).find(({ id }) => id === "bogoskills").skills.filter(({ name }) => !skills[name]).map(({ name }) => name);
  assert.deepEqual(missing, []);
  assert.ok(readFileSync(resolve(root, "plugins/bogoskills/skills/method-guide/SKILL.md"), "utf8").includes("## The guide"));
});
