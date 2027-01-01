---
source: "plugins/kaizen/skills/kaizen/README.md"
sourceHash: "35468f65631c67c1"
summary: "Esamina la sessione corrente di Claude Code e trasforma i suoi errori, rilavorazioni e ambiguità in piccole correzioni ai file del progetto, applicate solo per le voci che indichi."
---

# kaizen

`kaizen` esamina la sessione corrente di Claude Code. Riconduce errori, correzioni, rilavorazioni e ambiguità della sessione alla skill, alla regola, alla riga di `CLAUDE.md`, all'hook o all'impostazione da cui derivano, e propone piccole modifiche ai file del progetto. Applica solo le voci che indichi.

## Perché

Quando una riga di `CLAUDE.md` indica il comando sbagliato, una skill punta a una cartella che non c'è o due regole sono in conflitto, la sessione lo paga in errori e rilavorazioni. `kaizen` esamina solo ciò che è successo nella sessione corrente, quindi ogni proposta cita un episodio; se non c'è nulla da correggere, si ferma con «nulla da rivedere». Con il plugin, un revisore separato in sola lettura controlla il testo proposto per le istruzioni prima che tu lo veda. Per ciò che non appartiene al progetto, come un plugin o la tua configurazione utente, dà consigli e indica a chi appartiene. Nessun file cambia finché non indichi le voci da applicare.

## Installazione

La skill è inclusa nel [plugin `kaizen`](../../README.md#installation). Puoi anche installarla da sola con la [CLI `skills`](https://github.com/vercel-labs/skills):

```bash
npx skills add MrBogomips/skills --skill kaizen -g
```

Installata da sola, non ha l'hook Stop che propone la retrospettiva né l'agente `kaizen-reviewer`, quindi la revisione passa da un subagente generico.

## Uso

Esegui la skill dalla chat:

```text
/kaizen
```

Puoi anche accettare la proposta dell'hook del plugin, oppure chiedere con parole tue, dopo la sessione, che cosa correggere nelle skill, nelle regole o nelle impostazioni del progetto. `kaizen` risponde in chat con un riepilogo: le proposte per il progetto, ognuna con le sue opzioni e il testo prima e dopo, seguite da consigli e rimandi. A questo punto nessun file è cambiato.

Per applicare le modifiche, rispondi con gli ID delle voci e le lettere delle opzioni, per esempio `apply A1a, A3`. Un semplice «ok» o «procedi» non applica nulla. Applicate le modifiche, ricevi un resoconto di ciò che è cambiato e di come annullarlo con git.

## Input e output

Legge la sessione corrente con la sua trascrizione. Dei file di istruzioni del progetto (`CLAUDE.md`, `AGENTS.md`), delle regole, delle skill, degli agenti, degli hook e delle impostazioni legge quelli a cui portano gli episodi. Non scrive alcun report: il riepilogo resta in chat. Quando le dai gli ID delle voci, modifica quei file, ma solo se git li traccia nel progetto, e non ne crea di nuovi.

## Requisiti

- Claude Code: la retrospettiva legge la sessione corrente e la sua trascrizione.
- Un progetto in un repository git: fuori da un repository ogni rilievo viene dato solo come consiglio.

## Limiti

- Modifica solo i file del progetto tracciati da git e, se uno di questi ha modifiche non ancora incluse in un commit, prima chiede. Per la configurazione utente, i plugin, le impostazioni gestite, i file generati e i file non tracciati dà solo consigli. Non modifica mai la memoria automatica; un fatto che viene da lì e che ha contato può però essere proposto per un file del progetto.
- Non crea mai skill o agenti e non fa mai il commit delle modifiche.
- Esamina solo la sessione in cui gira e non scrive alcun file di report; sia il riepilogo sia il resoconto restano in chat.
- Per un rilievo che spetta a un altro strumento, come `/doctor` o `/insights`, rimanda a quello strumento invece di sostituirlo.

## Skill correlate

- **Alternativa**: [`optimize-agents-md`](../../../bogoskills/skills/optimize-agents-md/README.md): quando i file di istruzioni sono troppo lunghi o si sovrappongono, qualunque cosa sia successa nella sessione.
- **Si combina con**: [`done`](../../../bogoskills/skills/done/README.md): verifica la sessione rispetto alla sua Definition of Done e riordina dopo la retrospettiva.
- **Workflow**: [Chiudere una sessione di lavoro](../../../../README.md#close-a-work-session): trasformare gli attriti della sessione in correzioni prima di chiuderla.
- **Workflow**: [Mantenere snelle le istruzioni per gli agenti](../../../../README.md#keep-agent-instructions-lean): correggere le istruzioni a partire da ciò che è andato storto, poi snellirle.
