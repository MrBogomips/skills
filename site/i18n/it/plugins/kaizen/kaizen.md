---
source: "kaizen/skills/kaizen/README.md"
sourceHash: "d27ccd7b1ea3eb2f"
summary: "Esamina la sessione corrente di Claude Code e trasforma errori, rifacimenti e ambiguità in piccole correzioni ai file del progetto, applicate solo agli elementi che indichi."
---

# kaizen

`kaizen` esamina la sessione corrente di Claude Code. Riconduce gli errori, le correzioni, i rifacimenti e le ambiguità della sessione alla skill, alla regola, alla riga di `CLAUDE.md`, all'hook o all'impostazione che li ha originati, e propone piccole modifiche ai file del progetto. Applica solo gli elementi che indichi.

## Perché

Quando una riga di `CLAUDE.md` indica il comando sbagliato, una skill punta a una cartella mancante o due regole entrano in conflitto, la sessione ne paga il prezzo in errori e rifacimenti. `kaizen` esamina solo ciò che è accaduto nella sessione corrente, quindi ogni proposta cita un episodio concreto; se non c'è nulla da correggere, si ferma con "nulla da rivedere". Un revisore separato in sola lettura controlla il testo delle istruzioni proposte prima che ti venga mostrato. Per le risorse che non appartengono al progetto, come un plugin o la configurazione utente, fornisce suggerimenti e ne identifica il proprietario. Nessun file viene modificato finché non indichi gli elementi da applicare.

## Installazione

La skill è inclusa nel [plugin `kaizen`](../../README.md#installation). Puoi anche installarla come skill autonoma con la [CLI `skills`](https://github.com/vercel-labs/skills):

```bash
npx skills add MrBogomips/skills/kaizen -g
```

Se installata come skill autonoma, non sono presenti né l'hook Stop che propone la retrospettiva né l'agente `kaizen-reviewer`, quindi la revisione viene eseguita tramite un sottoagente generico.

## Uso

Esegui la skill dalla chat:

```text
/kaizen
```

Puoi anche accettare la proposta dell'hook del plugin, oppure chiedere in linguaggio naturale cosa correggere nelle skill, nelle regole o nelle impostazioni del progetto al termine della sessione. `kaizen` risponde nella chat con un riepilogo: le proposte per il progetto, ciascuna con le relative opzioni e il testo prima e dopo la modifica, seguite da suggerimenti e indicazioni. A questo punto nessun file è ancora stato modificato.

Per applicare le modifiche, rispondi indicando gli ID degli elementi e le lettere delle opzioni, ad esempio `apply A1a, A3`. Un semplice "ok" o "procedi" non applica nulla. Una volta applicate le modifiche, riceverai un resoconto di ciò che è cambiato e di come annullarlo con git.

## Requisiti

- Claude Code: la retrospettiva legge la sessione corrente e la relativa trascrizione.
- Un progetto in un repository git: al di fuori di esso, ogni risultato viene fornito solo come suggerimento.

## Limiti

- Modifica solo i file del progetto tracciati da git. La configurazione utente, i plugin, le impostazioni gestite, i file generati e i file non tracciati ricevono solo suggerimenti. La memoria automatica non viene mai modificata, anche se un'informazione al suo interno che si è rivelata rilevante può essere proposta per un file del progetto.
- Non crea mai skill o agenti e non esegue mai il commit delle modifiche.
- Esamina solo la sessione in cui viene eseguita e non scrive alcun file di report; sia il riepilogo sia il resoconto restano nella chat.
- Rimanda allo strumento competente per un determinato risultato, come `/doctor` o `/insights`, invece di sostituirsi ad esso.
