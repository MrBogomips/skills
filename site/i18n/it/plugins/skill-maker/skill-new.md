---
source: "skill-maker/skills/skill-new/README.md"
sourceHash: "c0826cd833648e3f"
summary: "Stabilisce tramite prove se una nuova skill debba esistere, poi la fa scrivere ridotta all'essenziale con gli strumenti di creazione ufficiali."
---

# skill-new

Prende l'idea per una skill e verifica innanzitutto se debba davvero diventare una skill. Fa eseguire il
compito a nuovi agenti privi della skill, valutandoli rispetto a un criterio di fallimento concordato in
anticipo, e si conclude con un via libera, una riformulazione o uno scarto. Dopo il via libera, fa
scrivere la skill includendo solo ciò che è risultato mancante durante le esecuzioni, e chiude con
`skill-check`.

## Perché

Alla richiesta di creare una skill, un agente l'ha scritta immediatamente in nove esecuzioni su nove, su
tre idee per cui la risposta corretta era lo scarto, nessuno script o una skill essenziale: in nessun
caso ha prima provato a svolgere il compito senza la skill, e ogni esecuzione sull'idea "salva una nota"
ha aggiunto uno script di oltre cento righe completo di test. skill-creator e plugin-dev aiutano a
scrivere e testare una skill, ma nessuno dei due si chiede se debba esistere. skill-new mette questa
domanda al primo posto e risponde attraverso le esecuzioni, con lo scarto come esito predefinito, per
poi usare quegli strumenti per ciò che sanno fare bene.

## Uso

```text
/skill-maker:skill-new <the skill idea, in a sentence>
```

- Approvi le richieste di test e ciò che costituisce un fallimento prima di qualsiasi esecuzione.
- Per il via libera lo stesso fallimento deve verificarsi in almeno due esecuzioni: un risultato errato,
  risultati che variano tra le esecuzioni, una deviazione costosa o un formato che non regge.
- Dopo il via libera, una skill essenziale viene scritta direttamente; una skill con un flusso di lavoro
  passa a skill-creator, mentre hook, agenti e comandi passano a plugin-dev, ciascuno con un brief che
  include il regolamento.
- Uno scarto è accompagnato da cosa fare in alternativa e viene registrato in una riga, così da poter
  essere riaperto.

## Requisiti

Il plugin `skill-maker`, su un modello di classe Sonnet o superiore. Si consigliano skill-creator e
plugin-dev: vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- La baseline comporta un costo di utilizzo del modello: tre esecuzioni per ogni richiesta di test, due
  per una skill scorciatoia.
- Tre esecuzioni non intercettano un fallimento che si verifica una volta su dieci.
- Senza skill-creator o plugin-dev la skill viene scritta direttamente, con i test manuali del
  regolamento.
