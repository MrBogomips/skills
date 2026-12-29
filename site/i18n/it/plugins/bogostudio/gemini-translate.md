---
source: "bogostudio/skills/gemini-translate/README.md"
sourceHash: "92b077fd5911aac6"
summary: "Traduce testo e file Markdown con Google Gemini in qualsiasi lingua e nel registro scelto, lasciando intatti codice, link e segnaposto."
---

# gemini-translate

`gemini-translate` traduce testo e file Markdown con l'API di Google Gemini nella lingua indicata, in registro formale, professionale, tecnico o informale. Rileva la lingua di origine, lascia inalterati codice, URL e segnaposto e punta a una resa naturale, come se il testo fosse stato scritto direttamente nella lingua di destinazione. Usa la tua chiave API.

## Perché

Le traduzioni prodotte da un agente generico tradiscono spesso l'origine del testo: sintassi ricalcata, espressioni idiomatiche tradotte alla lettera e forme allocutive incoerenti. Questa skill delega il lavoro a Gemini, tra i modelli migliori nelle valutazioni indipendenti sulla traduzione automatica. Invia un brief di traduzione con profili di registro e note specifiche per ogni lingua, poi verifica automaticamente che codice, link, segnaposto, intestazioni e tabelle siano rimasti invariati. Poiché ogni chiamata è addebitata sulla tua chiave, la skill si attiva solo quando chiedi una traduzione con Gemini.

## Installazione

```bash
npx skills add MrBogomips/skills/bogostudio --skill gemini-translate
```

Questo comando installa la stessa skill inclusa nel plugin `bogostudio`, con il nome `gemini-translate` invece di `bogostudio:gemini-translate`.

## Uso

Imposta `GEMINI_API_KEY`, poi chiedi all'agente di tradurre con Gemini indicando la lingua di destinazione e un eventuale registro (`/bogostudio:gemini-translate` in Claude Code con il plugin). L'agente esegue lo script incluso nella cartella della skill:

```bash
python3 scripts/gemini_translate.py --to it --register technical -i README.md -o README.it.md
```

Se ometti `--register`, Gemini deduce il registro e lo script lo mostra. `--print-prompt` mostra la richiesta senza inviare la chiamata. Tutte le opzioni, con i rispettivi valori predefiniti, sono in [Opzioni](#options).

## Input e output

- L'input arriva da `-t` (testo), `-i` (file) o stdin.
- Lo script scrive l'output nel file indicato con `-o`, oppure su stdout se ometti `-o`.
- La lingua di origine e il registro rilevati vanno su stderr.
- Se codice, URL, segnaposto, tag, intestazioni o righe delle tabelle differiscono dall'originale, lo script non scrive nulla in `-o`: salva la traduzione in `<output>.unchecked` ed elenca le differenze.

## Requisiti

- Una chiave API di Gemini impostata in `GEMINI_API_KEY` o `GOOGLE_API_KEY` (lette in quest'ordine).
- Python 3.9 o successivo (solo libreria standard) e accesso alla rete.

## Configurazione

Una sola impostazione resta valida tra un'esecuzione e l'altra: la variabile d'ambiente `GEMINI_TRANSLATE_MODEL` imposta il modello Gemini, per impostazione predefinita `gemini-4-carbon`. `--model <id>` la sostituisce per una singola esecuzione.

## Limiti

- Ogni chiamata è a pagamento: i file lunghi sono divisi in blocchi di circa 24.000 caratteri (una chiamata per blocco) e `--review` raddoppia il numero di chiamate.
- Sono incluse note linguistiche dettagliate solo per l'italiano; per le altre lingue si applicano le regole generali e i profili di registro. Per coprire un'altra lingua, aggiungi un file in `references/languages/`.
- Il controllo strutturale può segnalare modifiche legittime, come un prezzo `$1` trasformato in `1 $`.

## Opzioni

Opzioni di `scripts/gemini_translate.py`:

| Opzione | Predefinito | Cosa fa |
|---|---|---|
| `--to <language>` | obbligatoria | Lingua di destinazione: un codice (`it`, `pt-BR`) o un nome (`Japanese`). |
| `--register formal\|professional\|technical\|informal` | dedotto dal testo di origine | Registro della traduzione. |
| `-t <text>`, `-i <file>` | stdin | Il testo, o il file, da tradurre. |
| `-o <file>` | stdout | Dove scrivere la traduzione. |
| `--glossary <file>` | nessuno | La tua terminologia, come elenco leggibile di termini `source → target`; prevale su tutto il resto. |
| `--review` | disattivata | Una seconda chiamata rivede ogni bozza: costo doppio. |
| `--model <id>` | `GEMINI_TRANSLATE_MODEL`, altrimenti `gemini-4-carbon` | Il modello Gemini. |
| `--thinking low\|medium\|high` | `medium` | Livello di ragionamento inviato al modello. |
| `--chunk-chars <n>` | `24000` | Un input più lungo viene diviso in corrispondenza delle intestazioni in parti di circa questa dimensione, una chiamata ciascuna. |
| `--timeout <seconds>` | `600` | Secondi concessi a ogni chiamata API. |
| `--print-prompt` | disattivata | Stampa la prima richiesta che verrebbe inviata, senza la chiave, e non fa alcuna chiamata. |

## Skill correlate

- **Alternativa**: [`editorial-review`](../editorial-review/README.md): quando il testo va anche rivisto per i lettori o riscritto nella lingua di arrivo da un secondo revisore.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../README.md#write-and-publish-an-article): tradurre il pezzo rivisto per i lettori di un'altra lingua.
