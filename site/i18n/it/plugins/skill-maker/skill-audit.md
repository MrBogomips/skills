---
source: "skill-maker/skills/skill-audit/README.md"
sourceHash: "94c9de930deca910"
summary: "Esamina una cartella di skill o plugin e assegna a ogni skill un verdetto (mantenere, migliorare, unire o ritirare), senza modificare nulla."
---

# skill-audit

Esamina ogni skill in una cartella, come un repository, la cartella di un marketplace o la tua cartella di skill,
in base al regolamento di scrittura. Restituisce un unico report con un verdetto per ciascuna skill (mantenere,
migliorare, unire a un'altra, ritirare), la relativa motivazione, i rilievi principali e il conteggio per
verdetto. Non modifica nulla.

## Perché

Controllare le skill una alla volta non mostra quali rispondono alle stesse richieste, quali sono rimaste
indietro rispetto alle regole o quali svolgono compiti che il modello e l'harness ormai gestiscono nativamente.
skill-audit valuta l'intero insieme in una sola volta: verifica innanzitutto se ogni skill offre ancora un
valore aggiunto rispetto alle funzionalità native, segnala le candidate da unire all'interno della raccolta e
fornisce per ogni verdetto una motivazione autonoma. Ogni decisione spetta a te: non modifica nulla e propone
`skill-check` per le skill che vale la pena migliorare.

## Uso

```text
/skill-maker:skill-audit <folder holding skills or plugins> [--custom]
```

- La cartella può contenere insieme plugin e skill singole.
- `--custom` contrassegna le skill che non vengono mai pubblicate, saltando la verifica della lingua inglese.
  Senza questa opzione, la skill legge i file di istruzioni del progetto per determinarlo e lo chiede quando
  non è specificato.

In Claude Code, la skill può chiederti di eseguire `/skill-doctor` e condividerne l'output, in modo che i
verdetti di ritiro si basino sul costo di ciascuna skill e sulla frequenza con cui la usi. Puoi rifiutare.

La risposta riporta il percorso del report e i conteggi per verdetto, quindi propone `skill-check` per ciascuna
skill contrassegnata da migliorare, una alla volta.

## Input e output

Il report è un file Markdown salvato dove i file di istruzioni del progetto collocano i documenti di lavoro,
altrimenti nello scratchpad della sessione, altrimenti nella cartella temporanea di sistema. Non viene mai
scritto all'interno della cartella di una skill.

## Requisiti

Il plugin `skill-maker` e Python 3.9 o successivo come `python3`. Si consigliano skill-creator e plugin-dev:
consulta il [README del plugin](../../README.md#recommended-tools).

## Limiti

- Sola lettura: spetta a te effettuare le unioni e i ritiri.
- Non corregge le skill (usa `skill-check`) né revisiona i README (usa `skill-readme`).
- Senza uno strumento per subagenti, la revisione è svolta dallo stesso agente e il report lo segnala.
