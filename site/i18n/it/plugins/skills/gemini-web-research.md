---
source: "skills/gemini-web-research/README.md"
sourceHash: "e9a454438b472be9"
summary: "Delega la ricerca web a worker Gemini in parallelo tramite la CLI agy e restituisce una risposta in cui ogni fatto è stato verificato sulle pagine lette dai worker."
---

# gemini-web-research

`gemini-web-research` delega la ricerca web approfondita a worker Gemini in parallelo tramite la CLI `agy`. Ogni worker esegue ricerche, legge le pagine e supporta ogni affermazione con una citazione testuale. Uno script verifica ogni citazione sulle pagine effettivamente lette dal worker e l'agente scrive la risposta usando le affermazioni che superano il controllo.

## Perché

Quando gli si chiede di fare una ricerca, un modello può citare una pagina che non ha mai aperto o riportare una citazione che non c'è. Con questa skill, un'affermazione vale come fatto solo quando la relativa citazione è presente in una pagina letta dal worker. Tutto il resto è segnalato come pista o riportato come non confermato, e la risposta indica chiaramente ciò che resta aperto.

## Installazione

```bash
npx skills add MrBogomips/skills --skill gemini-web-research
```

Il comando installa la stessa skill inclusa nel plugin `skills`, con il nome `gemini-web-research` anziché `skills:gemini-web-research`.

## Uso

Chiedi all'agente di fare una ricerca su un argomento con Gemini o `agy`, oppure richiama direttamente la skill. La skill non si attiva per le normali richieste di ricerca.

```text
/skills:gemini-web-research <what you want to know>
```

L'agente suddivide la richiesta in domande (una per worker) e adatta l'ampiezza della ricerca alla difficoltà. Un ciclo richiede dai 3 ai 6 minuti. Ottieni una sintesi che collega ogni fatto alla pagina di origine, insieme a un'indicazione chiara di ciò che resta non confermato.

## Requisiti

- Modello: classe Sonnet o superiore, effort medio o superiore; un modello meno capace non svolge il compito in modo adeguato.
- La CLI `agy` (Google Antigravity), installata e con accesso effettuato.
- Python 3.9 o versione successiva (solo libreria standard).
- Accesso alla rete.
- Per impostazione predefinita i worker usano `gemini-3.8-flash-high`; per cambiarlo, imposta `GEMINI_RESEARCH_MODEL` su un altro ID di `agy models`.

## Limiti

- La skill non è pensata per ricerche rapide o di tutti i giorni e si attiva solo quando nomini Gemini o `agy`.
- Se un server MCP configurato in `agy` non riesce a connettersi, blocca tutti i worker. La skill segnala il server e si interrompe, così puoi decidere se riparare `agy` o rimuovere quel server.
