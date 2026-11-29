---
source: "skills/optimize-agents-md/README.md"
sourceHash: "e2c9a46a45605f15"
summary: "Snellisce e ristruttura i file AGENTS.md e CLAUDE.md di un progetto senza modificare le indicazioni per gli agenti, proponendo ogni modifica come diff da approvare."
---

# optimize-agents-md

`optimize-agents-md` snellisce e ristruttura i file di istruzioni di un progetto (`AGENTS.md`, `CLAUDE.md`, file annidati e `.claude/rules`) per ridurre il contesto usato a ogni esecuzione senza modificare le indicazioni per gli agenti. Rimuove lo storico, risolve i conflitti con le skill del progetto e sposta i dettagli necessari solo per cartelle o attività specifiche in file caricati su richiesta.

## Perché

Nel tempo, i file di istruzioni accumulano storico, regole già coperte da una skill e dettagli relativi a una singola cartella che vengono comunque caricati a ogni esecuzione. Snellirli a mano comporta il rischio di perdere qualche regola.

Questa skill misura il numero di righe e byte caricati all'avvio da ciascun harness, prima e dopo. Propone ogni modifica come diff da approvare e poi verifica che nessuna riga sia stata rimossa senza approvazione. Se il file è già snello, lo segnala e non propone modifiche.

## Installazione

```bash
npx skills add MrBogomips/skills --skill optimize-agents-md
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `optimize-agents-md` anziché `skills:optimize-agents-md`.

## Uso

```text
/skills:optimize-agents-md [--check] [--threshold N] [path]
```

| Argomento | Descrizione |
| --- | --- |
| `--check` | Solo report e proposte; non modifica alcun file. |
| `--threshold N` | Dimensione minima, in righe, di un blocco che vale la pena spostare fuori dal file nella root (predefinito: 20). |
| `path` | Root del progetto (predefinito: la root di git, oppure la cartella corrente in assenza di git). |

Per visualizzare in anteprima il report senza modificare i file, esegui:

```text
/skills:optimize-agents-md --check
```

Ogni esecuzione produce un unico report che contiene le domande a cui solo tu puoi rispondere, le righe e i byte caricati all'avvio da ciascun harness prima e dopo, e le modifiche numerate con i relativi diff. Senza `--check`, la skill applica poi solo le modifiche che approvi.

## Requisiti

- Modello: classe Sonnet o superiore, effort high o superiore; un modello meno capace non svolge questo lavoro in modo adeguato.

Richiede un harness degli agenti con accesso alla shell e ai file, bash e gli strumenti standard BSD o GNU. La skill usa git, se presente.

## Limiti

- Non crea un `AGENTS.md` iniziale (usa `/init` del tuo harness) e non effettua il porting di una configurazione di Claude Code su Codex (a questo pensa `/import` di Codex).
- Modifica i file sul posto perché devono mantenere il proprio nome per essere caricati. Se presente, git conserva la versione precedente; senza git, la skill salva una copia di ciascun file prima di modificarlo.
