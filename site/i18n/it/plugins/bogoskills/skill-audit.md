---
source: "plugins/bogoskills/skills/skill-audit/README.md"
sourceHash: "c1d73fc127171d4e"
summary: "Esamina una cartella di skill o di plugin e dà a ogni skill un verdetto (mantenere, migliorare, unire o ritirare), senza modificare nulla."
---

# skill-audit

Confronta con il regolamento di scrittura ogni skill di una cartella, per esempio un repository, la cartella di un marketplace o la tua cartella di skill. Ricevi un unico report con il verdetto su ogni skill (mantenere, migliorare, unire a un'altra, ritirare), la motivazione e i rilievi principali, più il conteggio per verdetto. Non viene modificato nulla.

## Perché

Se controlli le skill una alla volta, non vedi quali rispondono alle stesse richieste, quali sono rimaste indietro rispetto alle regole o quali fanno ciò che il modello e l'harness ormai fanno da soli. `skill-audit` giudica l'intera raccolta in una volta, a partire da quanto ogni skill aggiunge ancora rispetto alle funzioni native; segnala in tutta la raccolta le skill che si potrebbero unire e dà a ogni verdetto una motivazione che si regge da sola. Ogni decisione resta a te: `skill-audit` non modifica nulla e propone `skill-check` per le skill che vale la pena migliorare.

## Uso

```text
/bogoskills:skill-audit <folder holding skills or plugins> [--custom]
```

- La cartella può contenere insieme plugin e skill a sé stanti.
- `--custom` indica skill che non vengono mai pubblicate, e fa saltare il controllo sull'inglese. Se non usi l'opzione, `skill-audit` ricava dai file di istruzioni del tuo progetto se le skill sono destinate alla pubblicazione e, quando i file non lo dicono, te lo chiede.

In Claude Code la skill può chiederti di eseguire `/skill-doctor` e di condividerne l'output, perché i verdetti di ritiro poggino su quanto costa ogni skill e su quanto spesso la usi. Puoi rifiutare.

La risposta dà il percorso del report e i conteggi per verdetto, poi propone `skill-check` su ogni skill da migliorare, una alla volta.

## Input e output

Legge ogni skill della cartella, gli esiti registrati per ciascuna (`baseline.md`) e i file di istruzioni del tuo progetto; la revisione la fa l'agente in sola lettura `rulebook-reviewer`. Il report è un file Markdown salvato nella posizione che i file di istruzioni del tuo progetto indicano per i documenti di lavoro, altrimenti nello scratchpad della sessione, altrimenti nella cartella temporanea di sistema. Non viene mai scritto dentro la cartella di una skill.

## Requisiti

Il plugin `bogoskills` e Python 3.9 o successivo, disponibile come `python3`. skill-creator e plugin-dev sono consigliati: vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- Sola lettura: unire e ritirare le skill spetta a te.
- Non corregge le skill (usa `skill-check`) e non rivede i README (usa `skill-readme`).
- Senza uno strumento per i subagenti, la revisione la fa direttamente l'agente che esegue `skill-audit`, e il report lo dice.
- Le cartelle ignorate dal controllo di versione vengono saltate.

## Skill correlate

- **Alternativa**: [`skill-check`](../skill-check/README.md): per una sola skill o un solo plugin, con rilievi che approvi per ID e poi le correzioni.
- **Si combina con**: [`skill-readme`](../skill-readme/README.md): controlla i README, che l'audit non rivede.
