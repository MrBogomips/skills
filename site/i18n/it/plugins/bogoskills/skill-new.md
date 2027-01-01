---
source: "plugins/bogoskills/skills/skill-new/README.md"
sourceHash: "63bc3b8dcd498a4b"
summary: "Decide con una prova se una nuova skill debba esistere, distilla senza prova le tue procedure operative, poi fa scrivere la skill."
---

# skill-new

Prende l'idea di una skill e per prima cosa si chiede se debba davvero diventare una skill. Nella verifica preliminare fa svolgere l'attività ad agenti nuovi, senza la skill, e ne valuta i risultati in base a un criterio di fallimento che approvi in anticipo. L'esito è un via libera, una riformulazione o uno scarto. Una tua procedura operativa non viene messa alla prova: è distillata in una scheda che approvi.

Dopo un via libera, la skill viene scritta includendo solo ciò che le esecuzioni o la scheda richiedono, e poi controllata con `skill-check`.

## Perché

Alla richiesta di creare una skill, un agente l'ha scritta subito in nove esecuzioni su nove: in nessuna ha prima provato l'attività senza la skill. Le idee erano tre, e la risposta giusta era uno scarto, nessuno script o una skill essenziale. Una skill che non è mai servita costa comunque contesto in ogni sessione. `skill-new` si chiede per prima cosa se la skill debba esistere e risponde in base a delle esecuzioni, con lo scarto come esito predefinito.

Fa eccezione una procedura che conosci solo tu, come un report mensile con i suoi controlli o la pubblicazione di un video: nessun modello potrebbe superare quella prova. Lì il valore è che ogni esecuzione segue gli stessi passaggi, e che la procedura cambia solo quando lo decidi tu.

## Uso

```text
/bogoskills:skill-new <the skill idea, in a sentence>
```

- Per avviare `skill-new` basta anche una richiesta normale: «crea una skill che scrive le nostre note di rilascio».
- Quando qualcosa che hai già fa quel lavoro, lo dice e si ferma.
- **Per la maggior parte delle idee**, approvi le richieste di test e ciò che conta come fallimento prima di qualsiasi esecuzione. Per un via libera serve un fallimento che si ripete, e la skill viene poi scritta in forma essenziale. Uno scarto è accompagnato dall'indicazione di che cosa fare al posto della skill.
- **Per una procedura operativa**, approvi invece la sua scheda: che cosa è fisso, che cosa cambia ogni volta, i controlli e le tue revisioni. Chiedi la skill alla fine della sessione in cui il lavoro è stato fatto, indica dei risultati passati, oppure descrivi la procedura e rispondi alle domande.
- Per cambiare una procedura, chiedilo di nuovo: serve la stessa approvazione.
- Se hai fretta, chiedi la verifica preliminare con una sola richiesta di test. Se salti la verifica preliminare, `skill-check` lo segnala. L'approvazione della scheda di una procedura non si può saltare.

## Input e output

L'esito è registrato insieme al materiale di test del tuo progetto, nella posizione indicata dai suoi file di istruzioni o concordata con te. Per impostazione predefinita, un via libera o una riformulazione va in cima a `tests/scenarios/<skill>/baseline.md`, mentre uno scarto occupa una riga in `tests/scenarios/dropped.md`. Per una procedura operativa, `baseline.md` contiene la scheda approvata. Dopo un via libera, la nuova skill viene scritta dove il tuo progetto tiene le sue skill. Quando una tua skill esegue già la procedura, viene aggiornata quella.

## Requisiti

Il plugin `bogoskills`, su un modello di classe Sonnet o superiore, e Python 3.9 o successivo per il controllo finale con `skill-check`. skill-creator e plugin-dev sono consigliati: vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- La verifica preliminare ha un costo in uso del modello: tre esecuzioni per ogni richiesta di test, due per una skill scorciatoia, e altrettante con la skill. Per una procedura, il costo è la riesecuzione di un caso passato.
- Tre esecuzioni non colgono un fallimento che capita una volta su dieci.
- I percorsi che passano da skill-creator e plugin-dev non sono ancora stati provati, e nemmeno la distillazione di una procedura dalla sessione in cui il lavoro è stato fatto: le esecuzioni registrate partivano da file.
- Senza skill-creator o plugin-dev la skill viene scritta direttamente, con i test manuali del regolamento di scrittura.

## Skill correlate

- **Si combina con**: [`skill-check`](../skill-check/README.md): controlla la nuova skill rispetto al regolamento di scrittura, una volta scritta.
- **Si combina con**: [`skill-readme`](../skill-readme/README.md): stende la bozza del README pubblico della nuova skill.
- **Workflow**: [Creare una nuova skill](../../../../README.md#create-a-new-skill): decidere con una prova se la skill debba esistere, oppure distillare una tua procedura, poi farla scrivere.
