// The names a text of the site may mention, and where each one leads: the skills and plugins of the repository to their pages,
// the agents to their line on the plugin's page, the files of the method to their place on the map.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { pluginSlug, skillSlug } from "./catalog.mjs";

export const SKILL_MAP = { en: "plugins/bogoskills/skills/method-guide/references/skill-map.json", it: "site/i18n/it/skill-map.json" };

/** The ways a sample calls a file of the method, besides its path. */
const SAMPLES = [
  [/^CLAUDE\.md$/, "instructions"], [/^states\.md$/, "mockup"], [/^research-.+\.md$/, "research"], [/^trial-.+\.md$/, "trial"], [/^component-.+\.md$/, "component"],
  [/^changes\/<[^>]+>\/decisions\.md$/, "decisions"], [/-decisions\.md$/, "decisions"], [/-handoff\.(md|zip)$/, "handoff-file"], [/^changes\/archive\/.+/, "archive"], [/^docs\/.+/, "docs"],
];

/** From the maps, a function that gives the id of the file a name stands for, or nothing. */
export function fileNames(maps) {
  const paths = new Map(maps.flatMap(({ artifacts }) => Object.entries(artifacts).filter(([, { path }]) => /[./]/.test(path)).map(([id, { path }]) => [path, id])));
  return (name) => paths.get(name) ?? SAMPLES.find(([shape]) => shape.test(name))?.[1];
}

/** The skill map of each language, or null in a repository without one. */
export function readMaps(root) {
  const read = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
  return existsSync(join(root, SKILL_MAP.en)) ? { en: read(SKILL_MAP.en), it: read(SKILL_MAP.it) } : null;
}

/** Every skill, plugin and agent by name, with the site path it leads to. A skill wins over a plugin of the same name. */
export function pageNames(root, plugins) {
  const names = new Map();
  for (const plugin of plugins) {
    const agents = join(root, posix.dirname(posix.dirname(plugin.manifest)), "agents");
    if (existsSync(agents)) for (const file of readdirSync(agents)) if (file.endsWith(".md")) names.set(file.slice(0, -3), `${pluginSlug(plugin)}/#agents`);
    names.set(plugin.id, `${pluginSlug(plugin)}/`);
  }
  for (const plugin of plugins) for (const skill of plugin.skills) names.set(skill.name, `${skillSlug(plugin, skill)}/`);
  return names;
}
