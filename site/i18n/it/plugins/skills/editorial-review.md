---
source: "skills/editorial-review/README.md"
sourceHash: "28998bcc0a8601e3"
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

**Risultato:** l'e-mail riscritta come un messaggio in inglese nativo, con ogni data e ogni cifra controllata sull'originale.

## Installazione

```bash
npx skills add MrBogomips/skills --skill editorial-review
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `editorial-review` invece di `skills:editorial-review`.

## Uso

Chiedi al tuo agente una revisione editoriale o un secondo editor, oppure esegui `/skills:editorial-review [scopo] <testo-o-file>` in Claude Code con il plugin. L'agente stabilisce il brief, raccoglie le tue regole di scrittura ed esegue lo script incluso, per esempio:

```bash
python3 <skill-dir>/scripts/editorial_review.py -i README.md -o README.reviewed.md --purpose technical-doc --rules docs/style-guide.md
```

Aggiungi `--print-prompt` per leggere il comando e l'intero prompt dell'editor senza eseguire nulla.

## Input e output

- Input: un file (`-i`), un testo (`-t`) o stdin; le regole di scrittura con `--rules` (ripetibile) e `--glossary`.
- Output: il file indicato con `-o`, mai l'originale; senza `-o` la revisione è nel risultato JSON. `--notes` scrive le note anche in un file.
- stdout: un oggetto JSON con harness, modello, brief, note dell'editor, controlli e avvisi.
- Codice di uscita 4 quando il contenuto protetto è cambiato o la risposta non è attendibile: la revisione resta in `<output>.unchecked`.

## Requisiti

- Modello: classe Sonnet o superiore per l'agente che esegue la skill.
- Python 3.9 o successivo (solo libreria standard).
- Uno tra agy 1.3.4 o successivo, Claude Code o codex, installato e con accesso effettuato; ogni esecuzione consuma la quota di quell'account.

## Limiti

- L'isolamento è parziale e viene segnalato con avvisi: codex carica il tuo `AGENTS.md` utente, Claude Code passa l'e-mail del tuo account, agy conserva la conversazione nella propria cronologia.
- L'harness non cambia mai in automatico e un'esecuzione fallita non viene ritentata con un altro.
- I testi oltre i 150.000 caratteri vengono rifiutati: dividili per sezione.
- Le note linguistiche sono disponibili per italiano e inglese; il rilevamento della lingua copre solo queste due.
- I controlli intercettano codice, link e segnaposto modificati, non una frase eliminata: leggi le note dell'editor e il tuo diff.

## Configurazione

Le impostazioni stanno in un file utente e in un file di progetto facoltativo (`.editorial-review.json`) e si cambiano solo tramite lo script:

```bash
python3 <skill-dir>/scripts/editorial_review.py config set harness claude
python3 <skill-dir>/scripts/editorial_review.py config
```

L'harness predefinito è `agy` con `gemini-4-neon-high`; Claude Code usa `opus` e codex il proprio modello predefinito, tutti con impegno `high`. Il timeout è di 900 secondi.
