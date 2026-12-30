---
source: "bogostudio/skills/gemini-web-research/README.md"
sourceHash: "d4ccf92faac50d52"
summary: "Delega la ricerca web a worker Gemini in parallelo tramite la CLI agy e restituisce una risposta con ogni fatto verificato sulle pagine lette dai worker."
---

# gemini-web-research

`gemini-web-research` delega la ricerca web approfondita a worker Gemini in parallelo tramite la CLI `agy`. Ogni worker fa ricerche, legge le pagine e documenta ogni affermazione con una citazione testuale. Uno script verifica poi ciascuna citazione sulle pagine effettivamente lette dal worker, e l'agente scrive la risposta usando le affermazioni che superano il controllo.

## Perché

Quando gli chiedi di fare una ricerca, un modello può citare una pagina che non ha mai aperto o riportare un passaggio che non c'è. Con questa skill, un'affermazione vale come fatto solo se la citazione corrispondente compare in una pagina letta dal worker. Tutto il resto viene segnalato come pista o riportato come non confermato, e la risposta chiarisce che cosa resta aperto.

## Come funziona

La ricerca non gira nel contesto del tuo agente né pesa sul suo consumo. Ogni richiesta avvia in parallelo diversi job `agy` indipendenti, di più per una domanda più difficile, e la verifica è affidata a uno script anziché al giudizio del modello. Le tue domande arrivano a Gemini tramite il tuo account agy e ne consumano la quota, non quella del tuo agente. Un ciclo richiede di solito dai 3 ai 6 minuti e può arrivare a 20, quindi l'agente lo esegue in background quando l'harness lo consente.

## Installazione

```bash
npx skills add MrBogomips/skills/bogostudio --skill gemini-web-research
```

Il comando installa la stessa skill inclusa nel plugin `bogostudio`, con il nome `gemini-web-research` anziché `bogostudio:gemini-web-research`.

## Uso

Chiedi all'agente di fare una ricerca su un argomento con Gemini o `agy`, oppure richiama direttamente la skill. Per le normali richieste di ricerca non si attiva.

```text
/bogostudio:gemini-web-research <what you want to know>
```

L'agente suddivide la richiesta in domande (una per worker) e adatta l'ampiezza della ricerca alla difficoltà. Un'esecuzione richiede dai 3 ai 6 minuti. Il risultato è una sintesi che collega ogni fatto alla pagina di origine e segnala con chiarezza ciò che resta non confermato.

## Requisiti

- Modello: classe Sonnet o superiore, effort medio o superiore; un modello di fascia inferiore non è all'altezza del compito.
- La CLI `agy` (Google Antigravity), installata e autenticata.
- Python 3.9 o successivo (solo libreria standard).
- Accesso alla rete.

## Configurazione

Una sola impostazione resta valida tra un'esecuzione e l'altra: la variabile d'ambiente `GEMINI_RESEARCH_MODEL` imposta il modello dei worker, per impostazione predefinita `gemini-4-hydrogen-high`. Usa uno degli ID di `agy models`.

## Limiti

- La skill non è pensata per ricerche rapide o di tutti i giorni e si attiva solo quando nomini Gemini o `agy`.
- I worker girano come agente `agy` personalizzato che non carica nessuna delle tue skill, plugin, regole o server MCP. Serve `agy` 1.3.4 o successivo; con una versione precedente il ciclo stampa `Isolation: off` e i worker caricano la tua configurazione di `agy`. Il prompt di sistema di `agy` e la cronologia della conversazione restano comunque.
- Se un server MCP configurato in `agy` non riesce a connettersi, blocca tutti i worker. La skill lo segnala e si interrompe, così puoi decidere se sistemare `agy` o rimuovere quel server.

## Skill correlate

- **Alternativa**: [`domain-research`](../../../skills/domain-research/README.md): quando un progetto impone una scelta e per ogni fatto servono la conseguenza e i vincoli dello strumento, senza Gemini.
- **Si combina con**: [`ghost-writer`](../ghost-writer/README.md): trasforma i fatti raccolti in un articolo o saggio da pubblicare a tuo nome.
- **Si combina con**: [`solution-shaping`](../../../skills/solution-shaping/README.md): usa i fatti raccolti in un progetto elaborato livello per livello.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../README.md#write-and-publish-an-article): raccogliere e verificare i fatti prima del brief.
