---
source: "skill-maker/skills/skill-new/README.md"
sourceHash: "7d7b731caa23cad2"
summary: "Stabilisce con una prova pratica se ha senso creare una nuova skill, distilla le tue procedure operative senza passare dai test e infine fa scrivere la skill."
---

# skill-new

Parte dall'idea di una skill e valuta prima di tutto se debba davvero diventarlo. Fa eseguire il compito ad agenti che partono da zero, senza la skill, controlla i risultati in base a un criterio di fallimento concordato in anticipo e si conclude con un via libera, una riformulazione o lo scarto. Non mette alla prova le procedure operative personali: le distilla in una scheda che sottopone alla tua approvazione.

Dopo il via libera, la skill viene scritta includendo solo ciò che emerge dalle esecuzioni o dalla scheda e poi verificata con `skill-check`.

## Perché

Alla richiesta di creare una skill, un agente l'ha scritta subito in nove esecuzioni su nove, su tre idee per le quali la risposta corretta era lo scarto, l'assenza di script o una skill ridotta all'essenziale: in nessun caso ha provato prima a eseguire il compito senza la skill. skill-creator e plugin-dev aiutano a scrivere e testare una skill, ma nessuno dei due si chiede se debba esistere. skill-new mette questa domanda al primo posto e risponde con una prova pratica, tenendo lo scarto come esito predefinito.

Una procedura che conosci solo tu, come un report mensile con i relativi controlli o la pubblicazione di un video, fa eccezione: nessun modello potrebbe superare quella prova. In quel caso il valore sta nel fatto che ogni esecuzione segue gli stessi passaggi e la procedura cambia solo quando lo decidi tu.

## Uso

```text
/skill-maker:skill-new <the skill idea, in a sentence>
```

- Se qualcosa che hai già svolge lo stesso compito, lo segnala e si ferma.
- **Per la maggior parte delle idee**, approvi le richieste di test e ciò che conta come fallimento prima che parta qualsiasi esecuzione. Per il via libera serve un fallimento che si ripete, dopodiché viene scritta una skill ridotta all'essenziale. In caso di scarto, ti indica cosa fare in alternativa.
- **Per una procedura operativa**, approvi invece la scheda: cosa resta fisso, cosa cambia ogni volta, i controlli e le tue revisioni. Puoi fare la richiesta al termine della sessione in cui hai svolto il lavoro, indicare output passati oppure descrivere la procedura e rispondere alle domande. La skill conserva ogni scelta approvata.
- Per modificare una procedura, ripeti la richiesta: la skill viene aggiornata con lo stesso processo di approvazione.
- Se hai fretta, puoi chiedere la verifica su una sola richiesta. Se salti la verifica, `skill-check` lo segnala. Non puoi saltare l'approvazione della scheda di una procedura.

## Input e output

L'esito viene registrato insieme al materiale di test del progetto, dove indicato nei file di istruzioni o dove concordato: per impostazione predefinita, un via libera o una riformulazione viene inserito in cima a `tests/scenarios/<skill>/baseline.md`, mentre uno scarto occupa una riga in `tests/scenarios/dropped.md`. Per una procedura operativa, `baseline.md` contiene la scheda approvata. Dopo il via libera, la nuova skill viene salvata dove il progetto conserva le skill.

## Requisiti

Il plugin `skill-maker`, su un modello di classe Sonnet o superiore. Si consigliano skill-creator e plugin-dev: consulta il [README del plugin](../../README.md#recommended-tools).

## Limiti

- La verifica consuma chiamate al modello: tre esecuzioni per ogni richiesta di test (due per una skill scorciatoia) e altrettante con la skill attiva. Una procedura richiede la ripetizione di un caso passato.
- Tre esecuzioni non intercettano un errore che si verifica una volta su dieci.
- Il percorso tramite plugin-dev e l'estrazione di una procedura dalla sessione in cui hai svolto il lavoro non sono ancora stati testati: le esecuzioni registrate sono partite da file.
- Senza skill-creator o plugin-dev, la skill viene scritta direttamente, eseguendo i test manuali previsti dal regolamento di creazione.

## Skill correlate

- **Si combina con**: [`skill-check`](../skill-check/README.md): verifica che la nuova skill rispetti il regolamento di creazione una volta scritta.
- **Si combina con**: [`skill-readme`](../skill-readme/README.md): prepara la bozza del README pubblico della nuova skill.
- **Workflow**: [Creare una nuova skill](../../../README.md#create-a-new-skill): stabilisci con una prova pratica se la skill debba esistere oppure distilla una tua procedura, poi falla scrivere.
