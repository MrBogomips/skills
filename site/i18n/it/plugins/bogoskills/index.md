---
source: "plugins/bogoskills/README.md"
sourceHash: "773eb4e5d8039081"
summary: "Un metodo di lavoro con gli agenti di coding, dal design alla chiusura, e skill per le sessioni, le decisioni e i file di istruzioni, oltre che per creare e verificare skill."
---

# bogoskills

Un metodo di lavoro con gli agenti di coding: documentarsi sui presupposti di un design e metterlo alla prova, definirlo insieme a te, pianificarlo, realizzarlo, trovare la causa dei difetti e chiudere con le prove. Altre skill mettono in pausa le sessioni e ne preparano il passaggio, mostrano lo stato delle pull request, vagliano una decisione e snelliscono i file di istruzioni. Quattro skill servono a creare e verificare skill.

## Perché

Con gli agenti le stesse incombenze si ripresentano in ogni progetto: passare ad altri un'attività senza perdere il contesto, verificare con le prove che sia conclusa, mantenere `AGENTS.md` breve e condiviso tra gli strumenti, portare un lavoro dal design alla consegna senza perderne le decisioni. La maggior parte delle skill di questo plugin si occupa di una di queste incombenze, e gran parte di esse funziona in qualsiasi agente compatibile con il formato [Agent Skills](https://agentskills.io).

Le skill per creare skill rispondono a una domanda che gli strumenti di creazione tralasciano: se una skill debba esistere. Prima della scrittura filtrano le skill in base al valore, poi verificano il risultato rispetto a regole fisse, con script e un revisore indipendente in sola lettura. Usarle significa adottare un regolamento di scrittura e un contratto per i README che fanno scelte precise.

## Come funziona

Un lavoro che non sia piccolo tiene tutto in una cartella di lavoro, `changes/<name>/`: lo stato, il design, le decisioni, il piano, il registro di ciò che è stato fatto. Chi la apre più tardi, tu o un'altra sessione, riparte da lì senza la vecchia conversazione. Tu approvi il design e il piano (insieme, quando il design è di una pagina), poi l'agente porta il lavoro fino in fondo. A lavoro finito, ciò che servirà ancora passa nella documentazione e la cartella di lavoro in un archivio.

Un lavoro piccolo e chiaro non ha niente di tutto questo: si fa e basta.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`method-guide`](skills/method-guide/README.md) | Indica da quale skill partire, quando ti viene chiesta una decisione e quali lavori sono aperti. |
| [`domain-research`](skills/domain-research/README.md) | Risponde alle domande che un design solleva su un dominio, uno strumento o un modello, indicando la fonte di ogni fatto e che cosa cambia. |
| [`solution-shaping`](skills/solution-shaping/README.md) | Definisce una soluzione insieme a te, livello per livello: prima un quadro di una pagina con obiettivi e perimetro, poi un componente alla volta, approfondito solo quanto serve agli altri componenti. |
| [`feasibility-trial`](skills/feasibility-trial/README.md) | Mette alla prova un dubbio che potrebbe far cadere un design, con codice usa e getta e una soglia scritta in anticipo. |
| [`work-plan`](skills/work-plan/README.md) | Trasforma un design approvato in un piano breve: incrementi utilizzabili uno per uno, la parte incerta per prima. |
| [`work-execution`](skills/work-execution/README.md) | Porta a termine un piano approvato un'attività alla volta, ciascuna con la propria prova, e con una revisione indipendente di ogni incremento. |
| [`root-cause`](skills/root-cause/README.md) | Trova perché qualcosa non funziona prima di modificare qualsiasi cosa, poi corregge la causa dove nasce e la cerca altrove. |
| [`done`](skills/done/README.md) | Verifica con le prove se il lavoro della sessione soddisfa la sua Definition of Done, poi rimuove i file temporanei e i branch già uniti e archivia i lavori finiti. |
| [`maieutic`](skills/maieutic/README.md) | Ti intervista su un piano o una decisione in brevi giri di domande con risposta consigliata e registra che cosa è stato deciso e che cosa scartato. |
| [`pause`](skills/pause/README.md) | Ferma il lavoro in background e scrive un checkpoint, così puoi allontanarti e riprendere più tardi nella stessa sessione. |
| [`handoff`](skills/handoff/README.md) | Scrive un prompt che permette a un'altra sessione o a un collega di proseguire un'attività, con una patch o uno zip per i file a cui non hanno accesso. |
| [`pr-status`](skills/pr-status/README.md) | Stampa lo stato aggiornato di più pull request, una per riga con un'emoji di stato, letto da GitHub quando la invochi. |
| [`tldr`](skills/tldr/README.md) | Riassume una risposta in un formato fisso, poi aggiunge lo stesso piè di pagina alle risposte lunghe successive finché non la fermi. |
| [`optimize-agents-md`](skills/optimize-agents-md/README.md) | Snellisce e ristruttura `AGENTS.md` e `CLAUDE.md` senza cambiare ciò che dicono agli agenti. |
| [`skill-new`](skills/skill-new/README.md) | Decide con una prova se una nuova skill debba esistere, oppure distilla una tua procedura, poi fa scrivere la skill. |
| [`skill-check`](skills/skill-check/README.md) | Verifica una skill o un plugin rispetto al regolamento e corregge solo i rilievi che approvi per ID. |
| [`skill-audit`](skills/skill-audit/README.md) | Dà a ogni skill di una raccolta un verdetto (mantenere, migliorare, unire o ritirare), in sola lettura. |
| [`skill-readme`](skills/skill-readme/README.md) | Verifica il README di un plugin e quello di ogni skill che distribuisce e ne scrive la bozza, con le skill correlate. |

