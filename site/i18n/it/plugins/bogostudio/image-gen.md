---
source: "bogostudio/skills/image-gen/README.md"
sourceHash: "bcdadf3844340be4"
summary: "Genera o modifica immagini raster e le salva nel percorso indicato, usando la CLI codex con la tua quota Codex oppure, quando lo chiedi, l'API Google Gemini con la tua chiave."
---

# image-gen

`image-gen` genera o modifica immagini raster (illustrazioni, foto, icone, mockup, concept di loghi e scontorni trasparenti) e le salva nel percorso indicato. Per impostazione predefinita usa lo strumento per le immagini integrato nella CLI `codex`, sulla quota del tuo accesso a Codex; su richiesta passa ai modelli per immagini di Google Gemini ("Nano Banana"), addebitati sulla tua chiave API.

## Perché

`codex exec` non offre un'opzione per salvare un'immagine in un percorso su disco, e una richiesta semplice restituisce spesso testo o un disegno realizzato con ImageMagick anziché un'immagine generata. Questa skill salva l'immagine generata nel percorso indicato, oppure segnala perché non ne è stata prodotta nessuna.

La spesa resta sotto il tuo controllo: la skill chiama l'API Gemini solo quando chiedi di usare Google, Gemini, Nano Banana o Imagen, oppure quando accetti di farlo dopo un errore di Codex. Non entra mai in loop, non richiede varianti extra per sicurezza e non ripiega mai sull'API di OpenAI.

## Installazione

```bash
npx skills add MrBogomips/skills/bogostudio --skill image-gen
```

Questo comando installa la stessa skill inclusa nel plugin `bogostudio`, con il nome `image-gen` anziché `bogostudio:image-gen`.

## Uso

Chiedi all'agente di generare un'immagine o di modificarne una esistente ("rendi il cielo viola"); nomina Google o Gemini per usare la tua chiave API anziché Codex. Con il plugin installato in Claude Code puoi anche invocare `/bogostudio:image-gen`. Dalla cartella della skill, l'agente esegue lo script incluso:

```bash
python3 scripts/image_gen.py -p "a lone red bicycle against a wet stone wall at dusk, cinematic photograph" -o bike.png
python3 scripts/image_gen.py --backend api -p "a lone red bicycle at dusk" -o bike.png
```

Entrambi i comandi salvano `bike.png` e ne stampano il percorso. Passa `--print-prompt` per vedere cosa verrebbe inviato, senza spendere nulla. Proporzioni, immagini di riferimento, modifiche, più varianti, dimensioni esatte in pixel e tutte le altre opzioni sono descritte in [Opzioni](#options).

## Input e output

- L'immagine viene salvata nel percorso passato a `-o`, con l'estensione del formato effettivo: un output PNG richiesto come `bike.jpg` diventa `bike.png`.
- Con più varianti (`-n 3`), i file prodotti sono `opt.png`, `opt-2.png` e `opt-3.png`.
- `--fit WxH` salva sempre un file PNG.

## Requisiti

- Python 3.9 o superiore: basta la libreria standard, mentre Pillow serve solo per `--fit`.
- Backend Codex (predefinito): la CLI `codex` nel `PATH`, autenticata tramite `codex login`.
- Backend API: accesso alla rete e una chiave API Gemini in `GEMINI_API_KEY` o `GOOGLE_API_KEY` (lette in quest'ordine), di solito su un progetto Google con fatturazione abilitata.

## Configurazione

Due variabili d'ambiente restano valide da un'esecuzione all'altra:

| Variabile | Predefinito | Cosa cambia |
|---|---|---|
| `CODEX_BIN` | `codex` | Il binario codex eseguito dal backend Codex. |
| `GOOGLE_IMAGE_MODEL` | `gemini-nano-banana-2.1` | Il modello Gemini per immagini del backend API; `--model <id>` lo sostituisce per una singola esecuzione. |

## Limiti

- Con Codex, il turno gira in una cartella vuota, senza l'`AGENTS.md` del progetto, i plugin, le app, gli hook e il comando notify, dove codex lo consente (un avviso segnala quando `codex features list` non è leggibile e plugin, app e hook restano attivi). Il tuo `~/.codex/config.toml` continua ad applicarsi, quindi l'instradamento verso il provider resta valido, e `~/.codex/AGENTS.md` e le skill in `~/.agents/skills` raggiungono comunque il modello.
- Ogni modifica genera una nuova immagine anziché intervenire sui singoli pixel, quindi inquadratura e dettagli cambiano a ogni passaggio.
- Con Codex, `--aspect` è un semplice suggerimento; l'API rifiuta invece le proporzioni non ammesse dal modello. Solo `--fit` garantisce dimensioni esatte, tramite padding o ritaglio.
- Con l'API ogni variante è una chiamata separata a pagamento (`-n 3` corrisponde a tre chiamate, massimo 8). Con Codex il modello può restituire meno varianti di quelle richieste.
- I modelli a volte sbagliano il testo, il numero di elementi o i dettagli richiesti. Controlla il risultato.

## Opzioni

Opzioni di `scripts/image_gen.py`:

| Opzione | Predefinito | Cosa fa |
|---|---|---|
| `-p <prompt>`, `--prompt-file <file>` | obbligatoria, una delle due | Cosa generare, oppure la modifica da apportare con `--edit`. |
| `-o <file>` | obbligatoria | Dove salvare l'immagine. |
| `--backend codex\|api` | `codex` | La quota del tuo accesso a Codex, oppure l'API Gemini addebitata sulla tua chiave. |
| `--edit <image>` | nessuno | L'immagine da modificare; tutto il resto viene mantenuto. |
| `-r <image>` | nessuno | Un'immagine di riferimento da allegare; ripetibile. |
| `--aspect <ratio>` | nessuno | Proporzioni come `16:9`, `9:16`, `1:1`: un suggerimento con codex, l'impostazione nativa dell'API con api. |
| `-n <count>` | `1` | Numero di immagini; quelle in più vengono salvate come `<name>-2.png` e così via; con api, una chiamata a pagamento ciascuna, massimo 8. |
| `--fit <W>x<H>` | nessuno | Forza il file salvato esattamente a quella dimensione, in PNG; richiede Pillow. |
| `--fit-mode pad\|crop` | `pad` | Come `--fit` adatta le proporzioni: bande nere o ritaglio centrale. |
| `--model <id>` | `GOOGLE_IMAGE_MODEL`, altrimenti `gemini-nano-banana-2.1` | Solo api: il modello Gemini. |
| `--timeout <seconds>` | `900` per codex, `300` per ogni chiamata API | Secondi di attesa. |
| `--print-prompt` | disattivato | Stampa il prompt (codex) o la richiesta senza la chiave (api) e non spende nulla. |

## Skill correlate

- **Si combina con**: [`ghost-writer`](../ghost-writer/README.md): guida la stesura del pezzo che illustri.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../README.md#write-and-publish-an-article): generare la copertina o le illustrazioni del pezzo.
