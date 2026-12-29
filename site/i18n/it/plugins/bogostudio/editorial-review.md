---
source: "bogostudio/skills/editorial-review/README.md"
sourceHash: "5f0b8e980d0c2cc9"
summary: "Fa rivedere il tuo testo o file a un secondo modello nel ruolo di editor, tramite agy, Claude Code o codex sulla tua macchina, adattando la revisione a scopo, pubblico e lingua e applicando le tue regole di scrittura."
---

# editorial-review

`editorial-review` affida la revisione di un testo a un secondo editor: un altro modello, avviato tramite agy, Claude Code o codex sulla tua macchina con il prompt di un editor anziché quello di un programmatore. Adatta la revisione allo scopo, al pubblico e alla lingua del testo, applica le regole di scrittura del progetto e restituisce il file rivisto insieme alle note e alle domande dell'editor.

## Perché

Il testo scritto da un agente porta con sé le abitudini del suo modello: aperture di repertorio, elenchi puntati dove servirebbe un ragionamento, parole gonfiate, calchi dall'inglese. Lo stesso agente che rilegge la propria bozza le ripete. Questa skill passa la revisione a un modello diverso, isolato dalla configurazione del tuo harness, e verifica che codice, link, segnaposto e frontmatter tornino invariati. Si attiva solo quando lo chiedi, perché il testo viene inviato al provider di quella CLI.

## Casi d'uso

### Rifinire un README scritto dal tuo agente

**Contesto:** il tuo agente di programmazione ha scritto `README.md` e l'`AGENTS.md` del progetto cita una guida di stile.

**Azione:** chiedi una revisione editoriale di `README.md`.

**Risultato:** `README.reviewed.md` accanto all'originale, con le modifiche dell'editor, le sue domande per te ed eventuali avvisi, per esempio quello per un editor della stessa famiglia di modelli di chi ha scritto il testo.

### Riscrivere in inglese un'e-mail in italiano

**Contesto:** hai scritto in italiano l'e-mail per un cliente e ti serve in inglese britannico.

**Azione:** chiedi una revisione editoriale che la consegni in inglese (Regno Unito).

**Risultato:** l'e-mail riscritta come un messaggio in inglese nativo, con un avviso per ogni cifra dell'originale che non vi compare.

## Come funziona

L'editor non è un subagente della tua sessione né il tuo agente in un altro ruolo. La skill avvia una CLI di agenti distinta installata sulla tua macchina, in uno spazio di lavoro vuoto e con gli strumenti negati, e sostituisce il prompt da programmatore di quella CLI con quello di un editor. Un modello istruito come editor, fuori dalle istruzioni e dagli strumenti del tuo progetto, legge il testo come farebbe un lettore, non come lo ha letto chi lo ha scritto.

Per te, l'isolamento arriva solo fin dove ciascuna CLI lo consente: ciò che passa comunque viene segnalato con un avviso a ogni esecuzione (vedi [Limiti](#limitations)). L'esecuzione consuma la quota dell'account associato alla CLI che scegli.

## Installazione

```bash
npx skills add MrBogomips/skills/bogostudio --skill editorial-review
```

Questo comando installa la stessa skill inclusa nel plugin `bogostudio`, con il nome `editorial-review` invece di `bogostudio:editorial-review`.

## Uso

Chiedi al tuo agente una revisione editoriale o un secondo editor, oppure esegui `/bogostudio:editorial-review [purpose] <text-or-file>` in Claude Code con il plugin. L'agente stabilisce il brief, raccoglie le tue regole di scrittura ed esegue lo script incluso, per esempio:

```bash
python3 <skill-dir>/scripts/editorial_review.py -i README.md -o README.reviewed.md --purpose technical-doc --rules docs/style-guide.md
```

Aggiungi `--print-prompt` per leggere il comando e l'intero prompt dell'editor senza eseguire nulla. Tutte le opzioni di un'esecuzione sono in [Opzioni](#options).

## Input e output

- Input: un file (`-i`), un testo (`-t`) o stdin; le regole di scrittura con `--rules` (ripetibile) e `--glossary`.
- Output: il file indicato con `-o`, mai l'originale; senza `-o` la revisione è nel risultato JSON. `--notes` scrive le note anche in un file.
- stdout: un oggetto JSON con harness, modello, brief, note dell'editor, controlli e avvisi.
- Codice di uscita 4 quando il contenuto protetto è cambiato o la risposta non è attendibile: la revisione resta in `<output>.unchecked`.

## Requisiti

- Modello: classe Sonnet o superiore per l'agente che esegue la skill.
- Python 3.9 o successivo (solo libreria standard).
- Uno tra agy 1.3.4 o successivo, Claude Code o codex, installato e con accesso effettuato; ogni esecuzione consuma la quota di quell'account.

## Configurazione

Le impostazioni sono salvate in due file JSON, che si cambiano solo tramite lo script e mai a mano:

- File utente: `~/.config/editorial-review/config.json` (sotto `$XDG_CONFIG_HOME` se è impostata, oppure il percorso indicato in `EDITORIAL_REVIEW_CONFIG`).
- File di progetto: il `.editorial-review.json` più vicino, cercato dalla directory di lavoro risalendo fino alla root git. Viene scritto nella root git, oppure nella directory di lavoro fuori da un repository: puoi farne il commit o no, come preferisci.

