---
source: "plugins/personal-voice/skills/voice-learn/README.md"
sourceHash: "50d6e98dd6b38b95"
summary: "Registra come scrivi, ricavandolo dalle revisioni che fai alle bozze di Claude e dai testi scritti da te, in osservazioni che restano nel profilo di voce in attesa della tua revisione."
---

# voice-learn

`voice-learn` registra come scrivi. Confronta le bozze di Claude con le versioni che hai davvero usato, prende nota delle correzioni dirette come «Non scrivo mai "altresì"» e legge i testi che hai scritto senza IA. Ogni abitudine diventa un'osservazione nel tuo profilo di voce, in attesa della tua revisione. Registra senza chiedere e non cambia mai una regola.

## Perché

Le modifiche che fai a una bozza mostrano la tua voce meglio di qualsiasi descrizione, eppure vanno perse appena invii il testo. `voice-learn` le conserva senza interrompere il tuo lavoro e dice in una sola riga che cosa ha registrato.

- Registra solo lo stile (tono, scelta delle parole, punteggiatura, struttura e le abitudini degli LLM che togli), mai le correzioni a fatti, cifre, date, nomi o ambito.
- Contano solo le tue modifiche. Quelle che Claude fa al tuo testo, per esempio quando ne corregge i refusi o lo riscrive, non diventano mai tue preferenze.
- Nulla di ciò che impara da un testo personale entra in un archivio di progetto.

## Casi d'uso

### Avviare il profilo con testi scritti da te

**Contesto:** il tuo profilo è vuoto e hai delle email scritte senza IA.

**Azione:** incollale e scrivi: «Ecco tre email che ho scritto io a dei clienti, senza IA. Impara il mio stile da queste.»

**Risultato:** un'osservazione per ogni abitudine comune alle email, con tutte e tre citate come prova, più brevi estratti salvati in `exemplars/` nel tuo archivio globale.

### Correggere una parola una volta sola

**Contesto:** la nota di Claude ai tuoi colleghi contiene «inoltre», una parola che non usi mai.

**Azione:** rispondi: «Non scrivere "inoltre", non lo uso mai.»

**Risultato:** una sola riga che indica la nuova osservazione e il file del profilo a cui è destinata, seguita dal testo corretto.

### Imparare da un file che hai modificato

**Contesto:** Claude ha scritto `q3-summary.md` per il tuo team e tu l'hai rivisto nel tuo editor.

**Azione:** di' a Claude: «Ho modificato `q3-summary.md`, dagli un'occhiata.»

**Risultato:** osservazioni che colgono le tue modifiche di stile, come la chiusura che hai scelto. Il file resta intatto.

## Uso

Claude carica automaticamente `personal-voice:voice-learn` quando rivedi un testo che ha scritto durante la sessione: incolla la versione che hai inviato, modifica il file e avvisa Claude, oppure indica direttamente una correzione. Puoi anche condividere testi che hai scritto senza IA (incollati o come file) e chiedere a Claude di imparare da quelli il tuo stile. La skill non accetta argomenti.

Dopo la registrazione vedi una sola riga:

```text
Voice profile: recorded 2 observations — global › languages/en.md (new), project › glossary.md (+1 evidence).
```

Quando le osservazioni in attesa sono abbastanza, o l'ultima manutenzione risale a molto tempo fa, una seconda riga suggerisce di eseguire [`voice-maintain`](../voice-maintain/README.md). Se nella sessione è stata usata una skill di `personal-voice`, quando dici di aver finito `voice-learn` registra le revisioni che le erano sfuggite, stampa un riepilogo di due righe al massimo e propone la manutenzione quando è il momento.

La prima volta che compare un termine specifico del progetto, la skill propone di creare un archivio di progetto e spiega che cosa comporta tenerlo personale o versionarlo.

## Input e output

- **Le serve:** per una revisione, sia la bozza sia la tua versione (la bozza può venire da questa sessione, oppure fornisci tu entrambe le versioni). Per i tuoi testi, materiale che hai scritto senza IA.
- **Lascia:** osservazioni in `observations.md` (nell'archivio globale o nella `.personal-voice/` del progetto), estratti dei tuoi testi in `exemplars/` nell'archivio globale e una nuova cartella `.personal-voice/`, creata solo dopo la tua conferma. Se l'archivio di progetto è personale e si trova in un repository git, la skill aggiunge anche una riga `.personal-voice/` al file di esclusione del repository, una modifica per cui ti viene chiesto il permesso.

Questi file sono descritti nel [formato dell'archivio](../../shared/store-format.md).

## Requisiti

Il plugin `personal-voice` con [`store_dir`](../../README.md#configuration) configurata. Finché `store_dir` non è impostata, `voice-learn` spiega come configurarla e non scrive nulla.

## Limiti

- `voice-learn` impara solo dentro una sessione di Claude Code. Le revisioni che fai dopo, come le modifiche a un'email già inviata, non vengono colte a meno che tu non dia entrambe le versioni.
- Senza la bozza originale, `voice-learn` non fa alcun confronto e non registra nulla da quel testo.
- Un testo nato come bozza dell'IA conta come revisione, non come testo scritto da te.
- Ogni modifica che potrebbe riguardare tanto lo stile quanto il contenuto viene saltata.
- Gli estratti non contengono mai nomi di clienti o di progetti. Se tutti i passaggi di un testo ne contengono, `voice-learn` registra le osservazioni ma non salva alcun estratto.

## Skill correlate

- **Si combina con**: [`voice-maintain`](../voice-maintain/README.md): trasforma in regole approvate le osservazioni che `voice-learn` ha registrato.
- **Si combina con**: [`voice-write`](../voice-write/README.md): scrive le bozze di cui `voice-learn` registra le revisioni.
- **Workflow**: [Scrivere con la propria voce e mantenerla aggiornata](../../../../README.md#write-in-your-voice-and-keep-it-current): registrare come hai rivisto un testo scritto per te.
