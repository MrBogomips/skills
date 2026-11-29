---
source: "skills/gemini-editorial-review/README.md"
sourceHash: "1c05a3ff10607542"
summary: "Revisiona file di testo e Markdown nella loro lingua con Google Gemini, tramite agy o l'API, eliminando le tracce della prosa generata automaticamente e applicando le tue regole di scrittura."
---

# gemini-editorial-review

`gemini-editorial-review` revisiona file di testo e Markdown nella loro lingua originale con Google Gemini 4 Neon, tramite la CLI `agy` locale o l'API di Gemini. Elimina le tracce della prosa generata automaticamente, applica le regole di scrittura definite in `AGENTS.md`, `CLAUDE.md` e nelle guide di stile citate e restituisce il testo rivisto insieme a un riepilogo delle modifiche.

## Perché

Un testo steso da un agente di coding si porta dietro le abitudini del suo system prompt: aperture e chiusure preconfezionate, elenchi puntati dove servirebbe un'argomentazione, aggettivi enfatici, calchi dall'inglese e lo stesso ritmo in ogni paragrafo. Chiedere allo stesso agente di rifinire la propria bozza non fa che riproporre quelle abitudini.

Questa skill affida la revisione a un modello diverso, insieme a note linguistiche e a un brief editoriale per ogni tipo di testo, per ottenere una prosa che un autore umano scrupoloso firmerebbe. Il brief vieta di inventare fatti e un controllo impedisce di scrivere il file di output se codice, URL o segnaposto sono cambiati. Parte solo su richiesta: `agy` usa la tua quota Antigravity, mentre l'API addebita i costi sulla tua chiave.

## Installazione

```bash
npx skills add MrBogomips/skills --skill gemini-editorial-review
```

Questo comando installa la stessa skill inclusa nel plugin `skills` e la registra come `gemini-editorial-review` anziché `skills:gemini-editorial-review`.

## Uso

Accedi ad `agy` oppure imposta `GEMINI_API_KEY`. Poi chiedi all'agente una revisione editoriale con Gemini o, se usi il plugin, esegui `/skills:gemini-editorial-review [technical|marketing|professional|essay|blog|creative] <text-or-file>` in Claude Code. Il profilo del testo è facoltativo; se non lo indichi, Gemini lo deduce automaticamente. La revisione di `guide.md` scrive `guide.reviewed.md` accanto all'originale e restituisce un riepilogo delle modifiche. L'agente raccoglie le tue regole di scrittura ed esegue lo script incluso, come in questo esempio:

```bash
python3 <skill-dir>/scripts/gemini_editorial_review.py --profile technical --rules docs/style-guide.md -i README.md -o README.reviewed.md
```

Passa `--via agy|api` per scegliere il backend in una singola esecuzione, oppure `--print-prompt` per ispezionare il prompt senza fare chiamate. Consulta [SKILL.md](SKILL.md) per tutte le opzioni.

## Input e output

- Input: testo tramite `-t`, un file tramite `-i` oppure stdin. Passa le regole di scrittura con `--rules` (ripetibile) e i termini con `--glossary`.
- Output: il file indicato con `-o`, altrimenti stdout. Il file sorgente non viene mai sovrascritto.
- Stderr: la lingua, il profilo del testo e il riepilogo delle modifiche.
- Controllo di integrità: se blocchi di codice, codice inline, URL assoluti, segnaposto, tag HTML o frontmatter differiscono dal sorgente, lo script termina con stato 4 ed elenca le differenze. Con `-o`, scrive invece la revisione in `<output>.unchecked`; altrimenti la stampa comunque su stdout.

## Requisiti

- Modello: classe Sonnet o superiore; un modello meno capace non svolge bene questo compito.
- Python 3.9 o successivo (solo libreria standard).
- La CLI `agy` (installata e autenticata) oppure una chiave API di Gemini in `GEMINI_API_KEY` o `GOOGLE_API_KEY` per un progetto con credito o fatturazione abilitata.
- Modelli predefiniti: `gemini-4-neon-high` tramite agy e `gemini-4-neon` tramite l'API. Sostituiscili con `--model` o `GEMINI_EDITORIAL_MODEL`.

## Limiti

- Lo script elabora ogni documento in un'unica chiamata (ritenta una sola volta le chiamate API in caso di errore del server o timeout) e rifiuta i testi che superano i 150.000 caratteri; suddividi per capitolo i documenti più lunghi.
- La skill include note linguistiche dettagliate per italiano e inglese; per le altre lingue valgono le regole generali.
- Le istruzioni dicono a Gemini di lasciare invariati link relativi, ancore, percorsi e numeri, ma lo script non li verifica; inoltre intestazioni e tabelle possono essere riordinate o unite.

## Configurazione

Le impostazioni sono salvate in un file a livello utente e in un file di progetto facoltativo (`.gemini-editorial-review.json` nella radice del repository) e si aggiornano solo tramite lo script:

```bash
python3 <skill-dir>/scripts/gemini_editorial_review.py config set backend api
python3 <skill-dir>/scripts/gemini_editorial_review.py config
```

Per impostazione predefinita `backend` è `auto`: usa `agy` se è installato, altrimenti ripiega sull'API. Puoi anche configurare il timeout e un modello per ciascun backend. Il sottocomando `config` elenca tutte le impostazioni e la loro origine.