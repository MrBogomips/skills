---
source: "plugins/bogostudio/skills/gemini-web-research/README.md"
sourceHash: "74c5079993541eaf"
summary: "Delega la ricerca web a worker Gemini in parallelo tramite la CLI agy e restituisce una risposta in cui ogni fatto è stato verificato sulle pagine lette dai worker."
---

# gemini-web-research

`gemini-web-research` delega le ricerche web impegnative a worker Gemini in parallelo tramite la CLI `agy`. Ogni worker cerca, legge le pagine e sostiene ogni affermazione con una citazione testuale. Uno script verifica ciascuna citazione sulle pagine che il worker ha davvero letto, e il tuo agente scrive la risposta con le affermazioni che superano il controllo.

## Perché

Quando gli chiedi una ricerca, un modello può citare una pagina che non ha mai aperto o una frase che lì non c'è. Con questa skill un'affermazione vale come fatto solo se la sua citazione si trova in una pagina letta dal worker. Tutto il resto viene segnalato come pista o riportato come non confermato, e la risposta dice chiaramente che cosa resta aperto.

## Come funziona

La ricerca non gira nel contesto del tuo agente e non pesa sul suo consumo. Ogni richiesta avvia in parallelo più job `agy` indipendenti, il cui numero cresce con la difficoltà della domanda, e la verifica la fa uno script, non il giudizio del modello. Le tue domande vanno a Gemini tramite il tuo account agy e ne consumano la quota, non quella del tuo agente. Un giro richiede di solito da 3 a 6 minuti e può arrivare a 20, quindi il tuo agente lo esegue in background dove l'harness lo consente.

## Installazione

```bash
npx skills add MrBogomips/skills --skill gemini-web-research
```

Questo comando installa la stessa skill inclusa nel plugin `bogostudio`, con il nome `gemini-web-research` invece di `bogostudio:gemini-web-research`.

## Uso

Chiedi al tuo agente una ricerca su un argomento con Gemini o `agy`, oppure richiama direttamente la skill. Per le normali richieste di ricerca non si avvia.

```text
/bogostudio:gemini-web-research <what you want to know>
```

Il tuo agente divide la richiesta in domande (una per worker) e commisura la ricerca alla difficoltà. Un giro richiede da 3 a 6 minuti; una domanda difficile richiede due giri, e una lacuna può aggiungerne un altro. Ricevi una sintesi che collega ogni fatto alla pagina da cui viene e dice chiaramente che cosa resta non confermato.

## Input e output

Alla skill basta la tua domanda; dai tuoi file non le serve nulla. Non lascia file nel tuo progetto: la risposta, con un link per ogni fatto, è nella conversazione, e ciò che i worker hanno raccolto resta in una cartella temporanea del sistema.

## Requisiti

- Modello: classe Sonnet o superiore, effort medio o superiore; un modello meno capace non fa questo lavoro abbastanza bene.
- La CLI `agy` (Google Antigravity), installata e con l'accesso già fatto.
- Python 3.9 o successivo (solo libreria standard).
- Accesso alla rete.

## Configurazione

Una sola impostazione resta valida tra un'esecuzione e l'altra: la variabile d'ambiente `GEMINI_RESEARCH_MODEL`, che stabilisce il modello dei worker (valore predefinito: `gemini-4-hydrogen-high`). Usa uno degli ID di `agy models`.

## Limiti

- La skill non serve per le ricerche rapide o di tutti i giorni, e si avvia solo quando nomini Gemini o `agy`.
- I worker girano come agente `agy` personalizzato, che non carica le tue skill, i tuoi plugin, le tue regole né i tuoi server MCP. Per questo isolamento serve `agy` 1.3.4 o successivo; con una versione precedente il giro stampa `Isolation: off` e i worker caricano la tua configurazione di `agy`. Il prompt di sistema di `agy` e la sua cronologia della conversazione restano in entrambi i casi.
- Se un server MCP configurato in `agy` non riesce a connettersi, blocca tutti i worker. La skill indica il server e si ferma, così decidi tu se sistemare `agy` o togliere quel server.

## Skill correlate

- **Alternativa**: [`domain-research`](../../../bogoskills/skills/domain-research/README.md): quando nel design devi fare una scelta e di ogni fatto ti servono la conseguenza e i vincoli dello strumento, senza Gemini.
- **Si combina con**: [`ghost-writer`](../ghost-writer/README.md): trasforma i fatti raccolti in un articolo o in un saggio che pubblichi a tuo nome.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../../README.md#write-and-publish-an-article): raccogliere e verificare i fatti prima del brief.
