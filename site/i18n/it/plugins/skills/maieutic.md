---
source: "skills/maieutic/README.md"
sourceHash: "2e2e67c988a8cb2f"
summary: "Ti intervista su un piano o una decisione attraverso brevi cicli di domande con risposte consigliate, registrando cosa hai deciso e cosa hai scartato."
---

# maieutic

`maieutic` ti intervista su un piano, un design o una decisione prima che tu passi all'azione. Pone domande in brevi cicli, abbinando a ciascuna una risposta consigliata, finché ogni decisione non è definita. Il risultato è un registro delle decisioni che documenta cosa hai scelto e cosa hai esplicitamente scartato, con una breve motivazione per ciascun punto.

## Perché

Quando leggi un piano in autonomia, i suoi punti deboli rimangono nascosti: scelte che nessuno ha preso intenzionalmente, conflitti con decisioni già registrate nel progetto e passaggi irreversibili. `maieutic` li affronta per primi. Verifica in autonomia i fatti che può reperire, così ti interpella solo sulle decisioni da prendere e sulle informazioni che solo tu conosci. Ogni ciclo contiene al massimo cinque domande, mentre le scelte a basso costo diventano valori predefiniti anziché domande. Il registro delle decisioni resta su disco, rimanendo disponibile anche dopo la conversazione.

## Installazione

```bash
npx skills add MrBogomips/skills --skill maieutic
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `maieutic` invece di `skills:maieutic`.

## Uso

Avvia una sessione con parole tue (per esempio "mettimi sotto torchio su `drafts/plan.md`" o "fammi le domande difficili su questo piano"), oppure invoca `/skills:maieutic` con il plugin in Claude Code. Indica alla skill un file, una pull request o un'idea nella conversazione. Una domanda tipica ha questo aspetto:

```markdown
**Q6. Queue technology** — The plan adds RabbitMQ. Options: (A) a jobs table in the existing PostgreSQL;
(B) RabbitMQ, as planned.
→ Recommended: A, because it adds no new service to run.
```

- Rispondi indicando l'ID della domanda ("sì a tutte tranne la 3", "4 B", "5 no, perché…"), oppure scrivi "stop" per terminare la sessione.
- Richiedi la modalità difficile ("avvocato del diavolo", "trova i punti deboli", "senza pietà") per aggiungere la controargomentazione più forte a ogni risposta consigliata e un pre-mortem conclusivo.

Nel piano non cambia nulla finché non confermi la comprensione condivisa.

## Input e output

`maieutic` legge il piano in esame insieme alle decisioni già registrate nel progetto: `AGENTS.md`, `CLAUDE.md`, gli ADR e le specifiche di qualsiasi framework spec-driven in uso. Scrive il file `<topic>-decisions.md` con le sezioni **Decided** e **Discarded**, più una sezione **Open** se rimangono punti in sospeso. Il file viene salvato dove le istruzioni del progetto prevedono di collocare i documenti di lavoro; altrimenti finisce nello scratchpad della sessione o nella directory temporanea di sistema, mai in una nuova cartella del repository.

## Requisiti

- Modello: classe Sonnet o superiore; un modello meno capace non svolge questo compito in modo adeguato.

## Limiti

`maieutic` non genera idee da zero, non revisiona il codice e non verifica se il lavoro è stato completato. Non modifica nulla di propria iniziativa. Al termine di una sessione propone un passo successivo, come una versione rivista del piano o un ADR, e resta in attesa.
