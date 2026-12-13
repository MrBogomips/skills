---
source: "skill-maker/skills/skill-new/README.md"
sourceHash: "6da982b8da1e78b1"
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
- Per il via libera, lo stesso fallimento deve verificarsi in almeno due esecuzioni.
- Dopo il via libera, la skill viene scritta ridotta all'essenziale, direttamente oppure tramite skill-creator o plugin-dev, con un brief che include il regolamento.
- Se hai fretta, chiedi la verifica con una sola richiesta. Se chiedi di saltare la verifica, la skill viene scritta ridotta all'essenziale senza un esito registrato e `skill-check` segnala la verifica mancante.
- Uno scarto indica cosa fare in alternativa e viene registrato su una riga, così da poterlo riaprire.

## Input e output

L'esito viene registrato insieme al materiale di test del progetto, dove indicano i suoi file di istruzioni o dove concordi: per impostazione predefinita, un via libera o una riformulazione in cima a `tests/scenarios/<skill>/baseline.md` e uno scarto come una riga in `tests/scenarios/dropped.md`. Dopo il via libera, la nuova skill viene scritta dove il progetto tiene le sue skill.

## Requisiti

Il plugin `skill-maker`, su un modello di classe Sonnet o superiore. Si consigliano skill-creator e plugin-dev: vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- La baseline comporta un costo d'uso del modello: tre esecuzioni per ogni richiesta di test, due per una skill scorciatoia.
- Tre esecuzioni non intercettano un fallimento che si verifica una volta su dieci.
- I percorsi che passano da skill-creator e plugin-dev non sono ancora stati testati.
- Senza skill-creator o plugin-dev la skill viene scritta direttamente, con i test manuali del regolamento.

## Skill correlate

- **Si combina con**: [`skill-check`](../skill-check/README.md): verifica la nuova skill rispetto alle regole una volta scritta.
- **Si combina con**: [`skill-readme`](../skill-readme/README.md): stende la bozza del README pubblico della nuova skill.
- **Workflow**: [Creare una nuova skill](../../../README.md#create-a-new-skill): valutare con una prova pratica se la skill debba esistere, poi farla scrivere.
