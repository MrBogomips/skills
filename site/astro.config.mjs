// The skills site on the MrBogomips site harness. The URL, base path, languages, colour, repository
// and edit links come from the site's entry ("skills") in the governed-site registry of
// @mrbogomips/seo; the site adds its title, navigation and sidebar. The plugin and skill pages are written from the
// repository's READMEs by scripts/prepare.mjs, and the sidebar is built from the same catalog, so
// a skill added to a plugin README appears in both. names.css is loaded on every page: the name of a
// skill or of a file looks the same in a README page and in a component.
import { fileURLToPath } from "node:url";
import { defineSiteConfig } from "@mrbogomips/theme";
import { catalog, sidebar } from "./src/lib/catalog.mjs";

const repository = fileURLToPath(new URL("..", import.meta.url));

export default defineSiteConfig("skills", {
  zoomImages: true,
  valueProposition: {
    en: "from the idea to done, without the detours",
    it: "dall’idea al «fatto», senza giri a vuoto",
  },
  navigation: {
    en: [{ label: "Install", path: "install/" }, { label: "Workflows", path: "workflows/" }],
    it: [{ label: "Installazione", path: "install/" }, { label: "Workflow", path: "workflows/" }],
  },
  starlight: {
    title: "skills",
    customCss: ["./src/components/method/names.css"],
    sidebar: [
      { label: "Home", translations: { it: "Home" }, slug: "" },
      { label: "Documentation", translations: { it: "Documentazione" }, slug: "documentation" },
      { label: "Install and use", translations: { it: "Installazione e uso" }, slug: "install" },
      {
        label: "The method",
        translations: { it: "Il metodo" },
        items: [
          { label: "A day with bogoskills", translations: { it: "Una giornata" }, slug: "a-day" },
          { label: "From the design to done", translations: { it: "Dal design al «fatto»" }, slug: "method" },
          { label: "Skills and files", translations: { it: "Skill e file" }, slug: "skills-and-files" },
          { label: "The map", translations: { it: "La mappa" }, slug: "map" },
          { label: "Workflows", translations: { it: "Workflow" }, slug: "workflows" },
        ],
      },
      ...sidebar(catalog(repository)),
      { label: "Privacy", translations: { it: "Privacy" }, link: "/privacy/" },
    ],
  },
  astro: {
    vite: { server: { fs: { allow: [repository] } } },
  },
});
