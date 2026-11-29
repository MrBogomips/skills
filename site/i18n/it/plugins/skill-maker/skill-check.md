---
source: "skill-maker/skills/skill-check/README.md"
sourceHash: "d599cd4600961af9"
summary: "Controlla una skill o un plugin rispetto al regolamento di scrittura di skill-maker e corregge solo i rilievi che approvi per ID."
---

# skill-check

Controlla una skill, o tutte le skill e gli agenti di un plugin, rispetto al regolamento di scrittura. Restituisce un report numerato in cui ogni rilievo riporta l'ID della regola, la gravità, `path:line` e una proposta di correzione. La skill corregge poi solo i rilievi che indichi e ripete il controllo.

## Perché

Alla richiesta di controllare e correggere una skill prima della pubblicazione, un agente privo di questa skill l'ha riscritta direttamente: ha modificato il comportamento dello script, non ha notato una cartella di test all'interno della skill e non ha citato alcuna prova.
skill-check genera prima un report, supporta ogni rilievo con una regola e una riga e modifica solo ciò che approvi.
Un validatore e un revisore indipendente in sola lettura individuano i problemi, così l'agente che applica le correzioni non è l'unico a giudicare.

## Uso

```text
/skill-maker:skill-check <skill or plugin folder> [--custom]
```

- Una cartella con `SKILL.md` è una singola skill, all'interno di un plugin o autonoma. Una cartella con
  `.claude-plugin/plugin.json` è un intero plugin.
- `--custom` contrassegna le skill che non vengono mai pubblicate, saltando così il controllo della lingua inglese. Senza questa opzione, la
  skill legge i file di istruzioni del progetto per capirlo e, se non lo specificano, lo chiede.
- Rispondi al report con gli ID (`F1 F3`) oppure con `all`. "ok" non è un'approvazione: la skill chiede di nuovo.

All'esecuzione su una skill con tre problemi inseriti appositamente, il primo report li ha elencati tutti e tre da F1 a F3 con
`path:line` e nessun file è stato modificato fino alla risposta `F1 F3`.

## Requisiti

Il plugin `skill-maker` e Python 3.9 o versione successiva come `python3`. Si consigliano skill-creator e plugin-dev:
vedi il [README del plugin](../../README.md#recommended-tools).

## Limiti

- Una skill o un plugin per esecuzione. Per una raccolta, usa `skill-audit`; per i README, `skill-readme`.
- Legge i file e non esegue eval né ottimizza i trigger: per queste operazioni rimanda a skill-creator, oltre che a
  `claude plugin eval` e `/doctor prompt-audit` in Claude Code.
- Senza uno strumento per subagenti, la revisione viene svolta dallo stesso agente e il report lo segnala.
