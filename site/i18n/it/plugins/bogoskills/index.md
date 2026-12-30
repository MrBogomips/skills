---
source: "skills/README.md"
sourceHash: "71031743a03a96bb"
summary: "Skill di uso generale per agenti di coding: passaggio di consegne, pausa e chiusura delle sessioni, ricerca, progetti, piani ed esecuzione, debug, file di istruzioni, creazione e verifica di skill."
---

# bogoskills

Skill per il lavoro quotidiano con gli agenti di coding. Puoi usarle per mettere in pausa e chiudere le sessioni, fare il passaggio di consegne, seguire le pull request, documentare e mettere alla prova ciò su cui poggia un progetto, portarlo al piano e alla consegna, trovare la causa dei difetti, vagliare una decisione e snellire i file di istruzioni. Altre quattro creano, verificano e revisionano skill e i relativi README.

## Perché

Lavorare con gli agenti ripropone in ogni progetto le stesse incombenze: passare un compito senza perdere il contesto, verificare con prove concrete che il lavoro sia concluso, mantenere `AGENTS.md` conciso e condiviso tra gli strumenti e portare un lavoro dal progetto alla consegna senza disperderne le decisioni. Quasi tutte le skill si occupano di una di queste attività. La maggior parte funziona in qualsiasi agente compatibile con il formato [Agent Skills](https://agentskills.io).

Le skill per creare skill rispondono a una domanda che gli strumenti di creazione tralasciano: se una skill debba esistere. Impongono un filtro sul valore effettivo prima di scriverla e verificano il risultato rispetto a regole fisse, con script e un revisore indipendente in sola lettura. Il regolamento di scrittura e il contratto per i README seguono scelte precise: usarli significa adottarli.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`handoff`](handoff/README.md) | Scrive un prompt che permette a un'altra sessione o a un collega di proseguire un'attività, con una patch o uno zip per i file a cui non ha accesso. |
| [`done`](done/README.md) | Verifica con prove concrete se il lavoro della sessione soddisfa la Definition of Done, poi rimuove file temporanei e branch già uniti e archivia il lavoro finito. |
| [`pause`](pause/README.md) | Ferma le attività in background e salva un checkpoint per interrompere il lavoro e riprenderlo più tardi nella stessa sessione. |
| [`tldr`](tldr/README.md) | Riassume una risposta in un formato fisso e, su richiesta, mantiene lo stesso piè di pagina nelle risposte lunghe successive. |
| [`pr-status`](pr-status/README.md) | Stampa lo stato in tempo reale di più pull request, una per riga con un'emoji di stato, leggendolo da GitHub quando la invochi. |
| [`maieutic`](maieutic/README.md) | Propone brevi cicli di domande con risposte consigliate su un piano o una decisione e registra le decisioni e gli scarti. |
| [`solution-shaping`](solution-shaping/README.md) | Modella una soluzione insieme a te, livello per livello: prima una panoramica di una pagina su obiettivi e perimetro, poi un componente alla volta, scendendo nel dettaglio solo quanto serve agli altri componenti. |
| [`domain-research`](domain-research/README.md) | Risponde alle domande che un progetto solleva su un dominio, uno strumento o un modello, indicando per ogni fatto la fonte e che cosa cambia. |
| [`feasibility-trial`](feasibility-trial/README.md) | Mette alla prova un dubbio che potrebbe far cadere un progetto, con codice usa e getta e una soglia fissata in anticipo. |
| [`work-plan`](work-plan/README.md) | Trasforma un progetto approvato in un piano breve: incrementi utilizzabili uno per uno, la parte incerta per prima. |
| [`work-execution`](work-execution/README.md) | Porta a termine un piano approvato un'attività alla volta, con una prova per ciascuna e una revisione indipendente di ogni incremento. |
| [`root-cause`](root-cause/README.md) | Trova perché qualcosa non funziona prima di fare modifiche, poi corregge la causa dove nasce e la cerca altrove. |
| [`method-guide`](method-guide/README.md) | Indica da quale skill partire, quando ti viene chiesta una decisione e quali sono i lavori aperti. |
| [`optimize-agents-md`](optimize-agents-md/README.md) | Snellisce e ristruttura `AGENTS.md` e `CLAUDE.md` senza alterare le istruzioni per gli agenti. |
| [`skill-new`](skill-new/README.md) | Stabilisce con prove pratiche se una nuova skill debba esistere, oppure distilla una tua procedura, e poi fa scrivere la skill. |
| [`skill-check`](skill-check/README.md) | Verifica una skill o un plugin rispetto al regolamento e corregge solo i rilievi che approvi per ID. |
| [`skill-audit`](skill-audit/README.md) | Assegna a ogni skill di una raccolta un verdetto (mantenere, migliorare, unire o ritirare), in sola lettura. |
| [`skill-readme`](skill-readme/README.md) | Verifica e scrive il README di un plugin e di ciascuna skill inclusa, con le rispettive skill correlate. |

