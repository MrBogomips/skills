---
source: "skills/maieutic/README.md"
sourceHash: "cf62b71652af6713"
summary: "Ti intervista su un piano o una decisione in brevi cicli di domande con risposta consigliata e registra cosa hai deciso e cosa hai scartato."
---

# maieutic

`maieutic` ti intervista su un piano, un design o una decisione prima che tu passi all'azione. Procede per brevi cicli di domande, ognuna con una risposta consigliata, finché ogni punto non è definito. Il risultato è un registro delle decisioni che documenta cosa hai scelto e cosa hai scartato esplicitamente, con una breve motivazione per ogni voce.

## Perché

Quando leggi un piano da solo, i punti deboli restano nascosti: scelte che nessuno ha fatto intenzionalmente, conflitti con decisioni già registrate nel progetto e passaggi irreversibili. `maieutic` li affronta per primi. Verifica da sé i fatti che può reperire, così ti coinvolge solo per le decisioni da prendere e per le informazioni che conosci soltanto tu. Ogni ciclo prevede al massimo cinque domande, mentre le scelte a basso costo diventano valori predefiniti anziché domande. Il registro delle decisioni resta su disco ed è disponibile anche dopo la conversazione.

## Installazione

```bash
npx skills add MrBogomips/skills --skill maieutic
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `maieutic` invece di `bogoskills:maieutic`.

## Uso

Avvia una sessione con parole tue (per esempio "mettimi sotto torchio su `drafts/plan.md`" o "fammi le domande difficili su questo piano") oppure invoca `/bogoskills:maieutic` con il plugin in Claude Code. Indica alla skill un file, una pull request o un'idea nella conversazione. Una domanda tipica si presenta così:

```markdown
**Q6. Queue technology** — The plan adds RabbitMQ. Options: (A) a jobs table in the existing PostgreSQL;
(B) RabbitMQ, as planned.
→ Recommended: A, because it adds no new service to run.
```

- Rispondi indicando l'ID della domanda ("sì a tutte tranne la 3", "4 B", "5 no, perché…") oppure scrivi "stop" per terminare la sessione.
- Chiedi la modalità difficile (`--hard`, "avvocato del diavolo", "trova i punti deboli", "senza pietà") per aggiungere a ogni risposta consigliata la controargomentazione più forte, oltre a un pre-mortem conclusivo.

Nel piano non cambia nulla finché non confermi che il quadro è condiviso.

## Input e output

`maieutic` legge il piano insieme alle decisioni già registrate nel progetto: `AGENTS.md`, `CLAUDE.md`, gli ADR e le specifiche di qualsiasi framework spec-driven in uso. Scrive il file `<topic>-decisions.md` con le sezioni **Decided** e **Discarded**, più una sezione **Open** se restano punti in sospeso. Se il materiale sotto revisione sta in una cartella propria, come la cartella di progetto di [`solution-shaping`](../solution-shaping/README.md) o la cartella di una change di un framework di specifiche, il registro va in quella cartella, purché chi la gestisce ammetta file aggiuntivi, e gli altri file della cartella restano intatti. Altrimenti lo salva dove indicano le istruzioni del progetto per i documenti di lavoro, oppure nello scratchpad della sessione o nella directory temporanea di sistema, mai in una nuova cartella del repository.

## Requisiti

- Modello: classe Sonnet o superiore; i modelli di fascia inferiore non svolgono bene questo compito.

## Limiti

`maieutic` non genera idee da zero, non revisiona il codice e non verifica se il lavoro è stato completato. Non modifica nulla di propria iniziativa. A fine sessione propone un passo successivo, come una versione rivista del piano o un ADR, e resta in attesa.

## Skill correlate

- **Alternativa**: [`solution-shaping`](../solution-shaping/README.md): quando parti da un'idea o da una bozza e vuoi elaborare il progetto insieme, livello per livello.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../README.md#design-stress-test-hand-over): mettere alla prova in modalità hard un progetto già definito prima che qualcuno lo realizzi.
