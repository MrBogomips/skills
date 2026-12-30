---
source: "kaizen/README.md"
sourceHash: "4a014700524b5091"
summary: "Retrospettiva di una sessione di Claude Code che riconduce errori, rilavorazioni e ambiguità alla skill, alla regola o all'impostazione da cui derivano e applica al progetto solo le piccole correzioni che indichi."
---

# kaizen

`kaizen` fa una retrospettiva sulla sessione corrente di Claude Code. Riconduce errori, rilavorazioni e ambiguità della sessione alla riga di `CLAUDE.md`, alla skill o alla regola da cui derivano, poi propone piccole correzioni ai file del progetto e applica solo quelle che indichi.

## Perché

Errori, rilavorazioni e ambiguità di una sessione dipendono spesso dalla configurazione del progetto: una riga di `CLAUDE.md` con il comando sbagliato, una skill che manda l'agente nella cartella sbagliata, due regole in conflitto. Con questo plugin un hook può proporre una retrospettiva dopo una sessione con attriti, e un revisore controlla le modifiche proposte a file di istruzioni, skill e agenti prima che tu le veda. La retrospettiva non parte mai da sola: si avvia solo quando richiami `/kaizen`, accetti la proposta o la chiedi.

## Come funziona

La retrospettiva parte da ciò che è successo, mai da una lettura dei file. Ogni rilievo va da un episodio della sessione alla riga che lo ha causato, e ogni proposta mostra il testo prima e dopo. Le proposte che cambiano file di istruzioni, skill o agenti le controlla un revisore che non le ha scritte. Sei tu a indicare le voci da applicare; per i file che non appartengono al progetto ricevi solo consigli.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`kaizen`](skills/kaizen/README.md) | Fa una retrospettiva sulla sessione corrente e applica le correzioni che indichi. |

## Agenti

- `kaizen-reviewer`: controlla le modifiche proposte a file di istruzioni, skill e agenti prima che tu le veda (in sola lettura). Lo avvia [`kaizen`](skills/kaizen/README.md).

## Hook

- `Stop`: propone la retrospettiva con un messaggio di una riga, al massimo una volta per sessione, dopo modifiche estese, dopo una modifica alla configurazione degli agenti, a un lockfile o a una migrazione, oppure dopo attriti. Non blocca mai, e puoi disattivarlo con `KAIZEN_STOP_HOOK=0`.

## Installazione

Le versioni precedenti erano pubblicate come `kaizen@mrbogomips-tools` da `MrBogomips/claude-code`. Se ne hai installata una, disinstallala prima di installare `kaizen@mrbogomips`: un'installazione non può migrare da un marketplace all'altro.

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install kaizen@mrbogomips
```

Puoi anche installare la skill `kaizen` da sola; le istruzioni sono nel [README della skill](skills/kaizen/README.md#installation). Installata da sola non ha l'hook Stop, quindi nessuno propone la retrospettiva, e non ha l'agente `kaizen-reviewer`, quindi le revisioni sono affidate a un subagente generico.

## Avvio rapido

Al termine di una sessione di lavoro nel tuo progetto, esegui:

```text
/kaizen
```

`/kaizen:kaizen` avvia la stessa skill. In chat ricevi un riepilogo che elenca ogni correzione proposta con l'episodio a cui si riferisce e il testo prima e dopo, oppure una sola riga che dice che non c'è nulla da rivedere. Nessun file cambia finché non rispondi con gli ID delle voci.

## Configurazione

L'hook Stop ha una sola impostazione, una variabile d'ambiente da definire nell'ambiente in cui avvii Claude Code:

| Variabile | Predefinito | Effetto |
|---|---|---|
| `KAIZEN_STOP_HOOK` | non impostata: l'hook è attivo | `0` disattiva la proposta di retrospettiva; la skill `/kaizen` continua a funzionare quando la richiami. |

## Licenza

MIT
