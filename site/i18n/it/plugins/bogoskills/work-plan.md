---
source: "plugins/bogoskills/skills/work-plan/README.md"
sourceHash: "e3f65516c008a403"
summary: "Trasforma un design approvato in un piano breve di incrementi, ciascuno utilizzabile da solo, con la parte più incerta per prima, e si ferma per la tua approvazione."
---

# work-plan

`work-plan` trasforma un design che hai approvato in un piano di circa una pagina: incrementi utilizzabili ciascuno da solo, la parte più incerta per prima e, per ogni attività, il risultato e la prova che funziona. Chiude con un breve messaggio da approvare e non avvia nulla senza il tuo sì.

## Perché

Un piano dettagliato sembra sicuro e invecchia male: al primo imprevisto le pagine successive sono sbagliate. Nella pratica da cui nasce questa skill, un piano di 425 righe ha lasciato il posto a piani di 55 e di 33. Un piano di `work-plan` dettaglia solo il prossimo incremento e mette alla prova ciò che potrebbe far fallire il lavoro prima che ci si costruisca sopra qualcosa. Ogni punto del design finisce in un'attività, in un incremento successivo o in un elenco di ciò che non si farà, così nulla sparisce senza che qualcuno se ne accorga.

## Installazione

```bash
npx skills add MrBogomips/skills --skill work-plan
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `work-plan` invece di `bogoskills:work-plan`.

## Uso

```text
/bogoskills:work-plan
```

Puoi anche chiederlo con parole tue («pianifica questo», «dividilo in attività»). Per un lavoro di media grandezza, con un design di una pagina, approvi il design e il piano insieme.

## Input e output

Legge il design nella cartella di lavoro, `changes/<name>/` (o in una cartella `work/<name>/` o `design-<name>/` più vecchia), con le sue decisioni, ricerche, prove e schermate (`mockup/`). Legge anche le istruzioni del progetto e `DoD.md`. Nella cartella di lavoro scrive `plan.md` e crea o aggiorna `status.md`. La cartella di lavoro va dove il tuo progetto tiene i documenti di lavoro; se il progetto non lo dice, la skill propone una posizione una sola volta e registra la tua risposta nel file di istruzioni del progetto.

## Requisiti

Un modello di classe Opus.

## Limiti

- Richiede un design che hai approvato e, se manca, si ferma; solo un design di una pagina può essere approvato insieme al piano.
- In un progetto che ha un proprio metodo di pianificazione, lascia la pianificazione a quel metodo.
- Non dà date, stime o roadmap.

## Skill correlate

- **Si combina con**: [`solution-shaping`](../solution-shaping/README.md): progetta la soluzione da cui parte il piano.
- **Si combina con**: [`work-execution`](../work-execution/README.md): esegue il piano dopo la tua approvazione.
- **Si combina con**: [`feasibility-trial`](../feasibility-trial/README.md): mette alla prova il dubbio che il piano affronta per primo.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): trasformare il design approvato in incrementi.
