---
source: "plugins/bogoskills/skills/pause/README.md"
sourceHash: "c16ca9e6b60aa917"
summary: "Mette in pausa il lavoro dell'agente perché nulla resti in esecuzione o consumi token mentre non ci sei, scrive un checkpoint e riprende il lavoro più tardi nella stessa sessione."
---

# pause

`pause` sospende il lavoro in corso perché non vada perso nulla e non si consumino token mentre non ci sei, poi lo riprende nella stessa sessione. Ferma ciò che gira in background, scrive un breve checkpoint e, se il contesto è ampio, ti dà un comando `/compact` da eseguire prima di allontanarti.

## Perché

Lasciare una sessione a metà di un'attività ha due costi. Loop, risvegli pianificati e agenti in background continuano a consumare token mentre nessuno li segue. Dopo una pausa lunga, inoltre, la cache del prompt scade: al rientro il primo turno rilegge l'intero contesto a prezzo pieno.

`pause` ferma tutto ciò che resterebbe in esecuzione senza nessuno a seguirlo e registra come riavviarlo. Lascia finire ciò che sta per finire e ti chiede conferma prima di fermare qualcosa che avevi predisposto per un'altra attività. Ti fa anche compattare il contesto mentre la cache è ancora calda, così riprendere costa poco. Il working tree resta intatto.

## Installazione

```bash
npx skills add MrBogomips/skills --skill pause
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `pause` invece di `bogoskills:pause`.

## Uso

```text
/bogoskills:pause
```

Puoi avviarla anche in linguaggio naturale, ad esempio con «metti in pausa» o «devo andare». L'agente elenca ciò che ha fermato, indica il percorso del checkpoint e, se il contesto è ampio, ti dà un comando `/compact` da eseguire. Dopo non fa altro.

Quando torni in questa sessione, scrivi «riprendi». L'agente legge il checkpoint, riferisce che cosa è cambiato nel repository mentre non c'eri, riavvia ciò che aveva fermato e prosegue dal passaggio successivo.

## Input e output

Il checkpoint è scritto in `pause-checkpoint.md`, nella cartella temporanea della sessione (lo scratchpad) o in quella di sistema, mai dentro il repository. Quando il lavoro ha una cartella in `changes/<name>/`, il checkpoint riporta il percorso del suo `status.md` e aggiunge solo ciò che lì non c'è.

## Requisiti

`pause` funziona con qualsiasi harness e usa git quando il lavoro è in un repository. La compattazione richiede un harness con un comando `/compact` (Claude Code, Codex); altrove viene saltata.

## Limiti

- Il lavoro riprende solo nella stessa sessione. Se vuoi continuare domani in una nuova sessione e il lavoro ha una cartella in `changes/<name>/`, `pause` non serve: la sessione riparte da lì. Per passare il lavoro a un'altra persona, o se quella cartella non c'è, usa `handoff`.
- Un agente non può eseguire `/compact` da solo: il comando che ti dà lo esegui tu.
- Alla ripresa, loop, cron e altre attività pianificate vengono ricreati solo dopo la tua conferma.

## Skill correlate

- **Alternativa**: [`handoff`](../handoff/README.md): quando a proseguire il lavoro è un'altra sessione o un collega, non tu in questa sessione.
- **Workflow**: [Chiudere una sessione di lavoro](../../../../README.md#close-a-work-session): quando la sessione deve fermarsi prima che il lavoro sia finito.
