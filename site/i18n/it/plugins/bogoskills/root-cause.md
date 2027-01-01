---
source: "plugins/bogoskills/skills/root-cause/README.md"
sourceHash: "34588c920fd06ef1"
summary: "Prima di qualsiasi modifica trova perché qualcosa non funziona, poi corregge la causa dove nasce e cerca lo stesso errore altrove, con un test che gli impedisce di ripresentarsi."
---

# root-cause

`root-cause` si occupa di un bug, di un test che fallisce o di un comportamento inatteso. Riproduce il malfunzionamento e trova la causa prima di modificare il codice. Poi corregge la causa, lì e ovunque sia stato fatto lo stesso errore, con un test per ogni correzione. Il report dice che cosa ha causato il malfunzionamento, che cosa lo dimostra e che cosa non è provato.

## Perché

Gli agenti sono bravi a trovare la causa di un difetto, ma lasciano facilmente lo stesso errore in altri punti. In uno dei tre difetti reali usati nelle prove, tutti e tre gli agenti che lavoravano senza la skill hanno segnalato l'errore ripetuto e lo hanno lasciato dov'era; con la skill, tutti e tre lo hanno corretto. Per la skill, cercare l'errore ripetuto è un passo del lavoro: fa subito le correzioni piccole e propone le altre, con il motivo.

La skill non corregge alla cieca un difetto che non riesce a riprodurre. Se un test fallisce ogni tanto, lo misura prima e dopo la correzione, invece di rieseguirlo finché non passa.

## Installazione

```bash
npx skills add MrBogomips/skills --skill root-cause
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `root-cause` invece di `bogoskills:root-cause`.

## Uso

```text
/bogoskills:root-cause the total of the invoice is ten times too high
```

Ottieni la correzione, il suo test e il report. Se chiedi solo perché qualcosa non funziona, la skill si ferma alla causa e propone la correzione.

Di rado serve nominarla: l'agente la avvia da solo quando dici che qualcosa non funziona («X non funziona, sistemalo», «questo test ogni tanto fallisce»). Non serve per un refuso, né per un difetto la cui causa è già stata dimostrata.

## Input e output

La skill legge l'errore, i log, il codice e la sua cronologia, e lavora su copie dei tuoi dati. Lascia nel codice le correzioni e i loro test, comprese le correzioni piccole in file che non hai nominato, e un breve report nella conversazione. Se non riesce a riprodurre un difetto, lascia al massimo qualcosa che lo mostrerà la prossima volta, come una riga di log. Quando il difetto appartiene a un lavoro aperto, aggiunge una riga a `changes/<name>/progress.md`; altrimenti non crea alcun documento. Fa commit solo come chiedi tu o il tuo progetto.

## Requisiti

- Un modello di classe Sonnet o superiore.
- Una shell e ciò che serve per eseguire il programma e i suoi test.

## Limiti

- Dopo tre correzioni fallite si ferma e discute il design con te.
- Propone, senza farle, le correzioni che non sono piccole o che toccano i tuoi dati, un altro repository o un comportamento che potrebbe essere voluto.
- Quando la causa è fuori dal tuo codice, mostra le prove e gestisce il caso con un messaggio chiaro; la causa non può correggerla.
- Non ancora provati: l'arresto dopo tre correzioni fallite e una causa fuori dal tuo codice.

## Skill correlate

- **Si combina con**: [`work-execution`](../work-execution/README.md): per un difetto che emerge mentre si esegue un piano.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): trovare perché un controllo fallisce, quando la causa non è evidente.
