---
source: "skills/root-cause/README.md"
sourceHash: "7dcff754b66b49ff"
summary: "Individua perché qualcosa non funziona prima di fare modifiche, corregge il problema alla radice, cerca lo stesso errore altrove e aggiunge un test per evitare che si ripresenti."
---

# root-cause

`root-cause` affronta un bug, un test che fallisce o un comportamento imprevisto. Prima riproduce il problema e ne individua la causa; solo allora modifica il codice, sia lì sia negli altri punti in cui lo stesso errore si ripete, e aggiunge un test per ciascuna correzione. Il report indica cosa ha causato il problema, quali elementi lo dimostrano e cosa non è provato.

## Perché

Gli agenti sono bravi a trovare la causa di un difetto, ma è facile che tralascino lo stesso errore ripetuto altrove: in uno dei tre difetti reali che abbiamo provato senza la skill, tutti e tre gli agenti lo hanno segnalato, ma lo hanno lasciato dov'era. Qui cercarlo è un passaggio previsto: le correzioni minori si applicano subito, mentre le altre si propongono spiegandone il motivo.

Un difetto che non si riesce a riprodurre non si corregge alla cieca. Un test che fallisce in modo intermittente si misura prima e dopo la correzione, anziché rieseguirlo finché non passa.

## Installazione

```bash
npx skills add MrBogomips/skills --skill root-cause
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `root-cause` invece di `bogoskills:root-cause`.

## Uso

```text
/bogoskills:root-cause il totale della fattura è dieci volte troppo alto
```

Restituisce la correzione, il relativo test e il report. Se chiedi solo perché qualcosa non funziona, si ferma alla causa e propone la correzione.

Raramente occorre invocarla per nome: l'agente la avvia da solo quando segnali che qualcosa non va («X non funziona, sistemalo», «questo test ogni tanto fallisce»). Non è pensata per un refuso né quando la causa è già evidente.

## Input e output

Legge l'errore, i log, il codice e la sua cronologia, lavorando su copie dei dati.

Lascia nel codice le correzioni e i relativi test, incluse quelle minori nei file che non hai menzionato, e scrive un breve report nella conversazione. Se non riesce a riprodurre un difetto, lascia al massimo ciò che serve a evidenziarlo la prossima volta, come una riga di log. Quando il difetto riguarda un lavoro aperto, aggiunge una riga a `changes/<name>/progress.md`; altrimenti non crea alcun documento. Esegue il commit solo come richiesto dal progetto o da te.

## Requisiti

- Un modello di classe Sonnet o superiore.
- Una shell e tutto il necessario per eseguire il programma e i suoi test.

## Limiti

- Dopo tre tentativi di correzione falliti, si ferma e ridiscute il progetto con te.
- Propone, senza applicarle, le correzioni non minori o quelle che toccano i dati, un altro repository o un comportamento che potrebbe essere intenzionale.
- Quando la causa è esterna al codice, mostra le prove e gestisce il caso con un messaggio chiaro, ma non può correggerla.

## Skill correlate

- **Si combina con**: [`work-execution`](../work-execution/README.md): per un difetto che emerge durante l'esecuzione di un piano.
