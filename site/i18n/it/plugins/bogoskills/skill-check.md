---
source: "skill-maker/skills/skill-check/README.md"
sourceHash: "52ba36aa0cfc7063"
summary: "Controlla una skill o un plugin in base al regolamento di scrittura di skill-maker e risolve solo i rilievi che approvi per ID."
---

# skill-check

Controlla una skill, o tutte le skill e gli agenti di un plugin, in base al regolamento di scrittura. Restituisce un report numerato in cui ogni rilievo include l'ID della regola, la gravità, `path:line` e una proposta di correzione. Poi risolve solo i rilievi che indichi e ripete il controllo.

## Perché

Quando gli è stato chiesto di controllare e correggere una skill prima della pubblicazione, un agente senza questa skill l'ha riscritta direttamente: ha modificato il comportamento dello script, non ha notato una cartella di test al suo interno e non ha fornito alcuna prova. skill-check invece genera prima un report, motiva ogni rilievo con una regola e una riga e modifica solo ciò che approvi. A individuare i problemi sono un validatore e un revisore indipendente in sola lettura, così l'agente che applica le correzioni non è l'unico a giudicare.

## Uso

```text
/skill-maker:skill-check <skill or plugin folder> [--custom]
```

- Una cartella con `SKILL.md` è una singola skill, all'interno di un plugin o autonoma. Una cartella con `.claude-plugin/plugin.json` è un intero plugin.
- `--custom` contrassegna le skill che non vengono mai pubblicate e salta il controllo della lingua inglese. Senza questa opzione, skill-check legge i file di istruzioni del progetto per capire se sono destinate alla pubblicazione e, se non è specificato, lo chiede.
- Rispondi al report con gli ID (`F1 F3`) oppure con `all`. "ok" non vale come approvazione: la skill ripete la richiesta.

Su una skill con tre problemi inseriti appositamente, il primo report li ha elencati tutti e tre (da F1 a F3) con `path:line`, e nessun file è stato modificato fino alla risposta `F1 F3`.

## Requisiti

Il plugin `skill-maker` e Python 3.9 o superiore come `python3`. Si consigliano skill-creator e plugin-dev: vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- Una skill o un plugin per esecuzione. Per una raccolta, usa `skill-audit`; per i README, `skill-readme`.
- Legge i file, ma non esegue eval né ottimizza i trigger: per queste operazioni rimanda a skill-creator, oltre che a `claude plugin eval` e `/doctor prompt-audit` in Claude Code.
- Senza uno strumento per subagenti, è lo stesso agente a svolgere la revisione e il report lo segnala.

## Skill correlate

- **Alternativa**: [`skill-audit`](../skill-audit/README.md): per un'intera cartella di skill, con un verdetto per ciascuna (mantenere, migliorare, unire o ritirare).
- **Si combina con**: [`skill-new`](../skill-new/README.md): valuta se una skill debba esistere e la fa scrivere; `skill-check` poi la verifica.
- **Workflow**: [Creare una nuova skill](../../../README.md#create-a-new-skill): verificare la nuova skill rispetto alle regole.
