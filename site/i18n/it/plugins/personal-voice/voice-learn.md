---
source: "personal-voice/skills/voice-learn/README.md"
sourceHash: "8b7e2546fedfed5c"
summary: "Registra come scrivi, a partire dalle tue revisioni delle bozze di Claude e dai testi che hai scritto in autonomia, sotto forma di osservazioni in attesa di verifica nel tuo profilo di voce."
---

# voice-learn

`voice-learn` registra come scrivi. Confronta le bozze di Claude con le versioni che hai effettivamente usato, prende nota delle correzioni dirette come "Non scrivo mai 'altresì'" e legge i testi che hai scritto senza IA. Ogni abitudine diventa un'osservazione in attesa di verifica nel tuo profilo di voce. Registra senza chiedere e non modifica mai alcuna regola.

## Perché

Le modifiche che apporti a una bozza rivelano la tua voce meglio di qualsiasi descrizione, ma vanno perse non appena invii il testo. `voice-learn` le conserva senza interrompere il tuo lavoro e segnala ciò che ha registrato in un'unica riga.

- Registra solo lo stile (tono, scelta delle parole, punteggiatura, struttura e abitudini degli LLM che rimuovi), mai correzioni di fatti, cifre, date, nomi o ambito.
- Contano solo le tue modifiche. Gli interventi di Claude sul tuo testo, come la correzione di bozze o la riscrittura, non diventano mai tue preferenze.
- Nulla di ciò che viene appreso da un testo personale entra in un archivio di progetto.

## Casi d'uso

### Avviare il profilo da testi scritti da te

**Contesto:** Il tuo profilo è vuoto e hai alcune email che hai scritto senza IA.

**Azione:** Incollale e scrivi: "Ecco tre email che ho scritto di persona a dei clienti, senza IA. Impara il mio stile da queste."

**Risultato:** Un'osservazione per ogni abitudine comune alle email, citandole tutte e tre come riscontro, più brevi estratti salvati in `exemplars/` nel tuo archivio globale.

### Correggere una parola una sola volta

**Contesto:** La nota di Claude per i tuoi colleghi contiene "inoltre", una parola che non usi mai.

**Azione:** Rispondi: "Non scrivere 'inoltre', non lo uso mai."

**Risultato:** Il testo corretto, seguito da un'unica riga che indica la nuova osservazione e il file del profilo di destinazione.

### Imparare da un file che hai modificato

**Contesto:** Claude ha scritto `q3-summary.md` per il tuo team e tu lo hai rivisto nel tuo editor.

**Azione:** Di' a Claude: "Ho modificato q3-summary.md, dagli un'occhiata."

**Risultato:** Osservazioni che registrano le tue modifiche di stile, come la formula di chiusura che hai scelto, senza modificare il file stesso.

## Uso

Claude carica `personal-voice:voice-learn` automaticamente quando rivedi un testo che ha scritto durante la sessione: incolla la versione che hai inviato, modifica il file e avvisa Claude, oppure indica direttamente una correzione. Puoi anche condividere testi che hai scritto senza IA (incollati o come file) e chiedere a Claude di imparare il tuo stile da quelli. La skill non accetta argomenti.

Dopo la registrazione, vedi un'unica riga:

```text
Voice profile: recorded 2 observations — global › languages/en.md (new), project › glossary.md (+1 evidence).
```

Quando ci sono abbastanza osservazioni in sospeso, una seconda riga suggerisce di eseguire [`voice-maintain`](../voice-maintain/README.md). Alla chiusura della sessione, `voice-learn` registra eventuali revisioni tralasciate e mostra un riepilogo di al massimo due righe.

La prima volta che compare un termine specifico del progetto, la skill propone di creare un archivio di progetto e spiega cosa comporta mantenerlo personale o versionarlo.

## Input e output

- **Richiede:** Per una revisione, sia la bozza sia la tua versione (con la bozza generata nella sessione corrente, oppure entrambe le versioni fornite da te). Per i tuoi testi, materiale scritto da te senza IA.
- **Produce:** Osservazioni in `observations.md` (nell'archivio globale o nella cartella `.personal-voice/` del progetto), estratti dei tuoi testi in `exemplars/` nell'archivio globale e una nuova cartella `.personal-voice/` creata solo dopo una tua conferma.

Questi file sono descritti nel [formato dell'archivio](../../shared/store-format.md).

## Requisiti

Il plugin `personal-voice` con `store_dir` configurato. Finché `store_dir` non è impostato, `voice-learn` spiega come configurarlo e non scrive nulla.

## Limiti

- `voice-learn` apprende solo all'interno di una sessione di Claude Code. Le revisioni effettuate in seguito, come le modifiche a un'email già inviata, non vengono acquisite a meno che tu non fornisca entrambe le versioni.
- Senza la bozza originale, `voice-learn` non effettua alcun confronto e non registra nulla da quel testo.
- Un testo nato come bozza dell'IA conta come revisione, non come testo scritto da te.
- Qualsiasi modifica che potrebbe riguardare sia lo stile sia il contenuto viene ignorata.
- Gli esempi non includono mai nomi di clienti o di progetti. Se un testo non contiene passaggi privi di questi nomi, `voice-learn` registra le osservazioni ma non salva alcun esempio.
