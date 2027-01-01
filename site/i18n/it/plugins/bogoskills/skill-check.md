---
source: "plugins/bogoskills/skills/skill-check/README.md"
sourceHash: "e1b9dd9bd89f5dd9"
summary: "Controlla una skill o un plugin rispetto al regolamento di scrittura di bogoskills e corregge solo i rilievi che approvi indicandone l'ID."
---

# skill-check

Controlla una skill, o tutte le skill e gli agenti di un plugin, rispetto al regolamento di scrittura. Ricevi un report numerato in cui ogni rilievo ha l'ID della regola, la gravità, `path:line` e una correzione proposta. Poi `skill-check` corregge solo i rilievi che indichi e ripete il controllo.

## Perché

Alla richiesta di controllare e correggere una skill prima di pubblicarla, un agente che non usava `skill-check` l'ha riscritta subito: ha cambiato il comportamento dello script, non ha visto una cartella di test dentro la skill e non ha citato alcuna prova. `skill-check` prima riferisce, sostiene ogni rilievo con una regola e una riga, e modifica solo ciò che approvi. I problemi li trovano un validatore e un revisore indipendente in sola lettura (`rulebook-reviewer`), così l'agente che corregge non è l'unico a giudicare.

## Uso

```text
/bogoskills:skill-check <skill or plugin folder> [--custom]
```

- Una cartella con `SKILL.md` è una sola skill, dentro un plugin o a sé stante. Una cartella con `.claude-plugin/plugin.json` è un intero plugin.
- `--custom` indica skill che non vengono mai pubblicate e fa saltare il controllo sull'inglese. Se non lo specifichi, `skill-check` ricava dai file di istruzioni del tuo progetto se le skill sono di questo tipo e, quando i file non lo dicono, te lo chiede.
- Rispondi al report con gli ID (`F1 F3`) oppure con `all`. «ok» non è un'approvazione: la skill chiede di nuovo.

In un'esecuzione su una skill con tre problemi inseriti apposta, il primo report li ha elencati tutti e tre, da F1 a F3, con `path:line`, e nessun file è cambiato fino alla risposta `F1 F3`.

## Input e output

Legge la skill o il plugin con i suoi script e i suoi riferimenti, il regolamento di scrittura, l'esito registrato per una nuova skill (`baseline.md`) e i file di istruzioni del tuo progetto. Il report resta nella conversazione. Gli unici file che modifica sono quelli dei rilievi che approvi.

## Requisiti

Il plugin `bogoskills` e Python 3.9 o successivo, disponibile come `python3`. skill-creator e plugin-dev sono consigliati: vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- Una skill o un plugin per esecuzione. Per una raccolta usa `skill-audit`; per i README, `skill-readme`.
- Legge i file, non esegue eval e non mette a punto i trigger: per questo ti rimanda a skill-creator, e a `claude plugin eval` e `/doctor prompt-audit` in Claude Code.
- Senza uno strumento per i subagenti, la revisione la fa lo stesso agente, e il report lo dice.

## Skill correlate

- **Alternativa**: [`skill-audit`](../skill-audit/README.md): per un'intera cartella di skill, con un verdetto per ciascuna (mantenere, migliorare, unire o ritirare).
- **Si combina con**: [`skill-new`](../skill-new/README.md): decide se una skill debba esistere e la fa scrivere; `skill-check` poi la controlla.
- **Si combina con**: [`skill-readme`](../skill-readme/README.md): corregge gli errori dei README elencati dal controllo.
- **Workflow**: [Creare una nuova skill](../../../../README.md#create-a-new-skill): controllare la nuova skill rispetto al regolamento di scrittura.
