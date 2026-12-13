---
source: "personal-voice/skills/voice-learn/README.md"
sourceHash: "d00e30adb1dc99c8"
summary: "Registra come scrivi, a partire dalle revisioni delle bozze di Claude e dai testi scritti in autonomia, salvando nel profilo di voce osservazioni in attesa che tu le riveda."
---

# voice-learn

`voice-learn` registra come scrivi. Confronta le bozze di Claude con le versioni che hai poi usato, prende nota delle correzioni dirette come "Non scrivo mai 'altresì'" e legge i testi che hai scritto senza IA. Ogni abitudine diventa un'osservazione nel profilo di voce, in attesa che tu la riveda. Registra senza chiedere e non modifica mai nessuna regola.

## Perché

Le modifiche che fai a una bozza rivelano la tua voce meglio di qualsiasi descrizione, ma vanno perse non appena invii il testo. `voice-learn` le conserva senza interrompere il lavoro e indica in una sola riga cosa ha registrato.

- Registra solo lo stile (tono, scelta delle parole, punteggiatura, struttura e abitudini degli LLM che elimini), mai correzioni di fatti, cifre, date, nomi o ambito.
- Contano solo le tue modifiche. Gli interventi di Claude sul tuo testo, come la correzione di bozze o la riscrittura, non diventano mai tue preferenze.
- Niente di quello che `voice-learn` impara da un testo personale entra in un archivio di progetto.

## Casi d'uso

### Avviare il profilo da testi scritti da te

**Contesto:** Il profilo è vuoto e hai alcune email scritte da te senza IA.

**Azione:** Incollale e scrivi: "Ecco tre email che ho scritto di persona a clienti, senza IA. Usale per imparare il mio stile."

**Risultato:** Un'osservazione per ogni abitudine comune alle email, con tutte e tre citate come riscontro, più brevi estratti salvati in `exemplars/` nell'archivio globale.

### Correggere una parola una sola volta

**Contesto:** La nota di Claude per i colleghi contiene "inoltre", una parola che non usi mai.

**Azione:** Rispondi: "Non scrivere 'inoltre', non lo uso mai."

**Risultato:** Una sola riga che indica la nuova osservazione e il file di destinazione nel profilo, seguita dal testo corretto.

### Imparare da un file che hai modificato

**Contesto:** Claude ha scritto `q3-summary.md` per il team e tu l'hai rivisto nell'editor.

**Azione:** Di' a Claude: "Ho modificato q3-summary.md, dagli un'occhiata."

**Risultato:** Osservazioni che registrano i tuoi interventi di stile, come la formula di chiusura che hai scelto, senza modificare il file.

## Uso

Claude carica automaticamente `personal-voice:voice-learn` quando rivedi un testo che ha scritto durante la sessione: incolla la versione che hai inviato, modifica il file e avvisa Claude, oppure indica una correzione diretta. Puoi anche condividere testi scritti da te senza IA (incollati o come file) e chiedere a Claude di usarli per imparare il tuo stile. La skill non accetta argomenti.

Dopo la registrazione vedi una sola riga:

```text
Voice profile: recorded 2 observations — global › languages/en.md (new), project › glossary.md (+1 evidence).
```

Quando ci sono abbastanza osservazioni in attesa di verifica, o l'ultima manutenzione risale a tempo fa, una seconda riga suggerisce di eseguire [`voice-maintain`](../voice-maintain/README.md). Quando dici di aver finito con la sessione, se in quella sessione è stata usata una skill di personal-voice, `voice-learn` registra eventuali revisioni tralasciate, mostra un riepilogo di al massimo due righe e propone la manutenzione quando è il momento.

La prima volta che compare un termine specifico del progetto, la skill propone di creare un archivio di progetto e spiega cosa comporta tenerlo personale o versionarlo.

## Input e output

- **Richiede:** Per una revisione, sia la bozza sia la tua versione (puoi partire dalla bozza generata nella sessione corrente oppure fornire entrambe le versioni). Per i tuoi testi, materiale scritto da te senza IA.
- **Produce:** Osservazioni in `observations.md` (nell'archivio globale o nella cartella `.personal-voice/` del progetto), estratti dei tuoi testi in `exemplars/` nell'archivio globale e una nuova cartella `.personal-voice/` creata solo dopo la tua conferma. Un archivio di progetto personale in un repository git aggiunge anche una riga `.personal-voice/` al file di esclusione del repository, una modifica che richiede il permesso.

Questi file sono descritti nella pagina sul [formato dell'archivio](../../shared/store-format.md).

## Requisiti

Il plugin `personal-voice` con [`store_dir`](../../README.md#configuration) configurato. Finché `store_dir` non è impostato, `voice-learn` spiega come configurarlo e non scrive nulla.

## Limiti

- `voice-learn` impara solo durante una sessione di Claude Code. Non rileva le revisioni fatte in seguito, come le modifiche a un'email già inviata, a meno che tu non fornisca entrambe le versioni.
- Senza la bozza originale, `voice-learn` non fa confronti e non registra nulla da quel testo.
- Un testo nato come bozza dell'IA conta come revisione, non come testo scritto da te.
- `voice-learn` ignora ogni modifica per cui non è chiaro se riguardi lo stile o il contenuto.
- Gli estratti non includono mai nomi di clienti o di progetti. Se un testo non contiene passaggi privi di questi nomi, `voice-learn` registra le osservazioni ma non salva nessun estratto.

## Skill correlate

- **Si combina con**: [`voice-maintain`](../voice-maintain/README.md): trasforma le osservazioni registrate in regole approvate.
- **Workflow**: [Scrivere con la propria voce e mantenerla aggiornata](../../../README.md#write-in-your-voice-and-keep-it-current): registrare come hai rivisto un testo scritto per te.
