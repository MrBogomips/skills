---
source: "plugins/bogoskills/skills/optimize-agents-md/README.md"
sourceHash: "5f33a4861d5d2569"
summary: "Snellisce e ristruttura i file AGENTS.md e CLAUDE.md di un progetto senza cambiare ciò che dicono agli agenti; ogni modifica è proposta come diff che approvi tu."
---

# optimize-agents-md

`optimize-agents-md` snellisce e ristruttura i file di istruzioni di un progetto (`AGENTS.md`, `CLAUDE.md`, file annidati e `.claude/rules`) perché occupino meno contesto a ogni esecuzione, senza cambiare ciò che dicono agli agenti. Rimuove lo storico, risolve i conflitti con le skill del progetto e sposta in file caricati su richiesta i dettagli che servono solo per certe cartelle o attività.

## Perché

Con il tempo i file di istruzioni accumulano storico, regole già coperte da una skill e dettagli che riguardano una sola cartella ma vengono caricati comunque a ogni esecuzione. A sfoltirli a mano si rischia di perdere una regola.

Questa skill misura quante righe e quanti byte ogni harness (un agente con accesso alla shell e ai file, come Claude Code o Codex) carica all'avvio, prima e dopo. Propone ogni modifica come diff da approvare, poi controlla che nessuna riga sia sparita senza approvazione. Se il file è già snello lo dice, e propone solo correzioni per le righe superate o in conflitto.

## Come funziona

Per un progetto letto da più di un harness, la skill punta a un'unica fonte di istruzioni invece di due copie da tenere allineate: un solo `AGENTS.md` reale, `CLAUDE.md` come link simbolico relativo a quel file e le righe che servono solo a Claude Code in `.claude/CLAUDE.md`. Un link simbolico funziona da qualsiasi cartella di avvio, mentre un `CLAUDE.md` che importa `@AGENTS.md` viene saltato dalle esecuzioni headless e dalle sessioni avviate in una sottocartella; per questo l'import è proposto solo per i clone su Windows senza link simbolici. Aspettati la proposta di cambiare la struttura del repository, sotto forma di diff da approvare; se rifiuti, la skill elenca le differenze tra i due file e chiede quale dei due fa fede.

## Installazione

```bash
npx skills add MrBogomips/skills --skill optimize-agents-md
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `optimize-agents-md` invece di `bogoskills:optimize-agents-md`.

## Uso

```text
/bogoskills:optimize-agents-md [--check] [--threshold N] [path]
```

| Argomento | Descrizione |
| --- | --- |
| `--check` | Solo report e proposte; non modifica alcun file. |
| `--threshold N` | Dimensione minima, in righe, di un blocco che conviene spostare fuori dal file nella root (predefinito: 20). |
| `path` | Root del progetto (predefinito: la root di git, oppure la cartella corrente se git manca). |

Per vedere il report in anteprima senza modificare i file, esegui:

```text
/bogoskills:optimize-agents-md --check
```

Ogni esecuzione produce un unico report con le domande a cui solo tu puoi rispondere, le righe e i byte che ogni harness carica all'avvio, prima e dopo, e le modifiche numerate con i loro diff. Senza `--check`, la skill applica poi solo le modifiche che approvi.

## Input e output

Legge tutti i file di istruzioni del progetto (`AGENTS.md`, `CLAUDE.md`, file annidati, `.claude/rules/`), il `README.md` e le skill del progetto, e il codice citato nelle loro righe. Dopo la tua approvazione modifica i file di istruzioni, e può spostare righe in file di istruzioni annidati, in documenti caricati su richiesta (dove il progetto li tiene, altrimenti in un posto che propone, come `docs/agents/`) oppure in una skill nuova o esistente. Il report resta nella conversazione.

## Requisiti

- Modello: classe Sonnet o superiore, effort high o superiore; un modello meno capace non svolge abbastanza bene questo lavoro.
- Un harness, cioè un agente con accesso alla shell e ai file (come Claude Code o Codex), bash e gli strumenti standard BSD o GNU. La skill usa git quando c'è.

## Limiti

- Non crea un `AGENTS.md` iniziale (puoi usare `/init` del tuo harness) e non porta una configurazione di Claude Code su Codex (lo fa `/import` di Codex).
- Modifica i file sul posto, perché per essere caricati devono mantenere il loro nome. Quando c'è, git conserva la versione precedente; senza git, la skill salva una copia di ogni file prima di modificarlo.

## Skill correlate

- **Alternativa**: [`kaizen`](../../../kaizen/skills/kaizen/README.md): quando le correzioni devono nascere da ciò che è andato storto in una sessione, non dalle dimensioni e dalla struttura dei file.
- **Workflow**: [Mantenere snelle le istruzioni per gli agenti](../../../../README.md#keep-agent-instructions-lean): snellire i file di istruzioni dopo averli corretti.
