---
source: "plugins/bogostudio/skills/editorial-review/README.md"
sourceHash: "6a7f114c48e3533a"
summary: "Fa rivedere un testo o un file da un secondo modello nel ruolo di editor, tramite agy, Claude Code o codex sulla tua macchina; adatta la revisione a scopo, pubblico e lingua e applica le tue regole di scrittura."
---

# editorial-review

`editorial-review` fa rivedere un testo da un secondo editor: un altro modello, avviato tramite agy, Claude Code o codex sulla tua macchina con il prompt di un editor al posto di quello da programmatore. Adatta la revisione allo scopo, al pubblico e alla lingua del testo, applica le regole di scrittura del tuo progetto e restituisce il file rivisto con le note e le domande dell'editor.

## Perché

Il testo scritto da un agente porta con sé le abitudini del suo modello: aperture di repertorio, elenchi puntati dove servirebbe un ragionamento, parole gonfiate, calchi dall'inglese. Lo stesso agente, quando rifinisce la propria bozza, le ripete. Questa skill passa la revisione a un modello diverso, isolato dalla configurazione del tuo harness, e verifica che codice, link, segnaposto e frontmatter tornino invariati. Si avvia solo quando lo chiedi, perché il testo va al provider di quella CLI.

## Casi d'uso

### Rifinire un README scritto dal tuo agente

**Contesto:** il tuo agente di programmazione ha scritto `README.md` e l'`AGENTS.md` del progetto cita una guida di stile.

**Azione:** chiedi una revisione editoriale di `README.md`.

**Risultato:** `README.reviewed.md` accanto all'originale, con le modifiche dell'editor, le sue domande per te ed eventuali avvisi, per esempio se l'editor è della stessa famiglia di modelli di chi ha scritto il testo.

### Rivedere in inglese un'e-mail scritta in italiano

**Contesto:** hai scritto in italiano un'e-mail per un cliente e ti serve in inglese britannico.

**Azione:** chiedi una revisione editoriale che la consegni in inglese (Regno Unito).

**Risultato:** l'e-mail riscritta come la scriverebbe un madrelingua inglese, con un avviso per ogni cifra dell'originale che non vi compare.

## Come funziona

L'editor non è un subagente della tua sessione né il tuo agente in un altro ruolo. La skill avvia un'altra CLI di agenti installata sulla tua macchina, in uno spazio di lavoro vuoto e con l'accesso agli strumenti negato, e sostituisce il prompt da programmatore di quella CLI con quello di un editor. Un modello istruito come editor, senza le istruzioni e gli strumenti del tuo progetto, legge il testo come lo leggerebbe un lettore e non come lo ha letto chi lo ha scritto.

L'isolamento arriva solo fin dove ciascuna CLI lo consente: ciò che passa comunque ti viene segnalato la prima volta che la usi (vedi [Limiti](#limitations)). L'esecuzione consuma la quota dell'account della CLI che scegli.

## Installazione

```bash
npx skills add MrBogomips/skills --skill editorial-review
```

Questo comando installa la stessa skill inclusa nel plugin `bogostudio`, con il nome `editorial-review` invece di `bogostudio:editorial-review`.

## Uso

Chiedi al tuo agente una revisione editoriale o un secondo editor, oppure esegui `/bogostudio:editorial-review [purpose] <text-or-file>` in Claude Code con il plugin. L'agente definisce il brief, raccoglie le tue regole di scrittura ed esegue lo script incluso, per esempio:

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
- Uno tra agy 1.3.4 o successivo, Claude Code e codex, installato e con l'accesso già fatto; ogni esecuzione consuma la quota di quell'account.

## Configurazione

Le impostazioni sono salvate in due file JSON, che si cambiano solo tramite lo script e mai a mano:

- File utente: `~/.config/editorial-review/config.json` (sotto `$XDG_CONFIG_HOME` se è impostata, oppure il percorso indicato in `EDITORIAL_REVIEW_CONFIG`).
- File di progetto: il `.editorial-review.json` più vicino, cercato dalla cartella di lavoro risalendo fino alla root git. Un file nuovo viene creato nella root git, oppure nella cartella di lavoro se sei fuori da un repository: puoi farne il commit o no, come preferisci.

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
| `codex_model`, `codex_effort` | `default`, `high` | Modello di codex (`default` lascia la scelta a codex) ed effort. |
| `codex_user_config` | `ignore` | `keep` carica la tua configurazione di codex: l'instradamento verso il provider, ma anche i suoi server MCP e i suoi hook. |
| `timeout` | `900` | Secondi concessi a una revisione. |

