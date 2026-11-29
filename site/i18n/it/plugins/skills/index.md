---
source: "skills/README.md"
sourceHash: "fcfb6355a5a42805"
summary: "Skill di uso generale per agenti di coding: passaggio di consegne, pausa e chiusura della sessione, stress test dei piani, file AGENTS.md condivisi, ricerca web, traduzione, revisione editoriale e immagini."
---

# skills

Piccole skill per il lavoro quotidiano con gli agenti di coding. Permettono di mettere in pausa e chiudere una sessione, passare le consegne di un'attività a un'altra sessione o a un collega, mettere alla prova un piano, mantenere un unico file di istruzioni breve per tutti gli agenti e delegare ad altri strumenti la ricerca web, la traduzione, la revisione editoriale e la generazione di immagini. Ogni skill funziona da sola.

## Perché

Lavorare con gli agenti comporta le stesse incombenze in ogni progetto: passare le consegne di un'attività senza perdere il contesto, verificare con prove concrete che sia conclusa e mantenere `AGENTS.md` breve e condiviso tra gli strumenti. Ogni skill si occupa di una di queste operazioni.

Seguono il formato [Agent Skills](https://agentskills.io) e non dipendono da un singolo harness né dalla configurazione dell'autore: la stessa skill funziona quindi in Claude Code, Codex, Cursor, OpenCode e negli altri agenti che supportano le skill. Installa il set completo come plugin di Claude Code, oppure scegli le singole skill con la CLI `skills`.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`handoff`](handoff/README.md) | Scrive un prompt che permette a un'altra sessione o a un collega di proseguire un'attività, con una patch o uno zip per i file a cui non hanno accesso. |
| [`done`](done/README.md) | Verifica con prove concrete se il lavoro della sessione soddisfa la Definition of Done, quindi ripulisce i file temporanei e i branch già uniti. |
| [`pause`](pause/README.md) | Ferma il lavoro in background e scrive un checkpoint, così puoi interrompere e riprendere più tardi nella stessa sessione. |
| [`tldr`](tldr/README.md) | Riassume una risposta in un formato fisso e, se richiesto, mantiene lo stesso footer nelle risposte lunghe successive. |
| [`pr-status`](pr-status/README.md) | Stampa lo stato in tempo reale di più pull request, una per riga con un'emoji di stato, letto da GitHub quando la invochi. |
| [`maieutic`](maieutic/README.md) | Ti intervista su un piano o una decisione con brevi cicli di domande accompagnate da risposte consigliate, e registra ciò che è stato deciso e scartato. |
| [`optimize-agents-md`](optimize-agents-md/README.md) | Snellisce e ristruttura `AGENTS.md` e `CLAUDE.md` senza cambiare ciò che dicono agli agenti. |
| [`gemini-web-research`](gemini-web-research/README.md) | Delega la ricerca web a worker Gemini in parallelo e verifica ogni affermazione sulle pagine che hanno letto. |
| [`image-gen`](image-gen/README.md) | Genera o modifica immagini tramite la CLI `codex` (quota di login di Codex) o, su richiesta, tramite l'API Google Gemini con la tua chiave. |
| [`gemini-translate`](gemini-translate/README.md) | Traduce testi e file in qualsiasi lingua e registro con Google Gemini, mantenendo intatti codice e segnaposto. |
| [`gemini-editorial-review`](gemini-editorial-review/README.md) | Rivede testi e file nella lingua originale con Google Gemini (tramite agy o l'API), rimuovendo i segni di prosa scritta da una macchina e applicando le regole di scrittura del progetto. |

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install skills@mrbogomips
```

Il plugin installa tutte le skill, che invochi come `/skills:<name>`.

**Skill autonome: sì.** Ogni skill si installa anche da sola in qualsiasi agente supportato dalla CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o superiore), senza perdere nulla. Viene installata con il proprio nome, senza il prefisso `skills:`.

```bash
npx skills add MrBogomips/skills --skill <name>
```

## Avvio rapido

```text
/skills:done --check
```

Restituisce un verdetto sul lavoro della sessione (`NOT DONE`, `DONE` o `DONE, closable`) e la pulizia che seguirebbe, senza apportare modifiche.

## Licenza

[MIT](../LICENSE)
