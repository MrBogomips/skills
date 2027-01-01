// The skills, the files they create, update and read, and how a text of the site links to them. skill-map.json is the one
// source: English beside method-guide, which answers from it, Italian in site/i18n.
import { resolve } from "node:path";
import en from "../../../../plugins/bogoskills/skills/method-guide/references/skill-map.json";
import it from "../../../i18n/it/skill-map.json";
import { catalog } from "../../lib/catalog.mjs";
import { fileNames } from "../../lib/names.mjs";
import { pageOf, skillPageOf } from "../home/links";
import type { Lang } from "../home/text";

export type Use = "creates" | "updates" | "reads";
export type Relation = Use | "calls" | "next";
type Notes = Readonly<Record<string, string>>;
export interface Skill extends Readonly<Record<Relation, Notes>> { readonly plugin: string; readonly group: string; readonly says: string; readonly starts: string }
/** `origin`: who makes a file no skill has to make. `unchanged`: why no skill updates it. `readers`: who reads it, if no skill does. */
export interface Artifact { readonly path: string; readonly where: string; readonly says: string; readonly origin?: string; readonly unchanged?: string; readonly readers?: string }
interface Data { readonly relations: Record<Use, string>; readonly groups: Notes; readonly places: Notes; readonly artifacts: Record<string, Artifact>; readonly skills: Record<string, Skill> }

const DATA = { en, it } as unknown as Record<Lang, Data>;
export const USES: readonly Use[] = ["creates", "updates", "reads"];
export const PLUGINS = catalog(resolve(process.cwd(), ".."));
/** The plugin of every skill this repository ships. */
const HOMES = new Map(PLUGINS.flatMap(({ id, skills }) => skills.map(({ name }) => [name, id] as const)));

/** The file of the method a name stands for: its path in either language, or the name it has in a sample. */
export const fileOf: (name: string) => string | undefined = fileNames(Object.values(DATA));

export const skillId = (name: string): string => `skill-${name}`;
export const fileId = (id: string): string => `file-${id}`;
const escape = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function build(lang: Lang) {
  const { relations, groups, places, artifacts, skills } = DATA[lang];
  const map = pageOf(lang, "map/");
  const table = pageOf(lang, "skills-and-files/");
  /** Where a skill is described: its own page, or its row in the table when another repository ships it. */
  const skillHref = (name: string): string => HOMES.has(name) ? skillPageOf(lang, name, HOMES.get(name)) : `${table}#${skillId(name)}`;
  const skillLink = (name: string): string => `<a class="sk" href="${skillHref(name)}" translate="no">${name}</a>`;
  const fileLink = (id: string, shown = artifacts[id]!.path): string => `<a class="af" href="${map}#${fileId(id)}" translate="no">${escape(shown)}</a>`;
  /** A text with `names` in it: a skill or a plugin leads to its page, a file of the method to its place on the map, the rest is code. **bold** too. */
  const rich = (text: string): string => escape(text)
    .replace(/`([^`]+)`/g, (_, code: string) => {
      const name = code.replace(/&lt;/g, "<").replace(/&amp;/g, "&");
      if (HOMES.has(name) || skills[name]) return skillLink(name);
      if (PLUGINS.some(({ id }) => id === name)) return `<a class="sk" href="${pageOf(lang, `plugins/${name}/`)}" translate="no">${name}</a>`;
      const file = fileOf(name);
      return file ? fileLink(file, name) : `<code translate="no">${code}</code>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  /** Who has this relation with a node, read backwards. */
  const who = (relation: Relation, target: string): [string, string][] =>
    Object.entries(skills).filter(([, skill]) => target in skill[relation]).map(([name, skill]) => [name, skill[relation][target]!]);
  /** What to say of a file no skill creates, updates or reads. */
  const instead = (relation: Use, id: string): string | undefined => artifacts[id]![({ creates: "origin", updates: "unchanged", reads: "readers" } as const)[relation]];
  return { lang, relations, groups, places, artifacts, skills, map, table, skillHref, skillLink, fileLink, rich, who, instead };
}

const MAPS = { en: build("en"), it: build("it") };
export const mapOf = (lang: Lang) => MAPS[lang];