## Limiti

- L'isolamento è parziale e viene segnalato con avvisi: codex carica il tuo `AGENTS.md` utente, Claude Code passa l'e-mail del tuo account, agy conserva la conversazione nella propria cronologia.
- Un editor della stessa famiglia di modelli di chi ha scritto il testo ne condivide le abitudini. L'esecuzione ti avvisa; con Claude Code il prompt indica anche quelle abitudini: aiuta, ma non sostituisce un modello diverso.
- L'harness non cambia mai in automatico e un'esecuzione fallita non viene ritentata con un altro.
- I testi oltre i 150.000 caratteri vengono rifiutati: dividili per sezione. Con agy il testo deve anche restare sotto i 120.000 byte circa (con `--allow-degraded` conta anche il prompt dell'editor); Claude Code e codex non hanno questo limite.
- Le note linguistiche sono disponibili per italiano e inglese; il rilevamento della lingua copre solo queste due.
- I controlli intercettano codice, link e segnaposto modificati, non una frase omessa: leggi le note dell'editor e il diff.

## Opzioni

Opzioni di una singola esecuzione di `scripts/editorial_review.py`. Senza flag, l'esecuzione usa l'impostazione o il valore predefinito indicato.

| Opzione | Predefinito | Cosa fa |
|---|---|---|
| `-t <text>`, `-i <file>` | stdin | Il testo, o il file, da rivedere. |
| `-o <file>` | nel risultato JSON | Dove scrivere la revisione; mai l'originale. |
| `--notes <file>` | nessuno | Scrive le note dell'editor anche in questo file Markdown. |
| `--purpose <purpose>` | `auto` (lo individua l'editor) | `technical-doc`, `marketing`, `email`, `business`, `essay`, `blog`, `creative` o testo libero. |
| `--domain <field>`, `--domain-notes <file>` | nessuno | L'argomento del testo e un breve file con i suoi termini e le sue convenzioni fisse. |
| `--audience <readers>` | nessuno | Chi legge il testo, in poche parole. |
| `--language <language>` | rilevata (solo italiano e inglese) | La lingua del testo. |
| `--target-language <language>` | la lingua di origine | Consegna la revisione in un'altra lingua: una revisione, non una traduzione fedele. |
| `--brief <instruction>` | nessuno | Un'istruzione speciale per questa esecuzione; ripetibile. |
| `--allow-cuts` | disattivata | Permette a un'istruzione speciale di eliminare contenuto. |
| `--rules <file>` | nessuno | Le regole di scrittura da applicare, compresa una guida di stile; ripetibile, i file successivi prevalgono. |
| `--glossary <file>` | nessuno | I termini che l'editor deve mantenere. |
| `--writer claude\|gemini\|gpt\|human\|unknown` | `unknown` | La famiglia di modelli che ha scritto il testo, per l'avviso sulla stessa famiglia. |
| `--harness`, `--model`, `--effort`, `--timeout` | le impostazioni | Sostituiscono harness, modello, effort o timeout per questa esecuzione. |
| `--allow-degraded` | disattivata | agy precedente a 1.3.4: invia il prompt dell'editor nel messaggio dell'utente, con un isolamento più debole. |
| `--print-prompt` | disattivata | Stampa il comando e il prompt; non esegue nulla. |

## Skill correlate

- **Alternativa**: [`gemini-translate`](../gemini-translate/README.md): quando vuoi una traduzione fedele dello stesso testo, non una revisione.
- **Si combina con**: [`ghost-writer`](../ghost-writer/README.md): fa rivedere da un secondo modello il pezzo steso in una sessione di `ghost-writer`.
- **Si combina con**: [`voice-write`](../../../personal-voice/skills/voice-write/README.md): fa rivedere da un modello con altre abitudini un testo scritto con la tua voce.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../../README.md#write-and-publish-an-article): rivedere la bozza e, più avanti, la traduzione.
