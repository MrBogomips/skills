---
source: "skills/optimize-agents-md/README.md"
sourceHash: "2c6772b0a16e9a04"
summary: "Snellisce e ristruttura i file AGENTS.md e CLAUDE.md di un progetto senza alterare le indicazioni per gli agenti; propone ogni modifica come diff da approvare."
---

# optimize-agents-md

`optimize-agents-md` snellisce e ristruttura i file di istruzioni di un progetto (`AGENTS.md`, `CLAUDE.md`, file annidati e `.claude/rules`) per ridurre il contesto usato a ogni esecuzione, senza alterare le indicazioni per gli agenti. Rimuove lo storico, risolve i conflitti con le skill del progetto e sposta in file caricati su richiesta i dettagli necessari solo per cartelle o attività specifiche.

## Perché

Nel tempo i file di istruzioni accumulano storico, regole già coperte da una skill e dettagli legati a una singola cartella ma caricati comunque a ogni esecuzione. A snellirli a mano si rischia di perdere qualche regola.

La skill misura righe e byte caricati all'avvio da ciascun harness, prima e dopo. Presenta ogni intervento come diff da approvare e poi verifica che nessuna riga sia stata rimossa senza conferma. Se il file è già snello, lo segnala e non propone modifiche.

## Come funziona

Per un progetto letto da più di un harness, la skill punta a un'unica fonte di istruzioni anziché a due copie da tenere allineate: un solo `AGENTS.md` reale, `CLAUDE.md` come link simbolico relativo a quel file e le righe che servono solo a Claude Code in `.claude/CLAUDE.md`. Un link simbolico funziona da qualsiasi cartella di avvio, mentre un `CLAUDE.md` che importa `@AGENTS.md` viene ignorato dalle esecuzioni headless e dalle sessioni avviate in una sottocartella; per questo l'import viene proposto solo per i clone su Windows senza link simbolici. Aspettati che la proposta cambi la struttura del repository, sotto forma di diff da approvare; se rifiuti, la skill elenca le divergenze tra i due file e ti chiede quale versione sia corretta.

## Installazione

```bash
npx skills add MrBogomips/skills --skill optimize-agents-md
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `optimize-agents-md` anziché `bogoskills:optimize-agents-md`.

## Uso

```text
/bogoskills:optimize-agents-md [--check] [--threshold N] [path]
```

| Argomento | Descrizione |
| --- | --- |
| `--check` | Solo report e proposte; non modifica alcun file. |
| `--threshold N` | Dimensione minima in righe perché convenga spostare un blocco fuori dal file nella root (predefinito: 20). |
| `path` | Root del progetto (predefinito: la root di git, oppure la cartella corrente in assenza di git). |

Per vedere in anteprima il report senza modificare i file, esegui:

```text
/bogoskills:optimize-agents-md --check
```

Ogni esecuzione produce un unico report con le domande a cui solo tu puoi rispondere, le righe e i byte caricati all'avvio da ciascun harness (prima e dopo) e le modifiche numerate con i relativi diff. Senza `--check`, la skill applica poi solo quelle che approvi.

## Requisiti

- Modello: classe Sonnet o superiore, effort high o superiore; un modello meno capace non svolge bene questo lavoro.

Richiede bash, gli strumenti standard BSD o GNU e un harness degli agenti con accesso a shell e file. La skill usa git, se presente.

## Limiti

- Non crea un `AGENTS.md` iniziale (usa `/init` del tuo harness) e non migra una configurazione di Claude Code su Codex (a questo pensa `/import` di Codex).
- Modifica direttamente i file esistenti perché devono mantenere il loro nome per essere caricati. Se presente, git conserva la versione precedente; altrimenti la skill salva una copia di ogni file prima di modificarlo.

## Skill correlate

- **Alternativa**: [`kaizen`](../../kaizen/skills/kaizen/README.md): quando le correzioni devono nascere da ciò che è andato storto in una sessione, non dalle dimensioni e dalla struttura dei file.
- **Workflow**: [Mantenere snelle le istruzioni per gli agenti](../../README.md#keep-agent-instructions-lean): snellire i file di istruzioni dopo averli corretti.
