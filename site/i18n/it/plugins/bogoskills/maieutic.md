---
source: "skills/maieutic/README.md"
sourceHash: "5118f7469d7827ed"
summary: "Ti intervista su un piano o una decisione in brevi cicli di domande con risposta consigliata e registra cosa hai deciso e cosa hai scartato."
---

# maieutic

`maieutic` ti intervista su un piano, un progetto o una decisione prima che tu passi all'azione. Procede per brevi cicli di domande, ognuna con una risposta consigliata, finché ogni punto non è definito. Il risultato è un registro delle decisioni che documenta cosa hai scelto e cosa hai scartato esplicitamente, con una breve motivazione per ogni voce.

## Perché

Quando leggi un piano da solo, i punti deboli restano nascosti: scelte che nessuno ha fatto intenzionalmente, conflitti con decisioni già registrate nel progetto e passaggi irreversibili. `maieutic` li affronta per primi. Verifica da sé i fatti che può trovare, così ti coinvolge solo per le decisioni da prendere e per le informazioni che conosci soltanto tu. Ogni ciclo ha al massimo cinque domande, mentre le scelte a basso costo diventano valori predefiniti anziché domande. Il registro delle decisioni resta su disco ed è disponibile anche dopo la conversazione.

## Installazione

```bash
npx skills add MrBogomips/skills --skill maieutic
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `maieutic` invece di `bogoskills:maieutic`.

## Uso

Avvia una sessione con parole tue (per esempio «mettimi sotto torchio su `drafts/plan.md`» o «fammi le domande difficili su questo piano») oppure invoca `/bogoskills:maieutic` con il plugin in Claude Code. Indica alla skill un file, una pull request o un'idea nella conversazione. Una domanda tipica si presenta così:

```markdown
**Q6. Queue technology** — The plan adds RabbitMQ. Options: (A) a jobs table in the existing PostgreSQL;
(B) RabbitMQ, as planned.
→ Recommended: A, because it adds no new service to run.
```

- Rispondi indicando l'ID della domanda («sì a tutte tranne la 3», «4 B», «5 no, perché…») oppure scrivi «stop» per terminare la sessione.
- Chiedi la modalità difficile (`--hard`, «avvocato del diavolo», «trova i punti deboli», «senza pietà») per aggiungere a ogni risposta consigliata la controargomentazione più forte, oltre a un pre-mortem conclusivo.

Nel piano non cambia nulla finché non confermi che il quadro è condiviso.

## Input e output

`maieutic` legge il piano in esame insieme alle decisioni già registrate nel progetto: `AGENTS.md`, `CLAUDE.md`, gli ADR e le specifiche di eventuali framework spec-driven in uso. Scrive un registro con le sezioni **Decided** e **Discarded**, più una sezione **Open** se qualcosa rimane in sospeso. Il progetto e il piano restano intatti.

Se esiste una cartella di lavoro dedicata, come quella creata da [`solution-shaping`](../solution-shaping/README.md), il registro è `changes/<name>/decisions.md`, uno solo per tutto il lavoro, e `status.md` lo riporta tra i file da leggere. Negli altri casi è `<topic>-decisions.md`, salvato nella cartella del materiale (per esempio la cartella delle modifiche di un framework spec-driven), se il proprietario della cartella consente file aggiuntivi. Se non c'è una cartella simile, il file va dove le istruzioni del progetto collocano i documenti di lavoro, oppure nello scratchpad della sessione o nella directory temporanea di sistema, senza mai creare una nuova cartella nel repository.

## Requisiti

- Modello: classe Sonnet o superiore; i modelli di fascia inferiore non svolgono bene questo compito.

## Limiti

`maieutic` non genera idee da zero, non revisiona il codice e non verifica se il lavoro è stato completato. Non modifica nulla di propria iniziativa. A fine sessione propone un passo successivo, come una versione rivista del piano o un ADR, e resta in attesa.

## Skill correlate

- **Alternativa**: [`solution-shaping`](../solution-shaping/README.md): quando parti da un'idea o da una bozza e vuoi elaborare il progetto insieme, livello per livello.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../README.md#design-stress-test-hand-over): mettere alla prova in modalità difficile un progetto già definito prima che qualcuno lo realizzi.
