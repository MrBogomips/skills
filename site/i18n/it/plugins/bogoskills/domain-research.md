---
source: "skills/domain-research/README.md"
sourceHash: "b68ddbbdd161f0c2"
summary: "Risponde alle domande sollevate da un progetto su un dominio, uno strumento o un modello partendo dalle fonti ufficiali e, per ogni fatto, annota da dove proviene e cosa cambia."
---

# domain-research

`domain-research` approfondisce un dominio, uno strumento o un modello prima che tu ci progetti sopra. Parte dalle scelte da compiere, legge prima di tutto i documenti degli autori stessi e produce un unico file: la risposta in non più di cinque righe, i fatti con la fonte e ciò che resta da provare o da chiedere.

## Perché

In un lungo report di ricerca, una pagina effettivamente letta, un post su un forum e una supposizione possono sembrare tutti uguali, e gran parte del contenuto può non cambiare nulla. Qui ogni domanda indica la scelta che determina; ogni fatto riporta un'etichetta (letto, riportato, nostra prova, dedotto) e la sua conseguenza. Ogni pagina che non è stato possibile leggere è elencata come tale. Leggere prima ti risparmia anche esperimenti su ciò che è già scritto in una pagina.

## Installazione

```bash
npx skills add MrBogomips/skills --skill domain-research
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `domain-research` invece di `bogoskills:domain-research`.

## Uso

```text
/bogoskills:domain-research can whisper.cpp write Italian text with times, offline, and may we sell what we build on it?
```

Puoi anche chiederlo con parole tue («documentati prima su questo», «controlla la licenza e i termini»).

## Input e output

Legge le decisioni, i documenti e le ricerche precedenti del progetto, poi consulta il web. Scrive `research-<topic>.md` nella cartella di lavoro (`changes/<name>/`): la risposta, le domande con l'esito (risolta, da provare, da chiedere), i fatti, i vincoli (licenza, termini, costi, dati che escono dalla macchina) e le pagine che non ha potuto leggere. Aggiunge il file all'elenco in `status.md`. Non modifica il progetto: segnala invece cosa dovrebbe cambiare. Se non esiste ancora una cartella di lavoro, ne crea una dove il progetto conserva i documenti di lavoro; se il progetto non specifica dove, propone una posizione una sola volta e registra la risposta.

## Requisiti

- Un modello di classe Sonnet o superiore.
- Un modo per leggere pagine web.

## Limiti

- Non serve per cercare un dato al volo o per un report da cui non dipende alcuna scelta.
- Non esegue prove: ciò che solo una prova può chiarire spetta a `feasibility-trial`.
- Riporta ciò che è indicato in una licenza o nei termini, ma non sostituisce una consulenza legale.
- Non riapre decisioni già prese; segnala quando una fonte ne contraddice una.

## Skill correlate

- **Alternativa**: [`gemini-web-research`](../../bogostudio/skills/gemini-web-research/README.md): quando chiedi espressamente Gemini, esegue una ricerca web ad ampio raggio con worker paralleli e verifica ogni affermazione sulla pagina corrispondente.
- **Si combina con**: [`feasibility-trial`](../feasibility-trial/README.md): chiarisce ciò a cui nessuna pagina può rispondere.
- **Workflow**: [Progettare, pianificare, realizzare](../../README.md#design-plan-and-build): scopri su cosa deve poggiare il progetto.
