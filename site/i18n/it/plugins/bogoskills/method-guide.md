---
source: "skills/method-guide/README.md"
sourceHash: "845b9b69641034a3"
summary: "Indica da quale skill partire per un lavoro, quando ti viene chiesta una decisione e quali lavori sono aperti nel progetto."
---

# method-guide

`method-guide` è una guida di una pagina per lavorare con queste skill: da quale partire, quando l'agente si ferma per aspettarti e cosa significa «fatto». Elenca anche i lavori aperti del progetto, così una nuova sessione sa da dove riprendere.

## Perché

Le skill si avviano una alla volta, ciascuna in base alla propria descrizione, e nulla indica quale venga prima o come si susseguano. La guida dà questo ordine all'agente: un design prima di un piano, un piano prima del lavoro, due tue approvazioni e poi avanti fino alla fine.

## Installazione

```bash
npx skills add MrBogomips/skills --skill method-guide
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `method-guide` invece di `bogoskills:method-guide`. In Claude Code il plugin mostra la guida anche all'avvio della sessione (vedi [Configurazione](#configuration)). Installata da sola, la skill si avvia quando lo chiedi o quando l'agente la sceglie all'inizio di un lavoro.

## Uso

```text
/bogoskills:method-guide
```

Puoi anche chiedere «dove eravamo rimasti?» o «quale skill uso?». La skill mostra la guida, se non è già stata mostrata nella sessione, insieme a ogni lavoro aperto, con stato e passaggio successivo.

## Configurazione

Con il plugin in Claude Code, la riga `Bogoskills guide: off` nel file `AGENTS.md` o `CLAUDE.md` di un progetto disattiva la visualizzazione della guida e dell'elenco dei lavori aperti per quel progetto. Impostazione predefinita: visibili, a meno che non sia abilitato il plugin superpowers, che ha una guida propria.

## Limiti

- Si tratta di indicazioni: l'agente può comunque scegliere diversamente, e le tue istruzioni e quelle del progetto hanno la precedenza.
- Cita alcune skill non presenti in questo repository; se per un passaggio manca la skill, si procede con ciò che offre il tuo agente.
- Elenca solo i lavori aperti presenti nei file `status.md` delle cartelle di lavoro e delle cartelle di design meno recenti.
