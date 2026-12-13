---
source: "skill-maker/skills/skill-audit/README.md"
sourceHash: "d898b9286ba4db8d"
summary: "Esamina una cartella di skill o plugin e assegna a ogni skill un verdetto (mantenere, migliorare, unire o ritirare), senza modificare nulla."
---

# skill-audit

Esamina ogni skill in una cartella (un repository, quella di un marketplace o la tua cartella di skill) in base al regolamento di creazione. Produce un unico report con un verdetto per ciascuna (mantenere, migliorare, unire a un'altra o ritirare), la motivazione, i rilievi principali e il conteggio per verdetto. Non modifica nulla.

## Perché

Controllare le skill una alla volta non fa emergere quali rispondono alle stesse richieste, quali sono rimaste indietro rispetto alle regole o quali svolgono compiti che il modello e l'harness ormai gestiscono in modo nativo. skill-audit valuta l'intero insieme in una sola volta: verifica prima di tutto se ogni skill aggiunge ancora valore rispetto alle funzionalità native, segnala le candidate da unire all'interno della raccolta e accompagna ogni verdetto con una motivazione autosufficiente. Ogni decisione spetta a te: skill-audit non modifica nulla e propone `skill-check` per le skill che vale la pena migliorare.

## Uso

```text
/skill-maker:skill-audit <folder holding skills or plugins> [--custom]
```

- La cartella può contenere insieme plugin e skill autonome.
- `--custom` contrassegna le skill che non vengono mai pubblicate e salta la verifica della lingua inglese. Senza questa opzione, la skill legge i file di istruzioni del progetto per verificarlo e, se non è specificato, te lo chiede.

In Claude Code, la skill può chiederti di eseguire `/skill-doctor` e di condividerne l'output, in modo che i verdetti di ritiro si basino sul costo di ogni skill e sulla frequenza con cui la usi. Puoi rifiutare.

La risposta mostra il percorso del report e il conteggio per verdetto, poi propone `skill-check` per ogni skill segnalata come da migliorare, una alla volta.

## Input e output

Il report è un file Markdown salvato nel percorso indicato dai file di istruzioni del progetto per i documenti di lavoro; altrimenti nello scratchpad della sessione o, se manca anche quello, nella cartella temporanea di sistema. Non viene mai scritto dentro la cartella di una skill.

## Requisiti

Il plugin `skill-maker` e Python 3.9 o successivo come `python3`. Si consigliano skill-creator e plugin-dev: consulta il [README del plugin](../../README.md#recommended-tools).

## Limiti

- Sola lettura: spetta a te unire e ritirare le skill.
- Non corregge le skill (usa `skill-check`) né revisiona i README (usa `skill-readme`).
- Senza uno strumento per subagenti, è lo stesso agente a svolgere la revisione e il report lo segnala.
- Le cartelle ignorate dal controllo di versione vengono saltate.

## Skill correlate

- **Alternativa**: [`skill-check`](../skill-check/README.md): per una singola skill o un singolo plugin, con rilievi da approvare per ID e successive correzioni.