```bash
python3 <skill-dir>/scripts/editorial_review.py config                                   # values, origins, file paths
python3 <skill-dir>/scripts/editorial_review.py config set harness claude                 # user file
python3 <skill-dir>/scripts/editorial_review.py config set agy_model gemini-4-argon-high --project
python3 <skill-dir>/scripts/editorial_review.py config unset harness --project
```

Ordine di risoluzione, dalla priorità più alta: un flag dell'esecuzione, `EDITORIAL_REVIEW_HARNESS` (solo per l'harness), il file di progetto, il file utente, il valore predefinito.

| Impostazione | Predefinito | Cosa cambia |
|---|---|---|
| `harness` | `agy` | La CLI che esegue l'editor: `agy`, `claude` o `codex`. Non cambia mai in automatico. |
| `agy_model`, `agy_effort` | `gemini-4-neon-high`, `high` | ID del modello agy (da `agy models`; un suffisso da `-low` a `-max` imposta l'effort) ed effort. |
| `claude_model`, `claude_effort` | `opus`, `high` | Alias o ID del modello di Claude Code, ed effort. |
| `codex_model`, `codex_effort` | `default`, `high` | `default` lascia la scelta del modello a codex; effort. |
| `codex_user_config` | `ignore` | `keep` carica la tua configurazione di codex: l'instradamento verso il provider, ma anche i suoi server MCP e i suoi hook. |
| `timeout` | `900` | Secondi concessi a una revisione. |

## Limiti

- L'isolamento è parziale e viene segnalato con avvisi: codex carica il tuo `AGENTS.md` utente, Claude Code passa l'e-mail del tuo account, agy conserva la conversazione nella propria cronologia.
- L'harness non cambia mai in automatico e un'esecuzione fallita non viene ritentata con un altro.
- I testi oltre i 150.000 caratteri vengono rifiutati: dividili per sezione. Con agy, inoltre, il prompt dell'editor e il testo insieme devono restare sotto i 120.000 byte; Claude Code e codex non hanno questo limite.
- Le note linguistiche sono disponibili per italiano e inglese; il rilevamento della lingua copre solo queste due.
- I controlli intercettano codice, link e segnaposto modificati, non una frase eliminata: leggi le note dell'editor e il tuo diff.

## Opzioni

Opzioni di una singola esecuzione di `scripts/editorial_review.py`. Senza flag, l'esecuzione usa l'impostazione o il valore predefinito indicato.

| Opzione | Predefinito | Cosa fa |
|---|---|---|
| `-t <text>`, `-i <file>` | stdin | Il testo, o il file, da rivedere. |
| `-o <file>` | nel risultato JSON | Dove scrivere la revisione; mai l'originale. |
| `--notes <file>` | nessuno | Scrive anche le note dell'editor in questo file Markdown. |
| `--purpose <purpose>` | `auto` (lo individua l'editor) | `technical-doc`, `marketing`, `email`, `business`, `essay`, `blog`, `creative` o testo libero. |
| `--domain <field>`, `--domain-notes <file>` | nessuno | L'argomento del testo e un breve file con i suoi termini e le sue convenzioni fisse. |
| `--audience <readers>` | nessuno | Chi legge il testo, in poche parole. |
| `--language <language>` | rilevata (solo italiano e inglese) | La lingua del testo. |
| `--target-language <language>` | la lingua di origine | Consegna la revisione in un'altra lingua: una revisione, non una traduzione fedele. |
| `--brief <instruction>` | nessuno | Un'istruzione speciale per questa esecuzione; ripetibile. |
| `--allow-cuts` | disattivata | Permette a un'istruzione speciale di eliminare contenuto. |
| `--rules <file>` | nessuno | Le tue regole di scrittura (guida di stile, norme redazionali); ripetibile, i file successivi prevalgono. |
| `--glossary <file>` | nessuno | Termini che l'editor deve mantenere. |
| `--writer claude\|gemini\|gpt\|human\|unknown` | `unknown` | La famiglia di modelli che ha scritto il testo, per l'avviso sulla stessa famiglia. |
| `--harness`, `--model`, `--effort`, `--timeout` | le impostazioni | Sostituiscono harness, modello, effort o timeout per questa esecuzione. |
| `--allow-degraded` | disattivata | agy precedente a 1.3.4: invia il prompt dell'editor nel messaggio dell'utente, con un isolamento più debole. |
| `--print-prompt` | disattivata | Stampa il comando e il prompt; non esegue nulla. |

## Skill correlate

- **Alternativa**: [`gemini-translate`](../gemini-translate/README.md): quando serve una traduzione fedele dello stesso testo, non una revisione.
- **Si combina con**: [`ghost-writer`](../ghost-writer/README.md): per far rivedere da un secondo modello la bozza prodotta in una sessione di ghost-writer.
- **Si combina con**: [`voice-write`](../../../personal-voice/skills/voice-write/README.md): per far rivedere un testo scritto con la tua voce da un modello con abitudini diverse.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../README.md#write-and-publish-an-article): rivedere la bozza e, in seguito, la traduzione.
