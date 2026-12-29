---
source: "README.md"
sourceHash: "3e69687c04fdd1c5"
---

## Skill e plugin

Questo repository contiene due tipi di componenti:

- **Skill**, in `skills/`. Installale tutte insieme con il plugin `bogoskills` per Claude Code, oppure scegli quelle che ti interessano con la CLI `skills`. Ogni skill funziona in autonomia su qualsiasi agente, tranne le quattro [skill per creare skill](#authoring-skills), disponibili solo tramite il plugin perché si appoggiano ai suoi script, al regolamento di scrittura e agli agenti revisori.
- **Altri tre plugin per Claude Code**, `bogostudio/`, `kaizen/` e `personal-voice/`, che puoi attivare e disattivare separatamente. Un plugin può includere altri elementi oltre alle skill (hook, agenti, impostazioni) e si installa in blocco. Il README di ciascun plugin indica se puoi installare le sue skill anche singolarmente con la CLI `skills` e quali funzionalità si perdono in quel caso.

Tutti i plugin sono disponibili sul marketplace `mrbogomips`, che raccoglie i miei plugin provenienti da diversi repository.

## Installazione

### Qualsiasi agente, con la CLI `skills`

La CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o versioni successive) installa le skill su Claude Code, Codex, Cursor, OpenCode e molti altri agenti:

```bash
npx skills add MrBogomips/skills                       # choose skills and agents interactively
npx skills add MrBogomips/skills --list                # list the available skills
npx skills add MrBogomips/skills --skill <name> -g     # one skill, for all your projects
```

Questi comandi valgono per le skill in `skills/` che funzionano in autonomia. Se il README di un plugin indica che le sue skill funzionano anche da sole, installale dalla directory del plugin: `npx skills add MrBogomips/skills/<plugin>`.

### Claude Code, come plugin

Tutte le skill in `skills/` formano un unico plugin, `bogoskills`, disponibile sul marketplace `mrbogomips`:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

Richiama le skill con `/bogoskills:<name>` (ad esempio `/bogoskills:done`). Per installare solo alcune skill, usa la CLI `skills` descritta sopra, che funziona anche con Claude Code.

Fino alla versione 4 il plugin si chiamava `skills`, mentre le skill per creare skill erano un plugin a parte, `skill-maker`. Il marketplace reindirizza entrambi i vecchi nomi a `bogoskills`, quindi Claude Code migra automaticamente le installazioni esistenti al primo aggiornamento del marketplace. Le skill mantengono il proprio nome e cambia solo il prefisso: `/skills:done` diventa `/bogoskills:done` e `/skill-maker:skill-check` diventa `/bogoskills:skill-check`.

**Nella versione 5.0.0 cinque skill sono state spostate in un altro plugin**: `ghost-writer`, `editorial-review`, `gemini-translate`, `gemini-web-research` e `image-gen` ora si trovano in [`bogostudio`](bogostudio/README.md). L'aggiornamento da `skills` non le include: per riaverle installa `bogostudio` e richiamale con `/bogostudio:<name>`:

```text
/plugin install bogostudio@mrbogomips
```

## Plugin

| Plugin | Cosa fa | Skill installabili singolarmente? |
|---|---|---|
| [`bogostudio`](bogostudio/README.md) | Testi, ricerche e immagini, principalmente tramite altri modelli e CLI di agenti: testi brevi scritti con il metodo di un ghostwriter (`ghost-writer`), revisione da parte di un secondo editor (`editorial-review`), traduzione (`gemini-translate`), ricerca sul web con verifica di ogni dato sulla pagina di origine (`gemini-web-research`) e immagini (`image-gen`). | **Sì**: `npx skills add MrBogomips/skills/bogostudio`, senza perdere alcuna funzionalità. |
| [`kaizen`](kaizen/README.md) | Retrospettiva di sessione: collega errori, rilavorazioni e ambiguità alle skill, alle regole, a `CLAUDE.md`, alla memoria, agli hook e alle impostazioni che li hanno causati, e applica solo le correzioni verificate che autorizzi. Un hook di Stop la propone quando una sessione presenta intoppi. | **Sì, con limitazioni**: `npx skills add MrBogomips/skills/kaizen` installa la skill `kaizen`; richiamala con `/kaizen`. L'hook di Stop non la propone e la revisione usa un subagente generico. |
| [`personal-voice`](personal-voice/README.md) | Scrive documenti, email e messaggi con il tuo tono e il tuo lessico (`voice-write`), impara dalle tue revisioni e dai tuoi testi (`voice-learn`) e aggiorna il profilo con l'approvazione di ogni singola voce (`voice-maintain`). | **No**: solo come plugin. Le skill condividono il formato di archiviazione e l'impostazione `store_dir` del plugin. |

Installa un plugin dal marketplace `mrbogomips`:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install <plugin>@mrbogomips
```

Richiama le skill di un plugin con `/<plugin>:<skill>` (ad esempio `/personal-voice:voice-write`).
