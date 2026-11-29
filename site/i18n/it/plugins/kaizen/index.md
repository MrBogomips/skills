---
source: "kaizen/README.md"
sourceHash: "a1664fe8c374f45e"
summary: "Retrospettiva di una sessione di Claude Code che collega errori, rilavorazioni e ambiguità alla skill, alla regola o all'impostazione all'origine di ciascuno e applica al progetto solo le piccole correzioni che indichi."
---

# kaizen

`kaizen` esegue una retrospettiva sulla sessione corrente di Claude Code. Collega errori, rilavorazioni
e ambiguità emersi nella sessione alla riga di `CLAUDE.md`, alla skill o alla regola all'origine di
ciascuno, quindi propone piccole correzioni ai file del progetto e applica solo gli elementi che approvi.

## Perché

Errori, rilavorazioni e ambiguità di una sessione sono spesso riconducibili alla configurazione del
progetto: una riga di `CLAUDE.md` che indica il comando sbagliato, una skill che indirizza l'agente
alla cartella sbagliata o due regole in conflitto. Con questo plugin, un hook può proporre una
retrospettiva dopo una sessione con attrito, mentre un revisore controlla le modifiche proposte a
file di istruzioni, skill e agenti prima che ti vengano mostrate. La retrospettiva non parte mai da
sola: viene eseguita solo quando invochi `/kaizen` o accetti la proposta.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`kaizen`](skills/kaizen/README.md) | Esegue una retrospettiva sulla sessione corrente e applica le correzioni che approvi. |

## Agenti

- `kaizen-reviewer`: revisiona le modifiche proposte a file di istruzioni, skill e agenti prima che ti
  vengano mostrate (sola lettura).

## Hook

- `Stop`: propone la retrospettiva con un prompt di una riga al massimo una volta per sessione dopo
  modifiche estese o attrito. Non è mai bloccante e puoi disabilitarlo con `KAIZEN_STOP_HOOK=0`.

## Installazione

```bash
claude plugin marketplace add MrBogomips/claude-plugins
claude plugin install kaizen@mrbogomips
```

Puoi anche installare la skill `kaizen` da sola; consulta il
[README della skill](skills/kaizen/README.md#installation) per le istruzioni. Un'installazione
autonoma esclude l'hook Stop, quindi nulla propone la retrospettiva, e omette l'agente
`kaizen-reviewer`, perciò le revisioni vengono eseguite tramite un sottoagente generico.

Le versioni precedenti erano pubblicate come `kaizen@mrbogomips-tools` da `MrBogomips/claude-code`.
Poiché le installazioni non possono migrare tra marketplace, disinstalla quella versione prima di
installare `kaizen@mrbogomips`.

## Avvio rapido

Al termine di una sessione di lavoro nel progetto, esegui:

```text
/kaizen
```

Nella chat viene mostrato un riepilogo che elenca ogni correzione proposta con l'incidente correlato
e il testo prima e dopo, oppure una singola riga che indica che non c'è nulla da revisionare. Nessun
file viene modificato finché non rispondi con gli ID degli elementi.

## Licenza

MIT
