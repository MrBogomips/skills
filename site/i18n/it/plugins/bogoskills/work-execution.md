---
source: "skills/work-execution/README.md"
sourceHash: "b278e7232291aeba"
summary: "Porta a termine un piano approvato, un'attività verificata alla volta, con una revisione indipendente di ogni incremento e un registro da cui qualsiasi sessione può ripartire."
---

# work-execution

`work-execution` esegue un piano che hai approvato, senza chiedere conferma a ogni passaggio. Ogni attività si chiude con un commit e la relativa prova, un agente nuovo revisiona ogni incremento e si testa il prodotto reale. Ricevi il lavoro finito, un messaggio che indica anche cosa non è stato controllato e un registro da cui un'altra sessione può ripartire.

## Perché

Durante un lavoro lungo, un agente tende a fermarsi per scelte che potrebbe fare da sé oppure a tirare dritto su quelle che spettano a te. Inoltre, una nuova sessione non sa cosa sia già concluso. Qui le interruzioni sono poche e prefissate: ciò che non si può annullare, ciò che esce dal progetto, ciò che modifica una tua decisione oppure una questione di design o un difetto grave che l'agente non può risolvere da solo. Il registro delle attività completate permette a un'altra sessione di proseguire.

## Installazione

```bash
npx skills add MrBogomips/skills --skill work-execution
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `work-execution` invece di `bogoskills:work-execution`. Senza il plugin, la revisione passa a un subagente generico con l'istruzione di non fare modifiche, anziché a uno che non può farne.

## Uso

```text
/bogoskills:work-execution
```

Puoi anche dire «procedi» dopo aver approvato un piano oppure chiedere di riprendere i lavori aperti. Se passi alla skill i commenti di revisione di un collega, li verifica uno per uno prima di modificare qualsiasi cosa, anche senza un piano.

L'incremento successivo parte da solo quando rientra nel piano approvato e il suo ambito non è cambiato. Le istruzioni del progetto prevalgono sia su questo aspetto sia sulle modalità di merge; se non dicono nulla sul merge, la skill lascia il branch pronto e ti chiede come procedere.

## Input e output

Legge `plan.md` e il design nella cartella di lavoro, `changes/<name>/` (o in una cartella `work/<name>/` o `design-<name>/` di una versione precedente). Lì scrive `progress.md`: una riga per ogni attività completata, con il commit e la prova, oltre alle scelte tecniche con le rispettive motivazioni. Aggiunge a `plan.md` le attività di ogni incremento successivo e mantiene aggiornato `status.md`.

## Requisiti

- Un modello di classe Opus.
- git.
- Opzionale: subagenti, per la revisione indipendente e per il lavoro in parallelo.

## Limiti

- Senza un piano approvato si ferma, tranne per i commenti di revisione.
- In un progetto con un proprio esecutore, lascia il lavoro a quest'ultimo.
- Senza subagenti, la revisione non è indipendente e il messaggio finale lo segnala.

## Skill correlate

- **Si combina con**: [`work-plan`](../work-plan/README.md): scrive il piano che questa skill esegue.
- **Si combina con**: [`root-cause`](../root-cause/README.md): trova perché un controllo fallisce prima che si modifichi qualcosa.
- **Workflow**: [Progettare, pianificare, realizzare](../../README.md#design-plan-and-build): esegui il piano, incremento dopo incremento.
