---
source: "plugins/bogoskills/skills/domain-research/README.md"
sourceHash: "95083da55e931861"
summary: "Risponde alle domande che un design solleva su un dominio, uno strumento o un modello, partendo dalle fonti ufficiali, e per ogni fatto annota da dove viene e che cosa cambia."
---

# domain-research

`domain-research` approfondisce un dominio, uno strumento o un modello prima che tu ci basi un design. Parte dalle scelte che devi fare, legge per primi i documenti degli autori e lascia un solo file: la risposta in cinque righe al massimo, i fatti con la fonte e ciò che resta da provare o da chiedere.

## Perché

In un lungo report di ricerca una pagina letta, un post di un forum e una supposizione possono sembrare la stessa cosa, e buona parte del contenuto può non cambiare nulla. Qui ogni domanda indica a quale scelta serve, ogni fatto porta un'etichetta (letto, riportato, prova nostra, dedotto) e la conseguenza che ne deriva, e una pagina che non è stato possibile leggere è elencata come tale. Leggere prima ti risparmia anche gli esperimenti la cui risposta era già scritta in una pagina.

## Installazione

```bash
npx skills add MrBogomips/skills --skill domain-research
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `domain-research` invece di `bogoskills:domain-research`.

## Uso

```text
/bogoskills:domain-research can whisper.cpp write Italian text with times, offline, and may we sell what we build on it?
```

Puoi anche chiederlo con parole tue («documentati prima su questo», «controlla la licenza e i termini»).

## Input e output

Legge le decisioni, i documenti, le ricerche e le prove precedenti del progetto, poi il web.

Scrive `research-<topic>.md` nella cartella di lavoro, `changes/<name>/`. Il file contiene la risposta, le domande con il loro esito (con risposta, da provare, da chiedere), i fatti, i vincoli (licenza, termini, costo, dati che escono dalla macchina) e le pagine che non ha potuto leggere. Aggiunge anche il file all'elenco in `status.md`. Non modifica il design: ti dice che cosa dovrebbe cambiare.

Se non c'è ancora una cartella di lavoro, ne crea una dove il tuo progetto tiene i documenti di lavoro. Se il progetto non dice dove, la skill propone una posizione una sola volta e registra la tua risposta.

## Requisiti

- Un modello di classe Sonnet o superiore.
- Un modo per leggere pagine web.

## Limiti

- Non serve per un dato al volo, né per un report da cui non dipende alcuna scelta.
- Non prova nulla: lascia a `feasibility-trial` ciò che solo una prova può dire.
- Riporta ciò che dicono una licenza o i termini, ma non sostituisce una consulenza legale.
- Non riapre decisioni già prese; ti avvisa quando una fonte ne contraddice una.

## Skill correlate

- **Alternativa**: [`gemini-web-research`](../../../bogostudio/skills/gemini-web-research/README.md): quando chiedi Gemini: ricerca web ad ampio raggio con worker paralleli, con ogni affermazione verificata sulle pagine lette.
- **Si combina con**: [`solution-shaping`](../solution-shaping/README.md): porta i fatti nel design.
- **Si combina con**: [`feasibility-trial`](../feasibility-trial/README.md): scioglie ciò a cui nessuna pagina può rispondere.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): scoprire su che cosa deve poggiare il design.
