// The addresses the home leads to, and the commands it gives.
import type { Lang } from "./text";

const BASE = "/skills/";
export const REPOSITORY = "MrBogomips/skills";
const GITHUB = `https://github.com/${REPOSITORY}`;

/** A page of the site, in the page's language. */
export const pageOf = (lang: Lang, path: string): string => `${BASE}${lang === "it" ? "it/" : ""}${path}`;
export const skillPageOf = (lang: Lang, skill: string, plugin = "bogoskills"): string => pageOf(lang, `plugins/${plugin}/${skill}/`);

/** Where the outcome of each skill's trial is recorded. */
export const OUTCOMES = `${GITHUB}/tree/main/tests/scenarios`;

export const COMMANDS = {
  any: `npx skills add ${REPOSITORY}`,
  one: `npx skills add ${REPOSITORY} --skill done`,
  marketplace: "/plugin marketplace add MrBogomips/claude-plugins",
  plugin: (name: string): string => `/plugin install ${name}@mrbogomips`,
} as const;
