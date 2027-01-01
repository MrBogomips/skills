---
source: "plugins/bogoskills/skills/work-execution/README.md"
sourceHash: "a40269f2dd71dc69"
summary: "Porta a termine un piano approvato, un'attività provata alla volta, con una revisione indipendente di ogni incremento e un registro da cui qualsiasi sessione può riprendere."
---

# work-execution

`work-execution` esegue un piano approvato senza fermarsi a chiederti conferma a ogni passo. Ogni attività si chiude con un commit e la sua prova, un agente nuovo revisiona ogni incremento e si prova il prodotto reale. Ottieni il lavoro finito, un messaggio che dice anche che cosa non è stato controllato e un registro da cui un'altra sessione può riprendere.

## Perché

In un lavoro lungo un agente tende a fermarsi per scelte che potrebbe fare da sé, o a tirare dritto su quelle che spettano a te, e una nuova sessione non sa che cosa è finito. `work-execution` si ferma solo in pochi casi fissi: quando qualcosa non si può annullare, esce dal progetto o cambia una tua decisione, oppure quando incontra una questione di design o un difetto grave che non può risolvere da sola. Il registro delle attività finite permette a un'altra sessione di continuare.

## Installazione

```bash
npx skills add MrBogomips/skills --skill work-execution
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `work-execution` invece di `bogoskills:work-execution`. Senza il plugin, la revisione va a un subagente generico a cui viene detto di non modificare nulla, invece che all'agente in sola lettura del plugin, che non può modificare nulla.

## Uso

```text
/bogoskills:work-execution
```

Puoi anche dire «procedi» dopo aver approvato un piano, oppure chiedere di riprendere i lavori aperti. Se le dai i commenti di revisione di un collega, li verifica uno per uno prima di modificare qualcosa, anche senza un piano.

L'incremento successivo parte da solo quando è nel piano approvato e il suo perimetro non è cambiato. Su questo punto e su come si fa il merge del lavoro prevalgono le istruzioni del tuo progetto; se sul merge non dicono nulla, la skill lascia il branch pronto e chiede a te.

## Input e output

Legge `plan.md` e il design nella cartella di lavoro, `changes/<name>/` (o in una cartella `work/<name>/` o `design-<name>/` più vecchia). Lì scrive `progress.md`: una riga per ogni attività finita, con il commit e la prova, e le scelte tecniche che ha fatto, con le ragioni. Aggiunge a `plan.md` le attività di ogni incremento successivo e tiene aggiornato `status.md`. Senza la skill `done`, propone di portare nella documentazione ciò che deve durare, poi chiude il lavoro. Con il plugin, a revisionare ogni incremento è l'agente in sola lettura `work-reviewer`.

## Requisiti

- Un modello di classe Opus.
- git.
- Facoltativi: i subagenti, per la revisione indipendente e per il lavoro in parallelo.

## Limiti

- Senza un piano approvato si ferma, tranne che per i commenti di revisione.
- Se il progetto ha un proprio esecutore, lascia il lavoro a quello.
- Senza subagenti la revisione non è indipendente, e il messaggio finale lo dice.

## Skill correlate

- **Si combina con**: [`work-plan`](../work-plan/README.md): scrive il piano che questa skill esegue.
- **Si combina con**: [`root-cause`](../root-cause/README.md): trova perché un controllo fallisce prima che si modifichi qualcosa.
- **Si combina con**: [`done`](../done/README.md): verifica il lavoro consegnato, porta nella documentazione ciò che deve durare e archivia la cartella.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): eseguire il piano, incremento dopo incremento.
