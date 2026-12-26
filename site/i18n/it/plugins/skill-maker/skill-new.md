---
source: "skill-maker/skills/skill-new/README.md"
sourceHash: "df4dbf9bbc38f657"
summary: "Stabilisce con una prova pratica se ha senso creare una nuova skill, distilla le tue procedure operative senza testarle e infine fa scrivere la skill."
---

# skill-new

Parte dall'idea per una skill e si chiede anzitutto se valga la pena crearla. Fa eseguire il compito ad agenti che partono da zero senza la skill, li valuta in base a un criterio di fallimento concordato in anticipo e si conclude con un esito: via libera, riformulazione o scarto. Una tua procedura operativa non viene messa alla prova: viene distillata in una scheda che approvi.

Dopo il via libera, la skill viene scritta includendo solo ciò che emerge dalle esecuzioni o dalla scheda, e poi verificata con `skill-check`.

## Perché

Alla richiesta di creare una skill, un agente l'ha scritta subito in nove esecuzioni su nove, su tre idee la cui soluzione corretta era lo scarto, l'assenza di script o una skill ridotta all'essenziale. In nessun caso ha provato prima a svolgere il compito senza la skill. skill-creator e plugin-dev aiutano a scrivere e testare una skill, ma nessuno dei due si chiede se debba esistere. skill-new mette questa domanda al primo posto e risponde con una prova pratica; lo scarto è l'esito predefinito.

Una procedura che conosci solo tu, come un report mensile con le relative verifiche o la pubblicazione di un video, fa eccezione: nessun modello potrebbe superare quella prova. In quel caso il valore sta nel garantire che ogni esecuzione segua gli stessi passaggi e che la procedura cambi solo quando lo decidi tu.

## Uso

```text
/skill-maker:skill-new <the skill idea, in a sentence>
```

- Prima che parta qualsiasi esecuzione, approvi le richieste di test e cosa conta come fallimento.
- Per una procedura operativa approvi invece la scheda: cosa resta fisso, cosa cambia ogni volta, le verifiche e le tue revisioni. Esegui il comando al termine della sessione in cui hai svolto il lavoro, oppure indica gli output precedenti.
- Per il via libera serve lo stesso fallimento in almeno due esecuzioni.
- Dopo il via libera, viene scritta una skill ridotta all'essenziale, direttamente o tramite skill-creator o plugin-dev, con un brief che include il regolamento di creazione.
- Se hai fretta, chiedi la verifica a richiesta singola. Se chiedi di saltare la verifica, viene scritta una skill ridotta all'essenziale senza registrare alcun esito, e `skill-check` segnala la verifica mancante.
- Lo scarto indica cosa fare in alternativa e viene registrato su una sola riga, così da poter essere riaperto.

## Input e output

L'esito viene registrato insieme al materiale di test del progetto, dove indicato dai file di istruzioni o dove concordato: per impostazione predefinita, un via libera o una riformulazione in cima a `tests/scenarios/<skill>/baseline.md` e uno scarto come riga singola in `tests/scenarios/dropped.md`. Per una procedura operativa, `baseline.md` conserva la scheda approvata. Dopo il via libera, la nuova skill viene scritta dove il progetto conserva le proprie skill.

## Requisiti

Il plugin `skill-maker`, su un modello di classe Sonnet o superiore. Si consigliano skill-creator e plugin-dev: consulta il [README del plugin](../../README.md#recommended-tools).

## Limiti

- La baseline consuma risorse del modello: tre esecuzioni per ogni richiesta di test, due per una skill scorciatoia.
- Tre esecuzioni non intercettano un errore che si verifica una volta su dieci.
- I percorsi tramite skill-creator e plugin-dev non sono ancora stati testati.
- Senza skill-creator o plugin-dev la skill viene scritta direttamente, con i test manuali previsti dal regolamento di creazione.

## Skill correlate

- **Si combina con**: [`skill-check`](../skill-check/README.md): verifica la nuova skill rispetto al regolamento di creazione una volta scritta.
- **Si combina con**: [`skill-readme`](../skill-readme/README.md): prepara la bozza del README pubblico della nuova skill.
- **Workflow**: [Creare una nuova skill](../../../README.md#create-a-new-skill): stabilisci con una prova pratica se la skill debba esistere, poi falla scrivere.
