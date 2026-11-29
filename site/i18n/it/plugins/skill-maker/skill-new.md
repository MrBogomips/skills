---
source: "skill-maker/skills/skill-new/README.md"
sourceHash: "c0826cd833648e3f"
summary: "Verifica alla prova dei fatti se una nuova skill debba esistere, poi la fa scrivere ridotta all'essenziale con gli strumenti ufficiali di creazione."
---

# skill-new

Parte da un'idea e verifica prima di tutto se debba davvero diventare una skill. Fa eseguire il compito ad agenti che partono da zero, senza la skill, li valuta in base a un criterio di fallimento concordato in anticipo e si conclude con un via libera, una riformulazione o uno scarto. Ottenuto il via libera, fa scrivere la skill includendo solo ciò che le esecuzioni hanno dimostrato mancare e chiude con `skill-check`.

## Perché

Alla richiesta di creare una skill, un agente l'ha scritta subito in nove esecuzioni su nove, partendo da tre idee per cui la risposta corretta era lo scarto, nessuno script o una skill essenziale. In nessun caso ha provato prima a svolgere il compito senza la skill, e ogni esecuzione sull'idea "salva una nota" ha aggiunto uno script di oltre cento righe completo di test. skill-creator e plugin-dev aiutano a scrivere e testare una skill, ma nessuno dei due si chiede se debba esistere. skill-new mette questa domanda al primo posto, risponde sulla base delle esecuzioni (con lo scarto come esito predefinito) e poi usa quegli strumenti per ciò che sanno fare bene.

## Uso

```text
/skill-maker:skill-new <the skill idea, in a sentence>
```

- Prima di qualsiasi esecuzione approvi le richieste di test e ciò che conta come fallimento.
- Per il via libera, lo stesso fallimento deve verificarsi in almeno due esecuzioni: un risultato errato, esiti che variano da un'esecuzione all'altra, una deviazione costosa o un formato che non regge.
- Dopo il via libera, una skill essenziale viene scritta direttamente; una skill con flusso di lavoro passa a skill-creator, mentre hook, agenti e comandi passano a plugin-dev, ciascuno con un brief che include il regolamento.
- Uno scarto indica cosa fare in alternativa e viene registrato su una riga, così da poterlo riaprire.

## Requisiti

Il plugin `skill-maker`, su un modello di classe Sonnet o superiore. Si consigliano skill-creator e plugin-dev: vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- La baseline comporta un costo d'uso del modello: tre esecuzioni per ogni richiesta di test, due per una skill scorciatoia.
- Tre esecuzioni non intercettano un fallimento che si verifica una volta su dieci.
- Senza skill-creator o plugin-dev la skill viene scritta direttamente, con i test manuali del regolamento.