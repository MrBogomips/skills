---
source: "skills/README.md"
sourceHash: "4ce598f8cdf24a4a"
summary: "Skill di uso generale per agenti di coding: passaggio di consegne, pausa e chiusura della sessione, stress test dei piani, file AGENTS.md condivisi, ricerca web, traduzione, revisione editoriale e immagini."
---

# skills

Piccole skill per il lavoro quotidiano con gli agenti di coding. Permettono di mettere in pausa e chiudere una sessione, passare le consegne di un'attività a un'altra sessione o a un collega, mettere alla prova un piano e mantenere breve un unico file di istruzioni per tutti gli agenti, oltre a delegare ad altri strumenti la ricerca web, la traduzione, la revisione editoriale e la generazione di immagini. Ogni skill funziona da sola.

## Perché

Lavorare con gli agenti comporta gli stessi compiti in ogni progetto: passare le consegne di un'attività senza perdere il contesto, verificare con prove concrete che sia conclusa e mantenere `AGENTS.md` breve e condiviso tra gli strumenti. Ogni skill si occupa di uno di questi.

Queste skill seguono il formato [Agent Skills](https://agentskills.io) e non dipendono da un singolo harness né dalla configurazione dell'autore: la stessa skill funziona quindi in Claude Code, Codex, Cursor, OpenCode e negli altri agenti compatibili. Installa l'intera raccolta come plugin di Claude Code, oppure scegli le singole skill con la CLI `skills`.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`handoff`](handoff/README.md) | Scrive un prompt che permette a un'altra sessione o a un collega di proseguire un'attività, con una patch o uno zip per i file a cui non ha accesso. |
| [`done`](done/README.md) | Verifica con prove concrete se il lavoro della sessione soddisfa la Definition of Done, quindi rimuove i file temporanei e i branch già uniti. |
| [`pause`](pause/README.md) | Ferma le attività in background e scrive un checkpoint, così puoi interrompere il lavoro e riprenderlo più tardi nella stessa sessione. |
| [`tldr`](tldr/README.md) | Riassume una risposta in un formato fisso e, se richiesto, mantiene lo stesso footer nelle risposte lunghe successive. |
| [`pr-status`](pr-status/README.md) | Stampa lo stato in tempo reale di più pull request, letto da GitHub quando la invochi: una per riga, con l'emoji corrispondente. |
| [`maieutic`](maieutic/README.md) | Ti intervista su un piano o una decisione attraverso brevi cicli di domande con risposte consigliate e registra ciò che è stato deciso e ciò che è stato scartato. |
| [`optimize-agents-md`](optimize-agents-md/README.md) | Snellisce e ristruttura `AGENTS.md` e `CLAUDE.md` senza cambiare ciò che dicono agli agenti. |
| [`gemini-web-research`](gemini-web-research/README.md) | Delega la ricerca web a worker Gemini in parallelo e verifica ogni affermazione rispetto alle pagine che hanno letto. |
| [`image-gen`](image-gen/README.md) | Genera o modifica immagini con la CLI `codex` (quota di login di Codex) oppure, su richiesta, tramite l'API Google Gemini usando la tua chiave. |
| [`gemini-translate`](gemini-translate/README.md) | Traduce testi e file in qualsiasi lingua e registro con Google Gemini, mantenendo intatti codice e segnaposto. |
| [`editorial-review`](editorial-review/README.md) | Fa rivedere un testo a un secondo revisore, un altro modello avviato come editor tramite agy, Claude Code o codex, adattando la revisione a scopo, ambito, pubblico e lingua e alle regole di scrittura del progetto. |

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install skills@mrbogomips
```

Il plugin installa tutte le skill, che invochi come `/skills:<name>`.

**Skill autonome: sì.** Ogni skill si installa anche da sola in qualsiasi agente gestito dalla CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o superiore), senza perdere nulla. In questo caso mantiene il proprio nome, senza il prefisso `skills:`.

```bash
npx skills add MrBogomips/skills --skill <name>
```

## Avvio rapido

```text
/skills:done --check
```

Restituisce un verdetto sul lavoro della sessione (`NOT DONE`, `DONE` o `DONE, closable`) e le operazioni di pulizia che eseguirebbe, senza modificare nulla.

## Licenza

[MIT](../LICENSE)
