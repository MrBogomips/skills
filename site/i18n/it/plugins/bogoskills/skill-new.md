---
source: "skills/skill-new/README.md"
sourceHash: "e206d41e2aa58aaf"
summary: "Stabilisce tramite prove se una nuova skill debba esistere, formalizza le tue procedure operative senza prove preliminari e poi fa scrivere la skill."
---

# skill-new

Parte da un'idea e verifica prima di tutto se abbia senso trasformarla in una skill. Fa eseguire il compito a nuovi agenti privi della skill e ne valuta i risultati in base a un criterio di fallimento concordato in anticipo. L'esito è il via libera, una riformulazione o lo scarto. Per una tua procedura operativa non esegue prove: la formalizza in una scheda che approvi.

Dopo il via libera, fa scrivere la skill includendo solo ciò che le esecuzioni o la scheda richiedono, poi la verifica con `skill-check`.

## Perché

Alla richiesta di creare una skill, un agente l'ha scritta subito in nove esecuzioni su nove, per tre idee la cui risposta corretta era lo scarto, nessuno script o una skill essenziale. In nessun caso ha prima provato a eseguire il compito senza la skill. skill-creator e plugin-dev aiutano a scrivere e testare una skill, ma nessuno dei due verifica se debba esistere. skill-new mette questa domanda al primo posto e risponde tramite esecuzioni, con lo scarto come esito predefinito.

Fa eccezione una procedura che conosci solo tu, come un report mensile con le relative verifiche o la pubblicazione di un video: nessun modello potrebbe superare quella prova. In quel caso il valore è che ogni esecuzione segue gli stessi passaggi e la procedura cambia solo quando lo decidi tu.

## Utilizzo

```text
/bogoskills:skill-new <the skill idea, in a sentence>
```

- Si avvia anche con una normale richiesta: "crea una skill che scriva le nostre note di rilascio".
- Se hai già qualcosa che svolge quel compito, lo segnala e si ferma.
- **Per la maggior parte delle idee**, approvi i prompt di test e ciò che conta come fallimento prima di qualsiasi esecuzione. Per il via libera serve un fallimento che si ripete; poi skill-new fa scrivere la skill in forma essenziale. In caso di scarto, indica cosa fare in alternativa.
- **Per una procedura operativa**, approvi invece la scheda: cosa è fisso, cosa cambia ogni volta, le verifiche e le tue revisioni. Avvia skill-new al termine della sessione in cui hai svolto il lavoro, indica output precedenti oppure descrivi la procedura e rispondi alle domande.
- Per modificare una procedura, avvia di nuovo skill-new: vale la stessa approvazione.
- Se hai fretta, chiedi la verifica preliminare con un solo prompt di test. Se salti la verifica preliminare, `skill-check` lo segnala. Non puoi invece saltare l'approvazione della scheda di una procedura.

## Input e output

skill-new registra l'esito insieme al materiale di test del progetto, dove indicato dai file di istruzioni o dove concordato: per impostazione predefinita, scrive un via libera o una riformulazione in cima a `tests/scenarios/<skill>/baseline.md` e uno scarto su una sola riga in `tests/scenarios/dropped.md`. Per una procedura operativa, `baseline.md` contiene la scheda approvata. Dopo il via libera, la nuova skill viene scritta dove il progetto conserva le proprie skill.

## Requisiti

Il plugin `bogoskills`, su un modello di classe Sonnet o superiore, e Python 3.9 o versioni successive per l'esecuzione finale di `skill-check`. Si consigliano skill-creator e plugin-dev: consulta il [README del plugin](../README.md#recommended-tools).

## Limitazioni

- La verifica preliminare ha un costo di utilizzo del modello: tre esecuzioni per ogni prompt di test, due per una skill scorciatoia e altrettante con la skill. Per una procedura il costo è la riesecuzione di un caso precedente.
- Tre esecuzioni non intercettano un fallimento che si verifica una volta su dieci.
- I percorsi tramite skill-creator e plugin-dev non sono ancora stati testati, così come la formalizzazione di una procedura a partire dalla sessione in cui hai svolto il lavoro: le esecuzioni registrate partivano da file.
- Senza skill-creator o plugin-dev la skill viene scritta direttamente, con i test manuali del regolamento di scrittura.

## Skill correlate

- **Si abbina a**: [`skill-check`](../skill-check/README.md): verifica la nuova skill rispetto al regolamento di scrittura una volta creata.
- **Si abbina a**: [`skill-readme`](../skill-readme/README.md): redige la bozza del README pubblico della nuova skill.
- **Flusso di lavoro**: [Creare una nuova skill](../../README.md#create-a-new-skill): stabilisci tramite prove se la skill debba esistere o formalizza una tua procedura, poi falla scrivere.
