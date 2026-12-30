// What each skill reads, creates and updates and which others it works with, in the form the documentation check of the site kit
// wants (docs-check.json, "relations"). The skills of the map come from the map; the others, whose files are their own
// store or the one the person names, are listed here.
/** The entries of the map that are not one file, or that the skills call by their role («the instruction file», «the record»), and the names a skill's own text gives to a family of files. */
const NOT_A_FILE = new Set(["code", "pr", "instructions", "skill-readme-file", "baseline", "dropped"]);
const FAMILY = [[/^(component|research|trial)-<.*/, "$1-"], [/^<.*>-(handoff)\.md$/, "$1"], [/^<.*>\/(index\.html)$/, "$1"]];
const files = (map, notes) => Object.keys(notes).filter((id) => !NOT_A_FILE.has(id)).map((id) => FAMILY.reduce((path, [shape, name]) => path.replace(shape, name), map.artifacts[id].path)).filter((path) => /[./-]/.test(path));

const OTHERS = {
  "editorial-review": { reads: [], creates: [], updates: [], worksWith: [] },
  "gemini-translate": { reads: [], creates: [], updates: [], worksWith: [] },
  "gemini-web-research": { reads: [], creates: [], updates: [], worksWith: [] },
  "ghost-writer": { reads: [], creates: [], updates: [], worksWith: [] },
  "image-gen": { reads: [], creates: [], updates: [], worksWith: [] },
  kaizen: { reads: [], creates: [], updates: [], worksWith: [] },
  "voice-write": { reads: [], creates: [], updates: [], worksWith: ["voice-learn"] },
  "voice-learn": { reads: [], creates: [], updates: [], worksWith: ["voice-write", "voice-maintain"] },
  "voice-maintain": { reads: [], creates: [], updates: [], worksWith: ["voice-learn"] },
};

/** `map` is the English skill map; only the skills of this repository are listed. */
export function relationsOf(map, others = OTHERS) {
  const own = Object.entries(map.skills).filter(([, { plugin }]) => plugin === "bogoskills");
  const names = new Set(own.map(([name]) => name));
  return {
    tools: {
      ...Object.fromEntries(own.map(([name, skill]) => [name, {
        reads: files(map, skill.reads), creates: files(map, skill.creates), updates: files(map, skill.updates),
        worksWith: [...new Set([...Object.keys(skill.calls), ...Object.keys(skill.next)])].filter((other) => names.has(other)),
      }])),
      ...others,
    },
  };
}
