---
source: "kaizen/README.md"
sourceHash: "a1664fe8c374f45e"
summary: "Retrospettiva di una sessione di Claude Code che riconduce errori, rilavorazioni e ambiguità alla skill, alla regola o all'impostazione da cui derivano e applica al progetto solo le piccole correzioni che indichi."
---

# kaizen

`kaizen` esegue una retrospettiva sulla sessione corrente di Claude Code. Riconduce errori, rilavorazioni e ambiguità alla riga di `CLAUDE.md`, alla skill o alla regola da cui derivano, propone piccole correzioni ai file del progetto e applica solo quelle che approvi.

## Perché

Errori, rilavorazioni e ambiguità di una sessione dipendono spesso dalla configurazione del progetto: una riga di `CLAUDE.md` con un comando errato, una skill che manda l'agente nella cartella sbagliata o due regole in conflitto. Con questo plugin, un hook può proporre una retrospettiva dopo una sessione con attrito, mentre un agente revisore controlla le modifiche proposte a file di istruzioni, skill e agenti prima che ti vengano mostrate. La retrospettiva non parte mai da sola: si avvia solo quando invochi `/kaizen` o accetti la proposta.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`kaizen`](skills/kaizen/README.md) | Esegue una retrospettiva sulla sessione corrente e applica le correzioni che approvi. |

## Agenti

- `kaizen-reviewer`: revisiona le modifiche proposte a file di istruzioni, skill e agenti prima che ti vengano mostrate (in sola lettura).

## Hook

- `Stop`: dopo modifiche estese o attrito, propone la retrospettiva con un messaggio di una riga, al massimo una volta per sessione. Non è mai bloccante e puoi disattivarlo con `KAIZEN_STOP_HOOK=0`.

## Installazione

```bash
claude plugin marketplace add MrBogomips/claude-plugins
claude plugin install kaizen@mrbogomips
```

Puoi anche installare `kaizen` come skill autonoma; per le istruzioni consulta il [README della skill](skills/kaizen/README.md#installation). L'installazione autonoma esclude l'hook Stop, quindi la retrospettiva non viene proposta, e non comprende l'agente `kaizen-reviewer`: in questo caso è un sottoagente generico a eseguire le revisioni.

Le versioni precedenti erano pubblicate come `kaizen@mrbogomips-tools` da `MrBogomips/claude-code`. Poiché non è possibile migrare un'installazione da un marketplace all'altro, disinstalla quella versione prima di installare `kaizen@mrbogomips`.

## Avvio rapido

Al termine di una sessione di lavoro nel progetto, esegui:

```text
/kaizen
```

In chat compare un riepilogo che elenca ogni correzione proposta con l'episodio a cui si riferisce e il testo prima e dopo, oppure una sola riga per segnalare che non c'è nulla da rivedere. Nessun file viene modificato finché non rispondi con gli ID delle correzioni.

## Licenza

MIT