## Agenti

- `rulebook-reviewer`: esamina skill, agenti e plugin rispetto al regolamento, in un contesto pulito e in sola lettura.
- `work-reviewer`: esamina un incremento di lavoro rispetto al piano e al progetto da cui nasce, in sola lettura.
- `fresh-reader`: legge un progetto senza saperne nulla e indica che cosa dovrebbe indovinare, in sola lettura.
- `readme-reviewer`: rilegge ogni README in un contesto pulito e ne verifica i fatti confrontandoli con i file sorgente, in sola lettura.

## Hook

- `SessionStart`: mostra la guida al metodo e i lavori aperti quando una sessione inizia, viene svuotata o compattata. Puoi disattivarlo aggiungendo la riga `Bogoskills guide: off` nell'`AGENTS.md` del progetto; se superpowers è attivo, l'hook mostra una sola riga.

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

Il plugin installa tutte le skill; puoi invocarle con `/bogoskills:<name>`.

**Skill autonome: sì, tranne quattro.** Puoi installare singolarmente tutte le altre skill in qualsiasi agente compatibile con la CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o versione successiva): mantengono tutte le funzionalità e le invochi con il solo nome, senza il prefisso `bogoskills:`. `skill-new`, `skill-check`, `skill-audit` e `skill-readme` sono invece distribuite solo con il plugin: ne usano gli script, il regolamento e gli agenti, perciò la CLI non le elenca. Senza il plugin, all'avvio della sessione non compare alcuna guida e `work-execution` affida la revisione a un subagente generico.

```bash
npx skills add MrBogomips/skills --skill <name>
```

Fino alla versione 4 questo plugin si chiamava `skills`, mentre le quattro skill per creare skill formavano il plugin `skill-maker`. Il marketplace migra le installazioni esistenti. `/skills:done` diventa `/bogoskills:done` e `/skill-maker:skill-check` diventa `/bogoskills:skill-check`.

Nella versione 5.0.0, `ghost-writer`, `editorial-review`, `gemini-translate`, `gemini-web-research` e `image-gen` sono passate al plugin [`bogostudio`](../bogostudio/README.md): dopo un aggiornamento da `skills` non sono più presenti finché non installi il nuovo plugin con `/plugin install bogostudio@mrbogomips`.

## Avvio rapido

```text
/bogoskills:done --check
```

Restituisce un verdetto sul lavoro della sessione (`NOT DONE`, `DONE` oppure `DONE, closable`) e indica le operazioni di pulizia previste, senza modificare nulla.

## Regolamento di scrittura

Le regole si trovano in [`shared/rules/`](../shared/rules/README.md), raggruppate per ID: valore aggiunto di una skill rispetto alle funzionalità native (V); `SKILL.md` e descrizioni (S); test (T); struttura e manifest (P); agenti, hook e comandi di Claude Code (C). I file `AGENTS.md` o `CLAUDE.md` del progetto prevalgono sulla documentazione ufficiale; entrambi prevalgono sul regolamento. Le indicazioni degli strumenti ufficiali di creazione e della pagina sulle best practice di scrittura hanno valore consultivo: quando una regola se ne discosta, lo dichiara e ne spiega il motivo.

## Strumenti consigliati

Fortemente consigliati con le skill per creare skill. Queste funzionano anche senza, ripiegando sui metodi manuali previsti dalle regole, ma a ogni esecuzione i report di `skill-check` e `skill-audit` segnalano gli strumenti mancanti:

- **skill-creator**, per preparare bozze di skill ed eval e ottimizzare le descrizioni:
  `/plugin install skill-creator@claude-plugins-official`
- **plugin-dev**, per scrivere agenti, hook, comandi e impostazioni dei plugin:
  `/plugin install plugin-dev@claude-plugins-official`

Il file [`shared/official-references.md`](../shared/official-references.md) descrive il contributo specifico di ogni strumento e gli altri strumenti ufficiali a cui si appoggiano le skill per creare skill.

## Licenza

[MIT](../LICENSE)
