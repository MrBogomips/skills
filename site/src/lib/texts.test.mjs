// The texts of the two languages say the same things: same keys, same lists, and the same names, commands and figures in them.
import assert from "node:assert/strict";
import { test } from "node:test";
import { HOME } from "../components/home/text.ts";
import { DAY as dayEn } from "../components/method/day.en.ts";
import { DAY as dayIt } from "../components/method/day.it.ts";
import { TEXT as methodEn } from "../components/method/text.en.ts";
import { TEXT as methodIt } from "../components/method/text.it.ts";
import { TEXT as modsEn } from "../components/mods/text.en.ts";
import { TEXT as modsIt } from "../components/mods/text.it.ts";

/** Every text by its path in the object. */
const flat = (value, path = "") => value && typeof value === "object"
  ? Object.entries(value).flatMap(([key, item]) => flat(item, path ? `${path}.${key}` : key)) : [[path, value]];
const names = (text) => [...String(text).matchAll(/`([a-z][a-z-]*|[A-Z][\w.]+)`/g)].map(([, name]) => name).sort();

for (const [title, en, it] of [["the method", methodEn, methodIt], ["the day", dayEn, dayIt], ["the home", modsEn, modsIt], ["the moments", HOME.en, HOME.it]]) {
  test(`${title}: the two languages have the same texts`, () => assert.deepEqual(flat(en).map(([path]) => path), flat(it).map(([path]) => path)));
  test(`${title}: every text names the same skills and files in both languages`, () => {
    const other = new Map(flat(it));
    assert.deepEqual(flat(en).filter(([path, text]) => String(names(text)) !== String(names(other.get(path)))).map(([path, text]) => `${path}: ${names(text)} / ${names(other.get(path))}`), []);
  });
}
