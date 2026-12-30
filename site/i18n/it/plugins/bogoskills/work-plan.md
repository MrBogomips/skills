---
source: "skills/work-plan/README.md"
sourceHash: "ecc3d8e879df1175"
summary: "Trasforma un design approvato in un breve piano di incrementi utilizzabili singolarmente, con la parte incerta per prima, e si ferma in attesa della tua approvazione."
---

# work-plan

`work-plan` trasforma un design che hai approvato in un piano di circa una pagina: incrementi utilizzabili ciascuno da solo, la parte più incerta per prima e, per ogni attività, il risultato e la prova che funziona. Conclude con un breve messaggio da approvare e non avvia nulla senza il tuo consenso.

## Perché

Un piano dettagliato sembra rassicurante ma invecchia male: al primo imprevisto le pagine successive non sono più valide. Nella pratica da cui nasce questa skill, un piano da 425 righe ha lasciato il posto a piani da 55 e 33. La skill dettaglia solo l'incremento successivo e mette alla prova ciò che potrebbe far naufragare il lavoro prima di costruirci sopra qualsiasi cosa. Ogni punto del design confluisce in un'attività o in un elenco di ciò che non verrà fatto, così nulla sparisce senza che nessuno se ne accorga.

## Installazione

```bash
npx skills add MrBogomips/skills --skill work-plan
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `work-plan` anziché `bogoskills:work-plan`.

## Uso

```text
/bogoskills:work-plan
```

Puoi anche chiederlo a parole tue («pianifica questo», «suddividi in attività»). Per lavori di medie dimensioni, con un design di una pagina, approvi design e piano insieme.

## Input e output

Legge il design nella cartella di lavoro `changes/<name>/` (o in una cartella `work/<name>/` o `design-<name>/` di una versione precedente), con le relative decisioni, ricerche e prove, oltre alle istruzioni del progetto e a `DoD.md`. Nella stessa cartella scrive `plan.md` e aggiorna `status.md`. La cartella va dove il progetto conserva i documenti di lavoro; se il progetto non lo indica, la skill propone una posizione una sola volta e registra la tua risposta nel file delle istruzioni.

## Requisiti

Un modello di classe Opus.

## Limiti

- Richiede un design che hai approvato e si ferma se manca; solo un design di una pagina può essere approvato insieme al piano.
- Se il progetto ha un proprio metodo di pianificazione, lascia il compito a quello.
- Non fornisce date, stime o roadmap.

## Skill correlate

- **Si combina con**: [`solution-shaping`](../solution-shaping/README.md): progetta la soluzione da cui parte il piano.
- **Si combina con**: [`work-execution`](../work-execution/README.md): esegue il piano dopo che lo hai approvato.
- **Si combina con**: [`feasibility-trial`](../feasibility-trial/README.md): mette alla prova il dubbio che il piano pone al primo posto.
- **Workflow**: [Progettare, pianificare, realizzare](../../README.md#design-plan-and-build): trasforma il design approvato in incrementi.
