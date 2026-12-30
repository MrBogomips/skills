---
source: "README.md"
sourceHash: "5ccd86b6702b255c"
---

## Skill e plugin

Questo repository contiene quattro plugin per Claude Code, che si installano e si attivano separatamente:

- **`bogoskills`** (le skill in `skills/`): come un lavoro passa dal progetto al piano, all'esecuzione e alla chiusura; che cosa tiene in ordine sessioni, decisioni e file di istruzioni; le [skill per creare skill](#authoring-skills). Aggiunge anche ciò che una skill da sola non può offrire: una guida con i lavori aperti, mostrata all'avvio di ogni sessione, e agenti revisori in sola lettura.
- **`bogostudio`**: testi, ricerche e immagini, principalmente tramite altri modelli.
- **`kaizen`** e **`personal-voice`**: retrospettive di sessione e testi con la tua voce.

Con un altro agente, o per scegliere una skill alla volta, usa la CLI `skills`: ogni skill in `skills/` funziona da sola, senza la guida e gli agenti del plugin. Fanno eccezione le quattro skill per creare skill: sono disponibili solo con il plugin, perché ne usano gli script, il regolamento di scrittura e gli agenti revisori. Il README di ciascuno degli altri plugin indica se le sue skill si possono installare anche singolarmente e che cosa si perde in quel caso.

Tutti i plugin sono disponibili sul marketplace `mrbogomips`, che raccoglie i miei plugin da diversi repository.

## Installazione

### Claude Code, come plugin

Aggiungi il marketplace una volta sola, poi installa `bogoskills`, che include tutte le skill in `skills/`, la guida mostrata all'avvio di ogni sessione e gli agenti revisori:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

Richiama le skill con `/bogoskills:<name>` (ad esempio `/bogoskills:done`). Gli altri plugin si installano allo stesso modo, con `/plugin install <plugin>@mrbogomips`: vedi [Plugin](#plugins).

Fino alla versione 4 il plugin si chiamava `skills`, mentre le skill per creare skill erano un plugin a parte, `skill-maker`. Il marketplace reindirizza entrambi i vecchi nomi a `bogoskills`, quindi Claude Code migra automaticamente le installazioni esistenti al primo aggiornamento del marketplace. Le skill mantengono il proprio nome e cambia solo il prefisso: `/skills:done` diventa `/bogoskills:done` e `/skill-maker:skill-check` diventa `/bogoskills:skill-check`.

**Nella versione 5.0.0 cinque skill sono state spostate in un altro plugin**: `ghost-writer`, `editorial-review`, `gemini-translate`, `gemini-web-research` e `image-gen` ora si trovano in [`bogostudio`](bogostudio/README.md). L'aggiornamento da `skills` non le include: per riaverle, installa `bogostudio` e richiamale con `/bogostudio:<name>`:

```text
/plugin install bogostudio@mrbogomips
```

### Qualsiasi agente, con la CLI `skills`

La CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o versioni successive) installa le skill su Codex, Cursor, OpenCode e molti altri agenti, oltre che su Claude Code quando ne vuoi solo alcune:

```bash
npx skills add MrBogomips/skills                       # choose skills and agents interactively
npx skills add MrBogomips/skills --list                # list the available skills
npx skills add MrBogomips/skills --skill <name> -g     # one skill, for all your projects
```

Questi comandi installano solo le skill: niente guida all'avvio della sessione, niente agenti revisori e niente skill per creare skill. Se il README di un plugin indica che le sue skill funzionano anche da sole, installale dalla directory del plugin: `npx skills add MrBogomips/skills/<plugin>`.

## Plugin

| Plugin | Cosa fa | Skill installabili singolarmente? |
|---|---|---|
| [`bogostudio`](bogostudio/README.md) | Testi, ricerche e immagini, principalmente tramite altri modelli e CLI di agenti: testi brevi scritti con il metodo di un ghostwriter (`ghost-writer`), revisione da parte di un secondo editor (`editorial-review`), traduzione (`gemini-translate`), ricerca sul web con verifica di ogni dato sulla pagina di origine (`gemini-web-research`) e immagini (`image-gen`). | **Sì**: `npx skills add MrBogomips/skills/bogostudio`, senza perdere funzionalità. |
| [`kaizen`](kaizen/README.md) | Retrospettiva di sessione: collega errori, rilavorazioni e ambiguità alle skill, alle regole, a `CLAUDE.md`, alla memoria, agli hook e alle impostazioni che li hanno causati, e applica solo le correzioni verificate che autorizzi. Un hook di Stop la propone quando una sessione incontra intoppi. | **Sì, con limitazioni**: `npx skills add MrBogomips/skills/kaizen` installa la skill `kaizen`; richiamala con `/kaizen`. L'hook di Stop non la propone e la revisione usa un subagente generico. |
| [`personal-voice`](personal-voice/README.md) | Scrive documenti, email e messaggi con il tuo tono e il tuo lessico (`voice-write`), impara dalle tue revisioni e dai tuoi testi (`voice-learn`) e aggiorna il profilo con l'approvazione di ogni singola voce (`voice-maintain`). | **No**: solo come plugin. Le skill condividono il formato di archiviazione e l'impostazione `store_dir` del plugin. |

Installa un plugin dal marketplace `mrbogomips`:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install <plugin>@mrbogomips
```

Richiama le skill di un plugin con `/<plugin>:<skill>` (ad esempio `/personal-voice:voice-write`).
