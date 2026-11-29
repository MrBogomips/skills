---
source: "README.md"
sourceHash: "4d61cac29085720c"
---

## Skill e plugin

Questo repository contiene due tipi di componenti:

- **Skill autonome**, in `skills/`. Ognuna funziona da sola in qualsiasi agente: installa quelle che desideri con la CLI `skills`, oppure installale tutte insieme come plugin `skills` di Claude Code.
- **Plugin di Claude Code**, ciascuno in una directory di primo livello (`kaizen/`, `personal-voice/`, `skill-maker/`). Un plugin può includere altri elementi oltre alle skill (hook, agenti, impostazioni) e si installa per intero. Il README di ogni plugin specifica se le relative skill possono essere installate anche singolarmente con la CLI `skills` e cosa si perde in questo modo.

Tutti i plugin sono disponibili sul marketplace `mrbogomips`, che raccoglie i miei plugin provenienti da diversi repository.

## Installazione

### Qualsiasi agente, con la CLI `skills`

La CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o versioni successive) installa le skill in Claude Code, Codex, Cursor, OpenCode e molti altri agenti:

```bash
npx skills add MrBogomips/skills                       # choose skills and agents interactively
npx skills add MrBogomips/skills --list                # list the available skills
npx skills add MrBogomips/skills --skill <name> -g     # one skill, for all your projects
```

Questi comandi riguardano le skill autonome in `skills/`. Quando il README di un plugin indica che le sue skill funzionano anche da sole, installale dalla directory del plugin: `npx skills add MrBogomips/skills/<plugin>`.

### Claude Code, come plugin

Tutte le skill autonome sono inoltre raccolte in un unico plugin `skills` disponibile sul marketplace `mrbogomips`:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install skills@mrbogomips
```

Il plugin installa tutte le skill autonome; invocale con `/skills:<name>` (ad esempio, `/skills:done`). Per installare solo alcune skill specifiche, usa la CLI `skills` illustrata sopra, che supporta anche Claude Code.

## Plugin

| Plugin | Cosa fa | Skill installabili da sole? |
|---|---|---|
| [`kaizen`](kaizen/README.md) | Retrospettiva della sessione: collega errori, rilavorazioni e ambiguità di una sessione alle skill, alle regole, a `CLAUDE.md`, alla memoria, agli hook e alle impostazioni che ne sono alla base, e applica solo le correzioni revisionate che autorizzi. Un hook Stop la propone quando una sessione presenta attrito. | **Sì, con limitazioni**: `npx skills add MrBogomips/skills/kaizen` installa la skill `kaizen`; eseguila con `/kaizen`. Non c'è la proposta dell'hook Stop e la revisione viene eseguita tramite un sottoagente generico. |
| [`personal-voice`](personal-voice/README.md) | Scrive documenti, email e messaggi con il tuo tono e lessico (`voice-write`), impara dalle tue revisioni e dai tuoi testi (`voice-learn`) e mantiene il profilo con approvazione per singolo elemento (`voice-maintain`). | **No**: solo come plugin. Le skill condividono il formato di archiviazione del plugin e la relativa impostazione `store_dir`. |
| [`skill-maker`](skill-maker/README.md) | Strumenti con un'impostazione definita per creare e mantenere skill e plugin di qualità in base a un unico regolamento di scrittura. `skill-new` stabilisce tramite prove se una nuova skill debba esistere e ne indirizza la scrittura; `skill-check` controlla una skill o un plugin e corregge solo i rilievi che approvi; `skill-audit` assegna a ogni skill di una raccolta un verdetto tra mantenere, migliorare, unire o ritirare; `skill-readme` verifica e redige README pubblici secondo un contratto prefissato. Ciascuno strumento è supportato da agenti revisori in sola lettura e da un validatore; skill-creator e plugin-dev di Anthropic sono strumenti complementari fortemente consigliati. | **No**: solo come plugin. Le skill eseguono gli script del plugin e avviano i suoi agenti revisori. |

Installa un plugin dal marketplace `mrbogomips`:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install <plugin>@mrbogomips
```

Invoca le skill di un plugin con `/<plugin>:<skill>` (ad esempio, `/personal-voice:voice-write`).
