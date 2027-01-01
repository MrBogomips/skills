---
source: "plugins/bogoskills/skills/maieutic/README.md"
sourceHash: "773b9cfe6dff8d9d"
summary: "Ti intervista su un piano o una decisione in brevi giri di domande con risposta consigliata e registra che cosa hai deciso e che cosa hai scartato."
---

# maieutic

`maieutic` ti intervista su un piano, un design o una decisione prima che tu passi all'azione. Procede per brevi giri di domande, con una risposta consigliata per ogni decisione, finché non sono tutte prese. Ottieni un registro delle decisioni con ciò che hai deciso e ciò che hai scartato esplicitamente, ciascuno con una breve motivazione.

## Perché

Quando leggi un piano da solo, i punti deboli restano nascosti: scelte che nessuno ha fatto di proposito, conflitti con decisioni già registrate nel tuo progetto, passi irreversibili. `maieutic` li affronta per primi. Cerca da sé i fatti che può trovare, così a te chiede solo le decisioni e i fatti che conosci soltanto tu. Ogni giro ha al massimo cinque domande, e le scelte che costano poco diventano valori predefiniti anziché domande. Il registro delle decisioni resta su disco, quindi sopravvive alla conversazione.

## Installazione

```bash
npx skills add MrBogomips/skills --skill maieutic
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `maieutic` invece di `bogoskills:maieutic`.

## Uso

Avvia una sessione con parole tue («mettimi sotto torchio su `drafts/plan.md`») oppure, con il plugin in Claude Code, invoca `/bogoskills:maieutic`. Indica alla skill un file, una pull request o un'idea nella conversazione. Una domanda tipica si presenta così:

```markdown
**Q6. Queue technology** — The plan adds RabbitMQ. Options: (A) a jobs table in the existing PostgreSQL;
(B) RabbitMQ, as planned.
→ Recommended: A, because it adds no new service to run.
```

- Rispondi con l'ID della domanda («sì a tutte tranne la 3», «4 B», «5 no, perché …») oppure di' «stop» per chiudere la sessione.
- Chiedi la modalità hard (`--hard`, «avvocato del diavolo», «trova i punti deboli», «senza pietà») per aggiungere l'argomento più forte contro ogni raccomandazione e un pre-mortem finale, in cui dai il piano per fallito e ne cerchi le ragioni.

Se un punto resta ambiguo mentre un design è in corso, `solution-shaping` può proporre l'intervista. Alla fine torni al design, che accoglie le decisioni.

Nel piano non cambia nulla finché non confermi ciò che avete stabilito insieme.

## Input e output

`maieutic` legge il piano in esame insieme alle decisioni già registrate nel tuo progetto: `AGENTS.md`, `CLAUDE.md`, gli architecture decision record (ADR) e le specifiche di un eventuale framework spec-driven in uso. Scrive un registro con le sezioni **Decided** e **Discarded**, più una sezione **Open** quando qualcosa resta in sospeso. Il design e il piano restano intatti.

Se esiste una cartella di lavoro, come quella creata da [`solution-shaping`](../solution-shaping/README.md), il registro è uno solo per tutto il lavoro, `changes/<name>/decisions.md`, e `maieutic` ne aggiunge il nome ai file da leggere in `status.md`. Negli altri casi il registro è `<topic>-decisions.md`, nella cartella del materiale (per esempio la cartella di una modifica in un framework spec-driven), quando chi gestisce la cartella ammette file in più. Se una cartella così non c'è, il registro va dove le istruzioni del tuo progetto collocano i documenti di lavoro, altrimenti nella cartella temporanea della sessione (lo scratchpad) o in quella di sistema, mai in una nuova cartella del repository.

## Requisiti

- Modello: classe Sonnet o superiore; un modello meno capace non svolge abbastanza bene questo lavoro.

## Limiti

`maieutic` non genera idee da zero, non revisiona codice e non verifica se un lavoro è concluso. A parte il suo registro e la riga che aggiunge a `status.md`, non modifica nulla di propria iniziativa. A fine sessione propone un passo successivo, come un piano rivisto o un ADR, e aspetta la tua risposta; se l'intervista l'ha proposta `solution-shaping`, torni al design.

## Skill correlate

- **Si combina con**: [`solution-shaping`](../solution-shaping/README.md): elabora il design insieme a te, livello per livello, e accoglie le decisioni dell'intervista.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): chiarire ciò che è ambiguo prima che il design prosegua.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../../../README.md#design-stress-test-hand-over): mettere alla prova in modalità hard un design già definito, prima che qualcuno lo realizzi.
