---
source: "README.md"
sourceHash: "e2024e55dfc91fd4"
---

## Skill e plugin

Questo repository contiene quattro plugin per Claude Code, che installi e attivi separatamente:

- **`bogoskills`**: le sue skill portano un lavoro dal design al piano, all'esecuzione e alla chiusura, e tengono in ordine sessioni, decisioni e file di istruzioni. Qui ci sono anche le skill per creare skill ([`skill-new`](plugins/bogoskills/skills/skill-new/README.md) e altre tre). Il plugin aggiunge ciò che una skill da sola non può portare con sé: una guida con i lavori aperti, mostrata all'avvio di una nuova sessione, e agenti revisori in sola lettura.
- **`bogostudio`**: testi, ricerche e immagini, per lo più tramite altri modelli.
- **`kaizen`** e **`personal-voice`**: retrospettive di sessione e testi con la tua voce.

Con un altro agente, o per scegliere una skill alla volta, usa la CLI `skills`: elenca tutte le skill dei quattro plugin che funzionano da sole. Sette sono disponibili solo con il loro plugin, perché ne usano i file: le quattro per creare skill e le tre di `personal-voice`. Il README di ciascun plugin indica che cosa si perde installandone le skill singolarmente.

Tutti i plugin sono disponibili sul marketplace `mrbogomips`, che raccoglie i miei plugin da diversi repository.

## Installazione

### Claude Code, come plugin

Aggiungi il marketplace una volta sola, poi installa `bogoskills`: tutte le sue skill, la guida mostrata all'avvio di una nuova sessione e gli agenti revisori.

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

Scrivi questi comandi in una sessione; in un terminale sono `claude plugin marketplace add …` e `claude plugin install …`.

Richiama le skill del plugin con `/bogoskills:<name>` (ad esempio `/bogoskills:done`). Gli altri plugin si installano allo stesso modo, con `/plugin install <plugin>@mrbogomips`: vedi [Plugin](#plugins).

La guida dice da quale skill partire ed elenca i lavori aperti. Compare quando una sessione inizia, viene azzerata o viene compattata, non quando ne riprendi una vecchia. Se riconosce un plugin attivo che mostra una guida propria, si riduce a una sola riga che lo dice, senza i lavori aperti. Per disattivare la guida in un progetto, inserisci la riga `Bogoskills guide: off` nel suo file `AGENTS.md` o `CLAUDE.md`.

La pagina di una skill può chiedere un modello di una certa classe. Dalla meno alla più capace, le classi sono Haiku, Sonnet, Opus e Fable; `/model` mostra quale modello usa la sessione e permette di cambiarlo.

Fino alla versione 4 il plugin si chiamava `skills`, mentre le skill per creare skill erano un plugin a parte, `skill-maker`. Il marketplace associa entrambi i vecchi nomi a `bogoskills`, quindi al successivo aggiornamento del marketplace Claude Code fa passare a `bogoskills` un'installazione esistente. Le skill mantengono il proprio nome e cambia solo il prefisso: `/skills:done` diventa `/bogoskills:done` e `/skill-maker:skill-check` diventa `/bogoskills:skill-check`.

**Nella versione 5.0.0 cinque skill sono passate a un altro plugin**: `ghost-writer`, `editorial-review`, `gemini-translate`, `gemini-web-research` e `image-gen` ora si trovano in [`bogostudio`](plugins/bogostudio/README.md). L'aggiornamento da `skills` non le porta con sé. Per riaverle, come `/bogostudio:<name>`, installa quel plugin:

```text
/plugin install bogostudio@mrbogomips
```

### Qualsiasi agente, con la CLI `skills`

La CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o successivo) installa le skill in Codex, Cursor, OpenCode e molti altri agenti, e anche in Claude Code quando ne vuoi solo alcune:

```bash
npx skills add MrBogomips/skills                       # choose skills and agents interactively
npx skills add MrBogomips/skills --list                # list the available skills
npx skills add MrBogomips/skills --skill <name> -g     # one skill, for all your projects
```

Questi comandi installano solo le skill: niente guida all'avvio della sessione, niente agenti revisori e nessuna delle skill che hanno bisogno del loro plugin. Per scegliere tra le skill di un solo plugin, indica la sua cartella: `npx skills add MrBogomips/skills/plugins/<plugin>`.

## Plugin

| Plugin | Cosa fa | Skill installabili singolarmente? |
|---|---|---|
| [`bogostudio`](plugins/bogostudio/README.md) | Testi, ricerche e immagini, per lo più tramite altri modelli e CLI di agenti: testi brevi scritti con il metodo di un ghostwriter (`ghost-writer`), revisione da parte di un secondo editor (`editorial-review`), traduzione (`gemini-translate`), ricerca sul web con ogni fatto verificato sulle pagine lette (`gemini-web-research`) e immagini (`image-gen`). | **Sì**: `npx skills add MrBogomips/skills/plugins/bogostudio`, senza perdere nulla. |
| [`kaizen`](plugins/kaizen/README.md) | Retrospettiva di sessione: collega errori, rilavorazioni e ambiguità di una sessione alle skill, alle regole, a `CLAUDE.md`, alla memoria, agli hook e alle impostazioni da cui nascono, e applica solo le correzioni riviste che autorizzi. Un hook di Stop la propone quando una sessione ha avuto intoppi. | **Sì, con limitazioni**: `npx skills add MrBogomips/skills --skill kaizen` installa la skill `kaizen`; avviala con `/kaizen`, come con il plugin. Manca la proposta dell'hook di Stop, e la revisione passa da un subagente generico. |
| [`personal-voice`](plugins/personal-voice/README.md) | Scrive documenti, email e messaggi con il tuo tono e il tuo lessico (`voice-write`), impara dalle tue revisioni e dai tuoi testi (`voice-learn`) e cura la manutenzione del profilo con la tua approvazione, elemento per elemento (`voice-maintain`). | **No**: solo come plugin. Le skill condividono il formato di archiviazione del plugin e la sua impostazione `store_dir`. |

Installa un plugin dal marketplace `mrbogomips`:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install <plugin>@mrbogomips
```

Richiama le skill di un plugin con `/<plugin>:<skill>` (ad esempio `/personal-voice:voice-write`). `kaizen` risponde sia a `/kaizen:kaizen` sia a `/kaizen`.
