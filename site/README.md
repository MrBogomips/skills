# Documentation site

The source of <https://mrbogomips.github.io/skills/>, in English (at the root) and Italian (under `it/`),
with a dark and a light theme.

It is an Astro site on Starlight, themed and checked by the MrBogomips site harness: `@mrbogomips/theme`
gives the look, the header and footer, the language switch and the theme toggles; `@mrbogomips/seo` gives
the metadata, the sitemap, `llms.txt`, the Markdown copies and the gates. The site's URL, base path,
languages, mark and inks come from its entry, `skills`, in the harness's registry.

## Build and preview

Requirements: Node 24 and pnpm 11.

```bash
cd site
pnpm install
pnpm build                  # writes the generated pages, then astro build and the harness's build checks
pnpm preview                # http://localhost:4321/skills/
node check.mjs              # the source check, with Node alone
pnpm test                   # unit tests of the site's scripts
```

The harness packages are private on GitHub Packages: a developer reads them with a classic token that has
only `read:packages`, in the user-level `~/.npmrc`, never in the repository; the site's own `.npmrc` only
names the registry of the `@mrbogomips` scope.

## Gates

```bash
pnpm exec mrbogomips-seo check:static dist --site skills
pnpm exec mrbogomips-seo check:browser dist --site skills    # needs: pnpm exec playwright install chromium
pnpm exec mrbogomips-seo check:previews dist --site skills
```

`check.mjs` adds what the gates do not see: every hand-written page exists in both languages, Italian pages
link Italian pages, every link to an anchor finds it, and no source carries AI attribution.

## Generated pages

The site keeps no copy of what the repository already says. Before every build, `scripts/prepare.mjs`
writes these pages, which git ignores:

| Page | Written from |
| --- | --- |
| `plugins/<plugin>/` | The plugin's README (`skills/README.md` for the `skills` plugin) and its version in `plugin.json` |
| `plugins/<plugin>/<skill>/` | The skill's README, after a line naming its plugin, version and source folder |
| `install/` | The "Skills and plugins", "Install" and "Plugins" sections of the repository `README.md` |

`src/lib/catalog.mjs` lists the four plugins and finds their skills: the folders with a `SKILL.md`, in the
order of the plugin README's "Included components" table. The sidebar is built from the same catalog, so a
skill added to a plugin README appears on the site with no change here. The build fails, naming the file,
when a skill folder has no README, the table and the folders disagree, a README has no `summary:` or links a
missing file.

In a generated page, the README's H1 gives way to the page title, links between READMEs become links between
pages, other relative links point to the file on GitHub, and a bare code fence gets the language `text`. The
`summary:` becomes the meta description, cut at a word boundary when it is longer than the 160 characters the
gates allow; the page dates come from the README's git history. The Italian site shows these pages in English,
as untranslated pages with Starlight's notice and `noindex`. To change one, edit the README.

## Layout

| Path | What it holds |
| --- | --- |
| `astro.config.mjs` | One call to the harness's `defineSiteConfig`: title, sidebar, edit link, styles |
| `src/content/docs/` | The hand-written pages in MDX, English at the root and Italian under `it/` |
| `src/lib/catalog.mjs` | The plugins, their skills and the sidebar |
| `src/styles/site.css` | The home page's sections, cards, lists and call to action, on the harness's tokens |
| `scripts/prepare.mjs` | Writes the generated pages before each build |

## Writing a hand-written page

A page is an MDX file with a `title` and a `description`. With the site name appended, the title must be 30 to
60 characters, and the description 70 to 160. Every hand-written page has an Italian twin with the same file
name under `it/`.

- **Headings** carry a fixed anchor before their text: `## <a id="why" />Why it exists`. Links to a heading use
  the anchor, so they survive a change of wording.
- **Links** between pages are absolute paths with the base: `/skills/install/` in English, `/skills/it/install/`
  in Italian, the generated pages included (the Italian ones are their untranslated copies).
- Use fenced code blocks with a language (`text` for plain output).

Tone: a colleague explaining the tools. Technical and exact, saying why as well as what; no marketing filler,
no invented facts. Every claim must match the READMEs, `DESIGN.md` and `AGENTS.md`.

## Publishing

`.github/workflows/pages.yml` checks the sources, runs the unit tests, builds the site with the harness's
build checks, runs the browser and preview gates on every push to `main` that touches the site or a file it
reads, and deploys `site/dist/` to GitHub Pages (the repository's Pages source must be "GitHub Actions").