## Agenti

- `rulebook-reviewer`: esamina skill, agenti e plugin rispetto al regolamento, in un contesto nuovo e in sola lettura. Lo avviano [`skill-check`](skills/skill-check/README.md) e [`skill-audit`](skills/skill-audit/README.md).
- `work-reviewer`: esamina un incremento di lavoro rispetto al suo piano e al suo design, in sola lettura. Lo avvia [`work-execution`](skills/work-execution/README.md).
- `fresh-reader`: legge un design senza saperne nulla e dice che cosa dovrebbe indovinare, in sola lettura. Lo avvia [`solution-shaping`](skills/solution-shaping/README.md).
- `readme-reviewer`: rilegge ogni README in un contesto nuovo e ne verifica i fatti sui file sorgente, in sola lettura. Lo avvia [`skill-readme`](skills/skill-readme/README.md).

## Hook

- `SessionStart`: mostra la guida al metodo e i lavori aperti quando una sessione inizia, viene svuotata o viene compattata. La riga `Bogoskills guide: off` nell'`AGENTS.md` o nel `CLAUDE.md` di un progetto lo disattiva; se un plugin riconosciuto ha una guida propria, è questa a prenderne il posto.

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogoskills@mrbogomips
```

Il plugin installa tutte le skill, che invochi con `/bogoskills:<name>`.

Tutte le skill tranne quattro si installano anche da sole, in qualsiasi agente supportato dalla CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o successivo), ciascuna con il proprio nome e senza il prefisso `bogoskills:`:

```bash
npx skills add MrBogomips/skills --skill <name>
```

`skill-new`, `skill-check`, `skill-audit` e `skill-readme` arrivano solo con il plugin: ne usano gli script, il regolamento e gli agenti, perciò la CLI non le elenca. Senza il plugin, all'avvio di una sessione non compare alcuna guida, e `solution-shaping` e `work-execution` affidano la revisione a un subagente generico.

Fino alla versione 4 questo plugin si chiamava `skills`, e le quattro skill per creare skill formavano il plugin `skill-maker`. Il marketplace migra le installazioni esistenti. `/skills:done` ora è `/bogoskills:done`, e `/skill-maker:skill-check` è `/bogoskills:skill-check`.

`ghost-writer`, `editorial-review`, `gemini-translate`, `gemini-web-research` e `image-gen` sono passate al plugin [`bogostudio`](../bogostudio/README.md) nella 5.0.0: dopo un aggiornamento da `skills` mancano finché non lo installi con `/plugin install bogostudio@mrbogomips`.

## Avvio rapido

```text
/bogoskills:done --check
```

Restituisce un verdetto sul lavoro della sessione (`NOT DONE`, `DONE` o `DONE, closable`) e indica la pulizia che seguirebbe, senza modificare nulla. Per iniziare un lavoro, invece, di' che cosa vuoi costruire, oppure chiedi a [`method-guide`](skills/method-guide/README.md) da quale skill partire.

## Regolamento di scrittura

Le regole si trovano in [`shared/rules/`](shared/rules/README.md), raggruppate per ID: il valore di una skill rispetto alle funzionalità native (V), `SKILL.md` e le descrizioni (S), i test (T), la struttura e i manifest (P), gli agenti, gli hook e i comandi di Claude Code (C). L'`AGENTS.md` o il `CLAUDE.md` del tuo progetto prevale sulla documentazione ufficiale, che a sua volta prevale sul regolamento. Le indicazioni degli strumenti ufficiali di creazione e della pagina sulle best practice di scrittura valgono come consigli: una regola che se ne discosta lo dice e spiega perché.

## Strumenti consigliati

I due strumenti qui sotto sono vivamente consigliati per le skill per creare skill. Le skill funzionano anche senza, ripiegando sui metodi manuali previsti dalle regole, ma i report di `skill-check` e `skill-audit` elencano a ogni esecuzione gli strumenti mancanti.

- **skill-creator**, per scrivere le bozze delle skill, per gli eval e per mettere a punto le descrizioni:
  `/plugin install skill-creator@claude-plugins-official`
- **plugin-dev**, per scrivere agenti, hook, comandi e impostazioni dei plugin:
  `/plugin install plugin-dev@claude-plugins-official`

[`shared/official-references.md`](shared/official-references.md) spiega che cosa aggiunge ciascuno ed elenca gli altri strumenti ufficiali a cui rimandano le skill per creare skill.

## Licenza

[MIT](../../LICENSE)
