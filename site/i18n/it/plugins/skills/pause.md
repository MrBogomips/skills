---
source: "skills/pause/README.md"
sourceHash: "931d376b2754b5ad"
summary: "Mette in pausa il lavoro dell'agente in modo che nulla resti in esecuzione o consumi token mentre sei assente, scrive un checkpoint e riprende il lavoro in seguito nella stessa sessione."
---

# pause

`pause` sospende il lavoro in corso affinché nulla vada perso e non vengano consumati token mentre sei assente, per poi riprenderlo nella stessa sessione. Ferma le attività in background, scrive un breve checkpoint e, se il contesto è ampio, fornisce un comando `/compact` da eseguire prima di allontanarti.

## Perché

Lasciare una sessione a metà di un'attività ha due costi. Loop, attivazioni pianificate e agenti in background continuano a consumare token senza che nessuno stia seguendo. Dopo una lunga pausa, inoltre, la cache del prompt scade: al rientro, il primo turno rilegge l'intero contesto a prezzo pieno.

`pause` ferma tutto ciò che resterebbe in esecuzione senza supervisione e registra come riavviarlo. Inoltre ti fa compattare il contesto mentre la cache è ancora calda, così riprendere il lavoro costa poco. Il working tree rimane intatto.

## Installazione

```bash
npx skills add MrBogomips/skills --skill pause
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `pause` invece di `skills:pause`.

## Uso

```text
/skills:pause
```

Puoi attivarla anche in linguaggio naturale, ad esempio con "metti in pausa" o "devo andare". L'agente elenca ciò che ha fermato, il percorso del checkpoint e un comando `/compact` da eseguire se il contesto è ampio. Dopodiché interrompe qualsiasi attività.

Al tuo ritorno, scrivi "riprendi". L'agente legge il checkpoint, segnala cosa è cambiato nel repository durante la tua assenza, riavvia ciò che aveva fermato e prosegue dal passaggio successivo.

## Input e output

Il checkpoint viene scritto in `pause-checkpoint.md` nello scratchpad della sessione o nella directory temporanea di sistema, mai all'interno del repository.

## Requisiti

`pause` funziona con qualsiasi harness degli agenti e usa git quando il lavoro si svolge in un repository. Il passaggio di compattazione richiede un harness dotato del comando `/compact` (Claude Code, Codex) e viene saltato negli altri casi.

## Limiti

- Il lavoro può essere ripreso solo nella stessa sessione. Per spostarlo in un'altra sessione o passarlo a un'altra persona, usa `handoff`.
- Un agente non può eseguire `/compact` autonomamente; devi eseguire tu il comando che ti fornisce.
- Quando riprendi il lavoro, loop, cron e altre attività pianificate vengono ricreati solo dopo una tua conferma.
