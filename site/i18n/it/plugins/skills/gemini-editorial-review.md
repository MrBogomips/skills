---
source: "skills/gemini-editorial-review/README.md"
sourceHash: "1c05a3ff10607542"
summary: "Revisiona file di testo e Markdown nella loro lingua con Google Gemini, tramite agy o l'API, eliminando le tracce della prosa generata automaticamente e applicando le tue regole di scrittura."
---

# gemini-editorial-review

`gemini-editorial-review` revisiona file di testo e Markdown nella loro lingua originale usando Google Gemini 4 Neon tramite la CLI `agy` locale o l'API di Gemini. Elimina le tracce della prosa generata automaticamente, applica le regole di scrittura definite in `AGENTS.md`, `CLAUDE.md` e nelle guide di stile citate, e restituisce il testo rivisto con un riepilogo delle modifiche.

## Perché

Un testo steso da un agente di coding porta con sé le abitudini del suo system prompt: aperture e chiusure preconfezionate, elenchi puntati dove servirebbe un'argomentazione, aggettivi enfatici, calchi dall'inglese e lo stesso ritmo in ogni paragrafo. Chiedere allo stesso agente di rifinire la propria bozza non fa che riproporre quelle abitudini.

Questa skill invia la revisione a un modello diverso insieme a note linguistiche e a un brief editoriale per ogni tipo di testo, puntando a una prosa che un autore umano scrupoloso sottoscriverebbe. Il brief vieta di inventare fatti e un controllo impedisce la scrittura del file di output se codice, URL o segnaposto sono cambiati. Viene eseguita solo su richiesta: `agy` usa la tua quota Antigravity, mentre l'API addebita i costi sulla tua chiave.

## Installazione

```bash
npx skills add MrBogomips/skills --skill gemini-editorial-review
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, registrandola come `gemini-editorial-review` anziché `skills:gemini-editorial-review`.

## Uso

Accedi ad `agy` oppure imposta `GEMINI_API_KEY`. Poi chiedi all'agente una revisione editoriale con Gemini, oppure esegui `/skills:gemini-editorial-review [technical|marketing|professional|essay|blog|creative] <text-or-file>` in Claude Code se usi il plugin. Il profilo del testo è facoltativo; se omesso, Gemini lo deduce automaticamente. La revisione di `guide.md` scrive `guide.reviewed.md` accanto all'originale e restituisce un riepilogo delle modifiche. L'agente raccoglie le tue regole di scrittura ed esegue lo script incluso, come in questo esempio:

```bash
python3 <skill-dir>/scripts/gemini_editorial_review.py --profile technical --rules docs/style-guide.md -i README.md -o README.reviewed.md
```

Passa `--via agy|api` per scegliere il backend per una singola esecuzione, oppure `--print-prompt` per ispezionare il prompt senza effettuare chiamate. Consulta [SKILL.md](SKILL.md) per tutte le opzioni.

## Input e output

- Input: testo tramite `-t`, un file tramite `-i` oppure stdin. Passa le regole redazionali con `--rules` (ripetibile) e i termini con `--glossary`.
- Output: il file specificato con `-o`, oppure stdout se omesso. Il file sorgente non viene mai sovrascritto.
- Stderr: la lingua, il profilo del testo e il riepilogo delle modifiche.
- Controllo di integrità: se blocchi di codice, codice inline, URL assoluti, segnaposto, tag HTML o frontmatter differiscono dal sorgente, lo script termina con stato 4 ed elenca le differenze. Con `-o`, la revisione viene scritta invece in `<output>.unchecked`; altrimenti viene comunque stampata su stdout.

## Requisiti

- Modello: classe Sonnet o superiore; un modello meno capace non svolge questo compito in modo adeguato.
- Python 3.9 o successivo (solo libreria standard).
- La CLI `agy` (installata e con accesso effettuato) oppure una chiave API di Gemini in `GEMINI_API_KEY` o `GOOGLE_API_KEY` per un progetto con credito o fatturazione abilitata.
- Modelli predefiniti: `gemini-4-neon-high` tramite agy e `gemini-4-neon` tramite l'API. Sostituiscili con `--model` o `GEMINI_EDITORIAL_MODEL`.

## Limiti

- Ogni documento viene elaborato in un'unica chiamata (le chiamate API effettuano un nuovo tentativo in caso di errore del server o timeout). I testi che superano i 150.000 caratteri vengono rifiutati; suddividi i documenti più lunghi per capitolo.
- Sono incluse note linguistiche dettagliate per italiano e inglese; per le altre lingue valgono le regole generali.
- Gemini ha l'istruzione di preservare link relativi, ancore, percorsi e numeri, ma lo script non li verifica; anche intestazioni e tabelle possono essere riordinate o unite.

## Configurazione

Le impostazioni sono salvate in un file a livello utente e in un file di progetto facoltativo (`.gemini-editorial-review.json` nella radice del repository) e si aggiornano esclusivamente tramite lo script:

```bash
python3 <skill-dir>/scripts/gemini_editorial_review.py config set backend api
python3 <skill-dir>/scripts/gemini_editorial_review.py config
```

Per impostazione predefinita, `backend` è `auto`, che utilizza `agy` se installato e ripiega sull'API in caso contrario. Puoi inoltre configurare il timeout e un modello per ciascun backend. Il sottocomando `config` elenca tutte le impostazioni e la relativa origine.
