// The skills site on the MrBogomips site harness. The URL, base path, languages, colour, repository
// and edit links come from the site's entry ("skills") in the governed-site registry of
// @mrbogomips/seo; the site adds its title, navigation and sidebar. The plugin and skill pages are written from the
// repository's READMEs by scripts/prepare.mjs, and the sidebar is built from the same catalog, so
// a skill added to a plugin README appears in both.
import { fileURLToPath } from "node:url";
import { defineSiteConfig } from "@mrbogomips/theme";
import { catalog, sidebar } from "./src/lib/catalog.mjs";

const repository = fileURLToPath(new URL("..", import.meta.url));

export default defineSiteConfig("skills", {
  zoomImages: true,
  valueProposition: {
    en: "from the plan to done, without the detours",
    it: "dal piano al «fatto», senza giri a vuoto",
  },
  navigation: {
    en: [{ label: "Install", path: "install/" }, { label: "Workflows", path: "workflows/" }],
    it: [{ label: "Installazione", path: "install/" }, { label: "Workflow", path: "workflows/" }],
  },
  starlight: {
    title: "skills",
    sidebar: [
      { label: "Home", translations: { it: "Home" }, slug: "" },
      { label: "Install and use", translations: { it: "Installazione e uso" }, slug: "install" },
      { label: "Workflows", translations: { it: "Workflow" }, slug: "workflows" },
      ...sidebar(catalog(repository)),
    ],
  },
  astro: {
    vite: { server: { fs: { allow: [repository] } } },
  },
});
