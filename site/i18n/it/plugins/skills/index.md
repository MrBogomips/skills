---
source: "skills/README.md"
sourceHash: "f398797c8ff25129"
summary: "Skill di uso generale per agenti di coding: passaggio di consegne della sessione, pausa e chiusura, verifica della tenuta dei piani, file AGENTS.md condivisi, ghostwriting, ricerca sul web, traduzione, revisione editoriale e immagini."
---

# skills

Piccoli skill per il lavoro quotidiano con gli agenti di coding. Consentono di mettere in pausa e chiudere una sessione, passare un'attività a un'altra sessione o a un collega, mettere alla prova un piano, mantenere un unico file di istruzioni snello per tutti gli agenti, scrivere un testo con un ghostwriter e delegare ad altri strumenti la ricerca sul web, la traduzione, la revisione editoriale e la generazione di immagini. Ogni skill funziona in modo indipendente.

## Perché

Lavorare con gli agenti ripropone in ogni progetto le stesse incombenze: passare un'attività senza perdere il contesto, verificare con prove concrete che sia conclusa e mantenere `AGENTS.md` breve e condiviso tra i diversi strumenti. Ogni skill si occupa di una di queste esigenze.

Gli skill seguono il formato [Agent Skills](https://agentskills.io) e non dipendono da uno specifico ambiente di esecuzione né dalla configurazione dell'autore: lo stesso skill funziona quindi in Claude Code, Codex, Cursor, OpenCode e in altri agenti compatibili. Installa il set completo come plugin di Claude Code oppure scegli i singoli skill con la CLI `skills`.

## Componenti inclusi

| Skill | Funzione |
|---|---|
| [`handoff`](handoff/README.md) | Scrive un prompt che permette a un'altra sessione o a un collega di proseguire un'attività, allegando una patch o un archivio zip per i file a cui non ha accesso. |
| [`done`](done/README.md) | Verifica con prove concrete se il lavoro della sessione soddisfa la Definition of Done stabilita, poi fa pulizia di file temporanei e branch già uniti. |
| [`pause`](pause/README.md) | Interrompe le attività in background e salva un checkpoint, così da poter staccare e riprendere più tardi nella stessa sessione. |
| [`tldr`](tldr/README.md) | Riassume una risposta in un formato fisso e, su richiesta, mantiene lo stesso riquadro finale nelle successive risposte lunghe. |
| [`pr-status`](pr-status/README.md) | Mostra lo stato aggiornato di più pull request, una per riga con la relativa emoji, leggendolo da GitHub al momento dell'invocazione. |
| [`maieutic`](maieutic/README.md) | Pone brevi serie di domande su un piano o una decisione, proponendo risposte consigliate, e registra ciò che è stato deciso o scartato. |
| [`solution-shaping`](solution-shaping/README.md) | Delinea una soluzione passo dopo passo insieme all'utente: prima una overview di una pagina con obiettivi e perimetro, poi un componente alla volta, scendendo nel dettaglio solo quanto serve agli altri componenti. |
| [`ghost-writer`](ghost-writer/README.md) | Imposta insieme all'utente un post per il blog, un articolo o un racconto (brief, consigli schietti su cosa tenere o tagliare, scaletta approvata) prima di stendere la bozza, per poi testarla su un lettore a freddo. |
| [`optimize-agents-md`](optimize-agents-md/README.md) | Snellisce e riorganizza `AGENTS.md` e `CLAUDE.md` senza alterare le istruzioni destinate agli agenti. |
| [`gemini-web-research`](gemini-web-research/README.md) | Delega la ricerca sul web a worker Gemini in parallelo e verifica ogni affermazione sulle pagine consultate. |
| [`image-gen`](image-gen/README.md) | Genera o modifica immagini tramite la CLI `codex` (usando la quota dell'account Codex) o, su richiesta, tramite l'API di Google Gemini con una chiave personale. |
| [`gemini-translate`](gemini-translate/README.md) | Traduce testi e file in qualsiasi lingua e registro con Google Gemini, lasciando intatti codice e segnaposto. |
| [`editorial-review`](editorial-review/README.md) | Fa revisionare un testo da un secondo revisore (un altro modello avviato in quel ruolo tramite agy, Claude Code o codex) seguendo le regole di scrittura del progetto. |

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install skills@mrbogomips
```

Il plugin installa tutti gli skill, invocabili con `/skills:<name>`.

**Skill singoli: sì.** Puoi installare ogni skill anche singolarmente in qualsiasi agente compatibile con la CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o versione successiva), senza perdere alcuna funzionalità. In questo caso lo skill viene installato con il proprio nome, senza il prefisso `skills:`.

```bash
npx skills add MrBogomips/skills --skill <name>
```

## Avvio rapido

```text
/skills:done --check
```

Restituisce un verdetto sul lavoro della sessione (`NOT DONE`, `DONE` oppure `DONE, closable`) e indica le operazioni di pulizia previste, senza modificare nulla.

## Licenza

[MIT](../LICENSE)
