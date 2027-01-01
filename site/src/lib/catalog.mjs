// The plugins of the repository and their skills, as the site shows them: one sidebar group per
// plugin, its overview page first, then one page per skill in the order of the plugin README's
// "Included components" table. Read from the repository at build time, so the site keeps no list
// of skills of its own: a skill folder with no README, or one the table does not list, fails the
// build and names it.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, posix } from "node:path";

export const BASE = "/skills/";
export const REPO_URL = "https://github.com/MrBogomips/skills";

/**
 * The plugins in the order of the repository README. `title` is the overview page's title in each
 * language: with the site name appended it must stay within the 30 to 60 characters the title rule
 * wants.
 */
export const PLUGINS = [
  {
    id: "bogoskills",
    readme: "plugins/bogoskills/README.md",
    manifest: "plugins/bogoskills/.claude-plugin/plugin.json",
    skillsDir: "plugins/bogoskills/skills",
    title: { en: "bogoskills plugin: skills for coding agents", it: "plugin bogoskills: skill per agenti di coding" },
    label: { en: "bogoskills", it: "bogoskills" },
  },
  {
    id: "bogostudio",
    readme: "plugins/bogostudio/README.md",
    manifest: "plugins/bogostudio/.claude-plugin/plugin.json",
    skillsDir: "plugins/bogostudio/skills",
    title: { en: "bogostudio plugin: texts and images", it: "plugin bogostudio: testi e immagini" },
    label: { en: "bogostudio", it: "bogostudio" },
  },
  {
    id: "kaizen",
    readme: "plugins/kaizen/README.md",
    manifest: "plugins/kaizen/.claude-plugin/plugin.json",
    skillsDir: "plugins/kaizen/skills",
    title: { en: "kaizen plugin: session retrospectives", it: "plugin kaizen: retrospettive di sessione" },
    label: { en: "kaizen", it: "kaizen" },
  },
  {
    id: "personal-voice",
    readme: "plugins/personal-voice/README.md",
    manifest: "plugins/personal-voice/.claude-plugin/plugin.json",
    skillsDir: "plugins/personal-voice/skills",
    title: { en: "personal-voice plugin: write in your voice", it: "plugin personal-voice: scrivi con la tua voce" },
    label: { en: "personal-voice", it: "personal-voice" },
  },
];

function read(root, path) {
  try {
    return readFileSync(join(root, path), "utf8");
  } catch (err) {
    throw new Error(`${path}: ${err.code === "ENOENT" ? "missing" : err.message}`);
  }
}

/** The repository paths of the READMEs that the "Included components" table links, in order. */
function listedReadmes(readme, path) {
  const lines = readme.replace(/\r\n/g, "\n").split("\n");
  const at = lines.findIndex((l) => l.trim() === "## Included components");
  if (at < 0) throw new Error(`${path}: no "## Included components" section`);
  const names = [];
  for (const line of lines.slice(at + 1)) {
    if (/^## /.test(line)) break;
    const m = line.match(/^\|\s*\[[^\]]*\]\(([^)#\s]+\/README\.md)\)/);
    if (m) names.push(posix.normalize(posix.join(posix.dirname(path), m[1])));
  }
  return names;
}

/** The skill folders of a plugin: the folders of its skills directory that hold a SKILL.md. */
function skillFolders(root, dir) {
  return readdirSync(join(root, dir))
    .filter((f) => statSync(join(root, dir, f)).isDirectory() && existsSync(join(root, dir, f, "SKILL.md")))
    .sort();
}

/** Each plugin with its version and its skills `{ name, dir, readme }`, in the README's order. */
export function catalog(root, plugins = PLUGINS) {
  return plugins.map((plugin) => {
    const version = JSON.parse(read(root, plugin.manifest)).version;
    if (!version) throw new Error(`${plugin.manifest}: no version`);
    const folders = skillFolders(root, plugin.skillsDir);
    for (const f of folders) {
      if (!existsSync(join(root, plugin.skillsDir, f, "README.md"))) throw new Error(`${plugin.skillsDir}/${f}: no README.md`);
      // A skill page is plugins/<plugin>/<skill>/, and plugins/<plugin>/index is the plugin's overview.
      if (f === "index") throw new Error(`${plugin.skillsDir}/${f}: a skill named "index" would replace the plugin's overview page`);
    }
    const prefix = `${plugin.skillsDir}/`;
    const listed = listedReadmes(read(root, plugin.readme), plugin.readme).map((p) =>
      p.startsWith(prefix) && p.endsWith("/README.md") ? p.slice(prefix.length, -"/README.md".length) : p,
    );
    for (const f of folders) {
      if (!listed.includes(f)) throw new Error(`${plugin.readme}: "Included components" does not list ${f}`);
    }
    for (const n of listed) {
      if (!folders.includes(n)) throw new Error(`${plugin.readme}: "Included components" lists ${n}, which has no folder with a SKILL.md`);
    }
    const skills = listed.map((name) => ({ name, dir: `${plugin.skillsDir}/${name}`, readme: `${plugin.skillsDir}/${name}/README.md` }));
    return { ...plugin, version, skills };
  });
}

/** The site path (below the base) of a plugin's overview page and of a skill's page. */
export const pluginSlug = (plugin) => `plugins/${plugin.id}`;
export const skillSlug = (plugin, skill) => `plugins/${plugin.id}/${skill.name}`;

/** The Starlight sidebar groups, one per plugin. */
export function sidebar(plugins) {
  return plugins.map((plugin) => ({
    label: plugin.label.en,
    translations: { it: plugin.label.it },
    collapsed: false,
    items: [
      // Named after the plugin, not "Overview": the previous and next links show only this label.
      { label: `${plugin.id} plugin`, translations: { it: `plugin ${plugin.id}` }, slug: pluginSlug(plugin) },
      ...plugin.skills.map((skill) => ({ label: skill.name, slug: skillSlug(plugin, skill) })),
    ],
  }));
}
