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
its own language, and no source carries AI attribution.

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
pages, other relative links point to the file on GitHub, and a bare code fence gets the language `text`. The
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

## Layout

| Path | What it holds |
| --- | --- |
| `astro.config.mjs` | One call to the harness's `defineSiteConfig`: title, value proposition, navigation, sidebar |
| `src/content/docs/` | The hand-written pages in MDX, English at the root and Italian under `it/` |
| `src/lib/catalog.mjs` | The plugins, their skills and the sidebar |
| `src/lib/sequences.mjs` | What the home page takes from the READMEs: the workflows, the skills outside them, the versions |
| `src/components/home/` | The home page (see [The home page](#the-home-page)) |
| `redirects.json` | The addresses of pages that moved, each with its new one: the build writes a redirect for each |
| `scripts/prepare.mjs` | Writes the generated pages before each build, in English and from fresh translations in Italian |
| `scripts/i18n.mjs` | The translations' freshness, and the export and import of pages to translate |
| `i18n/it/` | The Italian translations of the generated pages |

## The home page

`index.mdx` and `it/index.mdx` hold only the front matter; the page is `src/components/home/Home.astro`, one
component and one style sheet for each part, with every word of both languages in `text.ts`:

| Part | What the reader can do | Drawn by | Moved by |
| --- | --- | --- | --- |
| `Opening` | Switch on the skill for each step of a piece of work, where it goes astray without | `day.ts` | `play-day.ts` |
| `Method` | Nothing: the folder of a piece of work, and the skill for what turns up on the way | CSS | |
| `Pair` | Nothing: `bogoskills` and `bogostudio` side by side, each skill in a group of `text.ts` | CSS | |
| `Round` (`maieutic`) | Answer three questions and read the log | `lanes.ts` | `play-round.ts` |
| `Relay` (`pause`, `handoff`) | Choose who goes on and see what they get | `fan.ts` | `play-relay.ts` |
| `Verdict` (`done`) | Change what the skill finds and read its report | `stops.ts`, `verdict.ts` | `play-verdict.ts` |
| `Sequences` | Choose a job and follow its skills | CSS | `play-sequences.ts` |
| `Gate` | Nothing: two ideas go through the trial | `Gate.astro` | `play-gate.ts` |
| `Start` | Copy a command | CSS | the harness |

- Without scripts every text is in the page: the states a script hides carry `data-parity-panel`, which the
  browser gate compares.
- The sequences, the skills on their own and the versions come from the READMEs and the
  `plugin.json` files at build time. The samples in `text.ts` follow the skills by hand: when `done`, `handoff`,
  `maieutic` or `pause` change what they write or decide, or the work folder changes, update `text.ts`, and
  `verdict.ts` with its test. A skill added to `bogoskills` or `bogostudio` goes in a group of `pair` there: the
  build fails until it does.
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
- Use fenced code blocks with a language (`text` for plain output).

Tone: a colleague explaining the tools. Technical and exact, saying why as well as what; no marketing filler,
no invented facts. Every claim must match the READMEs, `DESIGN.md` and `AGENTS.md`.

## Publishing

`.github/workflows/pages.yml` checks the sources, runs the unit tests, builds the site with the harness's
build checks, runs the browser and preview gates on every push to `main` that touches the site or a file it
reads, and deploys `site/dist/` to GitHub Pages (the repository's Pages source must be "GitHub Actions"). A pull
request to `main` that touches the same files runs the same checks, without upload or deploy.
