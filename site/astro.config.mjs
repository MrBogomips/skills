// The skills site on the MrBogomips site harness. The URL, base path, languages, mark and inks come
// from the site's entry ("skills") in the governed-site registry of @mrbogomips/seo; the site adds
// its title, sidebar, edit link and its own styles. The plugin and skill pages are written from the
// repository's READMEs by scripts/prepare.mjs, and the sidebar is built from the same catalog, so
// a skill added to a plugin README appears in both.
import { fileURLToPath } from "node:url";
import { defineSiteConfig } from "@mrbogomips/theme";
import { catalog, REPO_URL, sidebar } from "./src/lib/catalog.mjs";

const repository = fileURLToPath(new URL("..", import.meta.url));

export default defineSiteConfig("skills", {
  zoomImages: true,
  valueProposition: {
    en: "general-purpose skills for coding agents",
    it: "skill di uso generale per agenti di coding",
  },
  starlight: {
    title: "skills",
    customCss: ["./src/styles/site.css"],
    social: [{ icon: "github", label: "GitHub", href: REPO_URL }],
    editLink: { baseUrl: `${REPO_URL}/edit/main/site/` },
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
