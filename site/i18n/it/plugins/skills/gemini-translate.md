---
source: "skills/gemini-translate/README.md"
sourceHash: "49fb878d60d52f01"
summary: "Traduce testo e file Markdown con Google Gemini in qualsiasi lingua e nel registro scelto, mantenendo intatti codice, link e segnaposto."
---

# gemini-translate

`gemini-translate` traduce testo e file Markdown tramite l'API di Google Gemini nella lingua indicata, in un registro formale, professionale, tecnico o informale. Rileva la lingua di origine, lascia inalterati codice, URL e segnaposto e punta a una resa naturale, come se il testo fosse stato scritto direttamente nella lingua di destinazione. Usa la tua chiave API.

## Perché

Le traduzioni prodotte da un agente generico spesso tradiscono l'origine del testo: sintassi ricalcata, espressioni idiomatiche tradotte alla lettera e forme allocutive incoerenti. Questa skill delega il lavoro a Gemini, che si colloca tra i modelli migliori nelle valutazioni indipendenti sulla traduzione automatica. Invia un brief di traduzione con profili di registro e note specifiche per lingua, e verifica poi automaticamente che codice, link, segnaposto, intestazioni e tabelle siano rimasti invariati. Poiché ogni chiamata viene addebitata sulla tua chiave, la skill viene eseguita solo quando chiedi una traduzione con Gemini.

## Installazione

```bash
npx skills add MrBogomips/skills --skill gemini-translate
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `gemini-translate` invece di `skills:gemini-translate`.

## Uso

Imposta `GEMINI_API_KEY`, poi chiedi all'agente di tradurre con Gemini, indicando la lingua di destinazione e, facoltativamente, un registro (`/skills:gemini-translate` in Claude Code con il plugin). L'agente esegue lo script incluso nella cartella della skill:

```bash
python3 scripts/gemini_translate.py --to it --register technical -i README.md -o README.it.md
```

Se ometti `--register`, Gemini deduce il registro e lo script lo riporta. Altre opzioni:

- `--glossary`: impone l'uso della tua terminologia.
- `--review`: aggiunge un passaggio di revisione al doppio del costo.
- `--print-prompt`: mostra la richiesta senza effettuare la chiamata.

Consulta [SKILL.md](SKILL.md) per tutte le opzioni.

## Input e output

- L'input proviene da `-t` (testo), `-i` (file) o stdin.
- L'output viene scritto nel file indicato con `-o`, oppure su stdout se `-o` viene omesso.
- La lingua di origine e il registro rilevati vengono inviati a stderr.
- Se codice, URL, segnaposto, tag, intestazioni o righe delle tabelle differiscono dall'originale, non viene scritto nulla in `-o`: la traduzione viene invece salvata in `<output>.unchecked` e vengono elencate le differenze.

## Requisiti

- Una chiave API di Gemini impostata in `GEMINI_API_KEY` o `GOOGLE_API_KEY`.
- Python 3.9 o versione successiva (solo libreria standard) e accesso alla rete.
- Il modello predefinito è `gemini-4-carbon`; passa `--model <id>` o imposta `GEMINI_TRANSLATE_MODEL` per usarne un altro.

## Limiti

- Ogni chiamata è a pagamento: i file lunghi vengono suddivisi in blocchi di circa 24.000 caratteri (una chiamata per blocco) e `--review` raddoppia il numero di chiamate.
- Note linguistiche dettagliate sono incluse solo per l'italiano; per le altre lingue si applicano le regole generali e i profili di registro. Aggiungi un file in `references/languages/` per coprire un'altra lingua.
- Il controllo strutturale può segnalare modifiche legittime, come un prezzo `$1` scritto nella forma `1 $`.
