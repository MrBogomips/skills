---
source: "skills/pause/README.md"
sourceHash: "8b131be1d8087701"
summary: "Mette in pausa il lavoro dell'agente perché nulla resti in esecuzione o consumi token mentre non ci sei, scrive un checkpoint e riprende più tardi nella stessa sessione."
---

# pause

`pause` sospende il lavoro in corso perché non vada perso nulla e non si consumino token mentre non ci sei, per poi riprenderlo nella stessa sessione. Ferma le attività in background, scrive un breve checkpoint e, se il contesto è ampio, ti dà un comando `/compact` da eseguire prima di allontanarti.

## Perché

Lasciare una sessione a metà lavoro ha due costi. Loop, attivazioni pianificate e agenti in background continuano a consumare token mentre nessuno li segue. Dopo una lunga pausa, poi, la cache del prompt scade: al rientro, il primo turno rilegge l'intero contesto a prezzo pieno.

`pause` ferma tutto quello che resterebbe in esecuzione senza supervisione e registra come riavviarlo. Ti fa anche compattare il contesto mentre la cache è ancora calda, così riprendere costa poco. Il working tree resta intatto.

## Installazione

```bash
npx skills add MrBogomips/skills --skill pause
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `pause` invece di `bogoskills:pause`.

## Uso

```text
/bogoskills:pause
```

Puoi attivarla anche in linguaggio naturale, ad esempio con "metti in pausa" o "devo andare". L'agente elenca quello che ha fermato, il percorso del checkpoint e un comando `/compact` da eseguire se il contesto è ampio. Poi interrompe ogni attività.

Quando torni, scrivi "riprendi". L'agente legge il checkpoint, segnala cosa è cambiato nel repository mentre non c'eri, riavvia quello che aveva fermato e prosegue dal passaggio successivo.

## Input e output

L'agente scrive il checkpoint in `pause-checkpoint.md`, nello scratchpad della sessione o nella directory temporanea di sistema, mai nel repository.

## Requisiti

`pause` funziona con qualsiasi harness degli agenti e usa git quando lavori in un repository. La compattazione richiede un harness con il comando `/compact` (Claude Code, Codex); negli altri casi viene saltata.

## Limiti

- Puoi riprendere il lavoro solo nella stessa sessione. Per spostarlo in un'altra sessione o passarlo a un'altra persona, usa `handoff`.
- Un agente non può lanciare `/compact` da solo: devi eseguire tu il comando che ti dà.
- Alla ripresa, l'agente ricrea loop, cron e altre attività pianificate solo dopo una tua conferma.

## Skill correlate

- **Alternativa**: [`handoff`](../handoff/README.md): quando a proseguire il lavoro sarà un'altra sessione o un collega, non tu in questa sessione.
- **Workflow**: [Chiudere una sessione di lavoro](../../README.md#close-a-work-session): quando la sessione deve interrompersi prima che il lavoro sia finito.
