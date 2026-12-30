# Documentation site

The source of <https://mrbogomips.github.io/skills/>, in English (at the root) and Italian (under `it/`),
with a dark and a light theme.

It is an Astro site on Starlight, themed and checked by the MrBogomips site harness: `@mrbogomips/theme`
gives the look, the header and footer, the language switch and the theme toggles; `@mrbogomips/components`
gives the line, its drawings and its movement; `@mrbogomips/seo` gives
the metadata, the sitemap, `llms.txt`, the Markdown copies and the gates. The site's URL, base path,
languages, colour and repository come from its entry, `skills`, in the harness's registry.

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

## The site-kit plugin

The repository requires the `site-kit` Claude Code plugin (it draws the site's images). The declaration is
committed in `.claude/settings.json` at the repository root: the `web-platform` marketplace, the plugin enabled,
and a SessionStart hook that checks it is installed. `check:static` fails with the rule `site-kit-declaration`
while the declaration is incomplete. Each checkout installs the plugin once, from `site/`, then restarts the
session at the repository root:

```bash
pnpm exec mrbogomips-seo site-kit install   # reads github.com/MrBogomips/web-platform
pnpm exec mrbogomips-seo site-kit setup     # writes or completes the declaration; a repeat run changes nothing
```

## Gates

```bash
pnpm check:static
pnpm check:browser     # needs: pnpm exec playwright install chromium
pnpm check:previews
```

`check.mjs` adds what the gates do not see: every hand-written page exists in both languages, Italian pages
link Italian pages, every link to an anchor finds it, every old address in `redirects.json` leads to a page of
its own language, and no source carries AI attribution. `check-dist.mjs` (`pnpm check:dist`, after the build) reads the built pages: every
one is reached by links from Documentation in its own language, and every link to a place in a page finds it.

## Generated pages

The site keeps no copy of what the repository already says. Before every build, `scripts/prepare.mjs`
writes these pages, which git ignores (their Italian versions are under [Translations](#translations)):

| Page | Written from |
| --- | --- |
| `plugins/<plugin>/` | The plugin's README (`skills/README.md` for the `bogoskills` plugin) and its version in `plugin.json` |
| `plugins/<plugin>/<skill>/` | The skill's README, after a line naming its plugin, version and source folder |
| `install/` | The "Skills and plugins", "Install" and "Plugins" sections of the repository `README.md` |

`src/lib/catalog.mjs` lists the four plugins and finds their skills: the folders with a `SKILL.md`, in the
order of the plugin README's "Included components" table. The sidebar is built from the same catalog, so a
skill added to a plugin README appears on the site with no change here. The build fails, naming the file,
when a skill folder has no README, the table and the folders disagree, a README has no `summary:` or links a
missing file.

In a generated page, the README's H1 gives way to the page title, links between READMEs become links between
pages, other relative links point to the file on GitHub, and a bare code fence gets the language `text`. A link to a
missing heading fails the build. In every section the first mention of a skill, a plugin or an agent, in code, becomes
a link to its page, and on the pages of `bogoskills` that of a file of the method leads to the map
(`src/lib/names.mjs` holds the names): do not write these links in the READMEs, except in `Related skills`. The page of
each skill of `bogoskills` gets a section with who starts it, the files it creates, updates and reads and the skills it
calls and leads to, from the skill map; `<!-- site:guide -->` in a README is replaced by the guide of `method-guide`. The
`summary:` becomes the meta description, cut at a word boundary when it is longer than the 160 characters the
gates allow; the page dates come from the README's git history. To change one, edit the README.

## Translations

Each generated page also has an Italian version, written by `scripts/prepare.mjs` from a committed
translation under `i18n/it/`, at the page's path: `install.md`, `plugins/<plugin>/index.md` for an overview,
`plugins/<plugin>/<skill>.md` for a skill. The READMEs stay the only English source.

```md
---
source: "skills/done/README.md"
sourceHash: "d1f2fead6abb0022"
summary: "Verifica sulla base di prove se una sessione di lavoro soddisfa la propria Definition of Done, …"
---

# done

…the translated README…
```

`sourceHash` is the start of the SHA-256 of the English text the translation was made from: the whole README,
or the three sections of the repository README for `install`. The Italian page is written while the hash matches.
When a README changes, its Italian page falls back to the English one (Starlight's notice and `noindex`) and the
build prints a warning, without failing: a README edit never blocks a deploy. The same happens, with its own
warning, when a translation's headings no longer match the source's. The Italian headings carry the English
ids too, so links such as `#installation` land in both languages. Titles and the lines that do not come from a
README (plugin, version, source) are in `scripts/prepare.mjs` and `src/lib/catalog.mjs`; the edit link of an
Italian page opens the English README.

```bash
pnpm i18n:status                                   # each page: fresh, stale, missing or orphan
node scripts/i18n.mjs status --strict              # ... exit 1 unless every page is fresh
node scripts/i18n.mjs export <dir>                 # <dir>/<page>.en.md for each page not fresh (--all: every page)
node scripts/i18n.mjs import <dir>                 # each <dir>/<page>.it.md into i18n/it/, with the hash
```

To translate after a README change: export the stale pages, translate each `.en.md` into a `.it.md` next to it,
keeping the `<!-- summary -->` and `<!-- body -->` markers, code, commands, file names, skill and field names
and the headings' structure, then import. The import refuses a page whose README changed since the export. Keep
the terms of the hand-written Italian home page; translate the example prompts a user would type.

The 404 page stays English only: GitHub Pages serves only the root `404.html`, and an Italian 404 would end up
in the sitemap and break the `hreflang` check.

The texts of the hand-written pages are in two files each, one for each language, with the same shape: a unit
test fails when one has a text, a name or a file the other has not. Italian is the source of `src/components/method/` and
`src/components/mods/`; `src/components/home/text.ts` holds both languages.

## Layout

| Path | What it holds |
| --- | --- |
| `astro.config.mjs` | One call to the harness's `defineSiteConfig`: title, value proposition, navigation, sidebar |
| `src/content/docs/` | The hand-written pages in MDX, English at the root and Italian under `it/` |
| `src/lib/catalog.mjs` | The plugins, their skills and the sidebar |
| `src/lib/names.mjs` | The names a page links, and where each leads |
| `src/lib/relations.mjs` | The skills' relations, for the documentation check of the site kit (`docs-check.json`) |
| `src/components/mods/` | The home page, one module for each plugin (see [The home page](#the-home-page)) |
| `src/components/method/` | Documentation, the day, the method, the table and the map (see [The pages of the method](#the-pages-of-the-method)) |
| `src/components/home/` | The four moments to try on the page of the day, and what the other two folders share |
| `redirects.json` | The addresses of pages that moved, each with its new one: the build writes a redirect for each |
| `scripts/prepare.mjs` | Writes the generated pages before each build, in English and from fresh translations in Italian |
| `scripts/i18n.mjs` | The translations' freshness, and the export and import of pages to translate |
| `i18n/it/` | The Italian translations of the generated pages, and of the skill map |

## The home page

`index.mdx` and `it/index.mdx` hold only the front matter; the page is `src/components/mods/Home.astro`: the choice of a job,
then one module for each plugin (`Module.astro`: the problem, a scene, the method in four steps, how to begin), then what
works in another agent. The words are in `text.it.ts` and `text.en.ts`.

| Part | What the reader can do | Drawn by | Moved by |
| --- | --- | --- | --- |
| `Choose` | Choose a job and copy the command of its plugin | `ways.ts` | `play.ts` |
| `Trip` (`bogoskills`) | Switch on the skill for each step of a piece of work, where it goes astray without | `../home/day.ts` | `../home/play-day.ts` |
| `Desk` (`bogostudio`) | Follow an article from one model to the other | `desk.ts` | `play.ts` |
| `Retro` (`kaizen`) | Answer the proposals and see what the next session does | `retro.ts` | `play.ts` |
| `Voice` (`personal-voice`) | Go through two revisions, the approval and the next draft | `voice.ts` | `play.ts` |

## The pages of the method

The pages are in MDX with the front matter and an opening line; the rest is in `src/components/method/`.

| Page | Component | Written from |
| --- | --- | --- |
| `documentation/` | `Index` | The catalog, the skill map and one line for each skill of the other plugins |
| `a-day/` | `Story`, then `Round`, `Relay`, `Verdict` and `Gate` of `../home/` | `day.*.ts`: one invented day |
| `method/` | `Method`: `Tandem`, `Plan`, `Cycle`, `Close`, `Folder` | `text.*.ts` and the skill map |
| `skills-and-files/` | `Recap` | The skill map |
| `map/` | `Graph` | The skill map |

- The skill map is `skills/method-guide/references/skill-map.json`, with its Italian twin in `i18n/it/skill-map.json`:
  who starts each skill, what it creates, updates and reads, what it calls and what comes next.
  `tests/validate.sh` keeps the two in step with each other and with the skills.
- In a text, a name in backquotes becomes a link: a skill or a plugin to its page, a file of the method to the map.
  `names.css` gives the two their look, on every page of the site.
- Without scripts every text is in the page: the states a script hides carry `data-parity-panel`, which the
  browser gate compares.
- The numbers of skills and the versions come from the repository at build time. The samples and the drawings follow the
  skills by hand: when a skill changes what it writes or decides, update the texts, and `verdict.ts` with its test for
  `done`. A skill added to another plugin needs a line in `index.skills` of both texts: the build fails until it has one.
- Colours, type and spaces are the harness's tokens. Some names are taken: `.day`, `.night` and `.room` are
  token classes, and `data-verdict` belongs to the harness's diagrams.

## Writing a hand-written page

A page is an MDX file with a `title` and a `description`. With the site name appended, the title must be 30 to
60 characters, and the description 70 to 160. Every hand-written page has an Italian twin with the same file
name under `it/`.

- **Headings** carry a fixed anchor before their text: `## <a id="why" />Why it exists`. Links to a heading use
  the anchor, so they survive a change of wording.
- **Links** between pages are absolute paths with the base: `/skills/install/` in English, `/skills/it/install/`
  in Italian, the generated pages included.
- **Reach**: a new page is linked from Documentation (`index` in the texts of `method/`) and listed in the sidebar.
- Use fenced code blocks with a language (`text` for plain output).

Tone: a colleague explaining the tools. Technical and exact, saying why as well as what; no marketing filler,
no invented facts. Every claim must match the READMEs, `DESIGN.md` and `AGENTS.md`.

## Publishing

`.github/workflows/pages.yml` checks the sources, runs the unit tests, builds the site with the harness's
build checks, runs the browser and preview gates on every push to `main` that touches the site or a file it
reads, and deploys `site/dist/` to GitHub Pages (the repository's Pages source must be "GitHub Actions"). A pull
request to `main` that touches the same files runs the same checks, without upload or deploy.
