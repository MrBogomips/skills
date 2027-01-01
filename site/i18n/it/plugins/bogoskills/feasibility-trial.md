---
source: "plugins/bogoskills/skills/feasibility-trial/README.md"
sourceHash: "4395d1f3865547b4"
summary: "Mette alla prova, con codice usa e getta, un dubbio che potrebbe far cadere un design: usa casi difficili e una soglia scritta in anticipo, e dice che cosa la prova non dimostra."
---

# feasibility-trial

`feasibility-trial` scioglie, con codice usa e getta, un dubbio che potrebbe far cadere un design. La soglia si scrive prima della prima esecuzione, tra i casi ci sono quelli difficili e i candidati si confrontano con ciò che usi oggi o con l'originale. Un solo file riporta l'esito, i suoi numeri, che cosa dovrebbe cambiare nel design e che cosa non è stato dimostrato.

## Perché

Un esperimento rapido può riuscire per i motivi sbagliati: i casi sono facili, oppure la soglia si sposta una volta visti i numeri. Qui la soglia non si sposta, e un risultato appena sotto non regge. Gli errori di cui nessuno viene avvisato pesano più della media, e i casi peggiori sono riportati insieme agli altri. Il codice si butta anche quando funziona, così una prova non diventa mai il prodotto per sbaglio.

## Installazione

```bash
npx skills add MrBogomips/skills --skill feasibility-trial
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `feasibility-trial` invece di `bogoskills:feasibility-trial`.

## Uso

```text
/bogoskills:feasibility-trial can the scanner read our oldest labels?
```

Puoi anche chiederlo con parole tue («provalo prima di costruirci sopra», «quale di questi due è abbastanza buono?»). Un candidato che manda dati fuori dalla tua macchina o che costa denaro non viene eseguito finché non lo approvi. Dove le misure non bastano, come per una voce o un'immagine, giudichi tu i risultati, alla cieca e tutti insieme, su una sola pagina.

## Input e output

La skill legge il design e il piano nella cartella di lavoro, `changes/<name>/`, e ne prende la soglia; quando non ne hanno una, la fissa lei e la segna come propria. Se non c'è ancora una cartella di lavoro, ne crea una dove il tuo progetto tiene i documenti di lavoro; se il progetto non dice dove, propone una posizione una sola volta e registra la tua risposta.

Scrive `trial-<doubt>.md` nella cartella di lavoro: il criterio con la sua data, i casi, i risultati, l'esito (regge, non regge, serve altro) e ciò che occorre per ripetere la prova. Aggiunge il file all'elenco in `status.md` e non modifica né il design né il piano: ti dice che cosa dovrebbe cambiare.

## Requisiti

- Un modello di classe Sonnet o superiore.
- Una shell e tutto ciò che serve ai candidati per funzionare.

## Limiti

- L'esito vale quanto valgono i casi: se nessuno è reale e difficile, la prova non può dire che la soluzione regge.
- Non serve a testare codice destinato al rilascio, né a costruire una prima versione da tenere.
- Non conserva codice: ciò che merita di essere tenuto diventa un'attività del piano.

## Skill correlate

- **Si combina con**: [`solution-shaping`](../solution-shaping/README.md): porta l'esito nel design.
- **Si combina con**: [`work-plan`](../work-plan/README.md): mette il dubbio per primo nel piano, con la sua soglia.
- **Si combina con**: [`domain-research`](../domain-research/README.md): risponde prima alle domande a cui può rispondere una pagina.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): provare ciò che potrebbe far cadere il design.
