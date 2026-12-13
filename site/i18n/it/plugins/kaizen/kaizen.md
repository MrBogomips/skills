---
source: "kaizen/skills/kaizen/README.md"
sourceHash: "a2c519b6bd251558"
summary: "Esamina la sessione corrente di Claude Code e trasforma errori, rilavorazioni e ambiguità in piccole correzioni ai file del progetto, ma applica solo gli elementi che indichi."
---

# kaizen

`kaizen` esamina la sessione corrente di Claude Code. Riconduce errori, correzioni, rilavorazioni e ambiguità alla skill, alla regola, alla riga di `CLAUDE.md`, all'hook o all'impostazione che li ha causati, e propone piccole modifiche ai file del progetto. Applica solo gli elementi che indichi.

## Perché

Quando una riga di `CLAUDE.md` indica il comando sbagliato, una skill punta a una cartella mancante o due regole entrano in conflitto, la sessione ne paga il prezzo in errori e rilavorazioni. `kaizen` esamina solo ciò che è successo nella sessione corrente, quindi ogni proposta cita un episodio concreto; se non c'è nulla da correggere, si ferma con "nulla da rivedere". Con il plugin, un revisore separato in sola lettura controlla il testo delle istruzioni proposte prima che tu lo veda. Per le risorse che non appartengono al progetto, come un plugin o la configurazione utente, fornisce suggerimenti e ne indica il proprietario. Non modifica alcun file finché non indichi gli elementi da applicare.

## Installazione

La skill è inclusa nel [plugin `kaizen`](../../README.md#installation). Puoi anche installarla come skill autonoma con la [CLI `skills`](https://github.com/vercel-labs/skills):

```bash
npx skills add MrBogomips/skills/kaizen -g
```

Se la installi come skill autonoma, mancano sia l'hook Stop che propone la retrospettiva sia l'agente `kaizen-reviewer`, quindi la revisione passa a un sottoagente generico.

## Uso

Esegui la skill dalla chat:

```text
/kaizen
```

Puoi anche accettare la proposta dell'hook del plugin oppure chiedere in linguaggio naturale, al termine della sessione, cosa correggere nelle skill, nelle regole o nelle impostazioni del progetto. `kaizen` risponde in chat con un riepilogo: le proposte per il progetto, ognuna con le proprie opzioni e il testo prima e dopo la modifica, seguite da suggerimenti e indicazioni. A questo punto non ha ancora modificato alcun file.

Per applicare le modifiche, rispondi indicando gli ID degli elementi e le lettere delle opzioni, ad esempio `apply A1a, A3`. Un semplice "ok" o "procedi" non applica nulla. Dopo l'applicazione, ricevi un resoconto di ciò che è cambiato e di come annullarlo con git.

## Requisiti

- Claude Code: la retrospettiva legge la sessione corrente e la sua trascrizione.
- Un progetto in un repository git: senza un repository git, ogni rilievo viene presentato solo come suggerimento.

## Limiti

- Modifica solo i file del progetto tracciati da git. Per la configurazione utente, i plugin, le impostazioni gestite, i file generati e i file non tracciati fornisce solo suggerimenti. Non modifica mai la memoria automatica; se però contiene un'informazione che si è rivelata rilevante, può proporla per un file del progetto.
- Non crea mai skill o agenti e non esegue mai il commit delle modifiche.
- Esamina solo la sessione in cui la esegui e non scrive alcun file di report; sia il riepilogo sia il resoconto restano in chat.
- Per ciascun rilievo rimanda allo strumento competente, come `/doctor` o `/insights`, anziché svolgerne il compito.

## Skill correlate

- **Alternativa**: [`optimize-agents-md`](../../../skills/optimize-agents-md/README.md): quando i file di istruzioni sono troppo lunghi o si sovrappongono, a prescindere da ciò che è successo nella sessione.
- **Si combina con**: [`done`](../../../skills/done/README.md): verifica la sessione rispetto alla Definition of Done e riordina dopo la retrospettiva.
- **Workflow**: [Chiudere una sessione di lavoro](../../../README.md#close-a-work-session): trasformare gli intoppi della sessione in correzioni prima di chiuderla.
- **Workflow**: [Mantenere snelle le istruzioni per gli agenti](../../../README.md#keep-agent-instructions-lean): correggere le istruzioni in base a ciò che è andato storto, poi snellirle.
