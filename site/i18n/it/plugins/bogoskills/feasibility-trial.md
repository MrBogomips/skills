---
source: "skills/feasibility-trial/README.md"
sourceHash: "da04c9d52ceacc9a"
summary: "Verifica con codice usa e getta un dubbio capace di far cadere il progetto, rispetto a una soglia fissata in anticipo e su casi difficili, indicando ciò che la prova non dimostra."
---

# feasibility-trial

`feasibility-trial` scioglie, con codice usa e getta, un singolo dubbio capace di far cadere il progetto. La soglia si fissa prima di qualsiasi esecuzione, i casi includono quelli scomodi e le soluzioni candidate si confrontano con ciò che usi oggi o con il caso reale. Un unico file riporta l'esito, i numeri, cosa cambia nel progetto e cosa non è stato dimostrato.

## Perché

Un esperimento rapido può riuscire per i motivi sbagliati: i casi sono facili oppure l'asticella si sposta una volta visti i numeri. Qui la soglia non si sposta e un risultato appena sotto non regge. Gli errori non segnalati pesano più delle medie e i casi peggiori sono riportati insieme agli altri. Il codice si butta anche quando funziona, così una prova non diventa mai il prodotto per sbaglio.

## Installazione

```bash
npx skills add MrBogomips/skills --skill feasibility-trial
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `feasibility-trial` invece di `bogoskills:feasibility-trial`.

## Uso

```text
/bogoskills:feasibility-trial can the scanner read our oldest labels?
```

Puoi anche formulare la richiesta a parole tue («proviamolo prima di costruirci sopra», «quale dei due è abbastanza buono?»). Dove le misure non bastano, come per una voce o un'immagine, valuti tu i risultati alla cieca e tutti insieme su un'unica pagina.

## Input e output

Legge il progetto e il piano nella cartella di lavoro (`changes/<name>/`) e ne ricava la soglia; se manca, ne fissa una propria e la contrassegna come tale. Nella stessa cartella scrive `trial-<doubt>.md`: il criterio con la relativa data, i casi, i risultati, l'esito (regge, non regge, serve altro) e quanto occorre per ripetere la prova. Aggiunge il file all'elenco in `status.md`. Non modifica né il progetto né il piano: indica invece cosa andrebbe cambiato. Se la cartella di lavoro non esiste ancora, la crea dove il progetto conserva i documenti di lavoro; se non è indicato, propone una posizione una sola volta e registra la risposta.

## Requisiti

- Un modello di classe Sonnet o superiore.
- Una shell e tutto ciò che serve per eseguire le soluzioni candidate.

## Limiti

- L'esito vale quanto valgono i casi: senza casi reali e difficili, non si può stabilire che la soluzione regga.
- Non serve a testare codice destinato al rilascio né a produrre una prima versione da conservare.
- Non conserva alcun codice: ciò che merita di essere tenuto diventa un'attività del piano.

## Skill correlate

- **Si combina con**: [`work-plan`](../work-plan/README.md): mette il dubbio per primo nel piano, con la relativa soglia.
- **Si combina con**: [`domain-research`](../domain-research/README.md): risponde prima alle domande per cui basta una pagina.
- **Workflow**: [Progettare, pianificare, realizzare](../../README.md#design-plan-and-build): mettere alla prova ciò che potrebbe far cadere il progetto.
