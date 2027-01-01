---
source: "plugins/personal-voice/skills/voice-maintain/README.md"
sourceHash: "12aaa547bff00c57"
summary: "Rivede il tuo profilo di voce quando lo chiedi, propone quali osservazioni promuovere a regole e che cosa unire o togliere, e fa passare l'archivio di un progetto da personale a versionato e viceversa."
---

# voice-maintain

`voice-maintain` rivede il tuo profilo di voce quando lo chiedi ed elenca proposte numerate, ciascuna con le sue prove: osservazioni pronte a diventare regole, regole che si sovrappongono o si contraddicono, regole superate o che non aggiungono nulla. A parte la data di ogni esecuzione, cambia solo le voci che indichi. Può anche far passare l'archivio di un progetto da personale a versionato e viceversa.

## Perché

Un profilo lasciato crescere da solo trasformerebbe correzioni occasionali in regole, terrebbe regole in conflitto e si allungherebbe a ogni sessione. Le regole cambiano solo con `voice-maintain`, e ogni aggiornamento dipende da te.

- Un'osservazione viene proposta come regola quando compare in due testi indipendenti; una singola occorrenza viene proposta solo se lo chiedi esplicitamente.
- Nulla cambia finché non indichi le voci. Una risposta come «ok» non vale come approvazione.
- Il materiale personale non passa mai in un archivio di progetto, qualunque cosa tu approvi.

## Casi d'uso

### Trasformare una correzione ripetuta in una regola

**Contesto:** hai tolto «therefore» da due testi diversi e l'osservazione in sospeso li conserva entrambi come prova.

**Azione:** scrivi «rivedi il mio profilo di voce», poi rispondi con il numero di quella voce.

**Risultato:** la regola viene aggiunta a `languages/en.md` nel tuo archivio globale e l'osservazione viene tolta da `observations.md`.

### Condividere il glossario di un progetto con il tuo team

**Contesto:** la cartella `.personal-voice/` del progetto è personale, quindi Git la ignora.

**Azione:** scrivi «vorrei condividere il glossario del progetto con il team», leggi che cosa comporta versionarlo e conferma.

**Risultato:** `git status` mostra `.personal-voice/` come non tracciata, pronta per il commit; nessun commit viene fatto in automatico.

## Uso

`personal-voice:voice-maintain` non ha argomenti e si avvia solo quando lo chiedi («rivedi il mio profilo di voce») o accetti un suggerimento di [`voice-learn`](../voice-learn/README.md). Restituisce un elenco numerato come questo:

```text
1. PROMOTE → global › languages/en.md › Avoid
   [en] Avoid "therefore"; drop it or restructure the sentence. (evidence: 2)
   Evidence: 2026-09-18 meeting follow-up to the team · "Therefore, we postpone…" → "We postpone…"
             2026-09-25 retrospective reminder to the team · "I never use 'therefore'"
```

Rispondi con le voci da applicare (per esempio `1, 3 remove, 2 keep A`), oppure con `all` per applicare tutte quelle che non richiedono una decisione. Per una promozione puoi anche scrivere `1 edit: <new text>` o `1 scope: project`. Le voci che non indichi restano come sono.

## Input e output

`voice-maintain` legge l'archivio globale e la cartella `.personal-voice/` del progetto corrente. Per le voci che indichi scrive le regole nei file del profilo, toglie le osservazioni da cui vengono ed elimina o accorcia voci ed estratti. Quando uno spostamento o una promozione ha come destinazione un archivio di progetto che ancora non esiste, `voice-maintain` prima lo crea. Ogni esecuzione registra la propria data (`last_maintenance`) nell'`observations.md` globale. Per far passare un archivio di progetto da personale a versionato, o viceversa, la skill modifica il file `.git/info/exclude` del repository, mai `.gitignore`. Per i dettagli sui file vedi [il formato dell'archivio](../../shared/store-format.md).

## Requisiti

Il plugin `personal-voice` con l'impostazione [`store_dir`](../../README.md#configuration) configurata. Se `store_dir` non è impostata, `voice-maintain` spiega come configurarla e si ferma.

## Limiti

- `voice-maintain` non si avvia mai da sola.
- Tra gli archivi di progetto raggiunge solo quello del progetto corrente. Per limitare una regola a un altro progetto, esegui `voice-maintain` in quel progetto.
- Non fa il commit delle modifiche. Quando un archivio diventa versionato, il commit dei file lo fai tu; quando lo riporti a personale, i file già in un commit restano nella cronologia di Git, e restano tracciati finché non chiedi `git rm -r --cached .personal-voice`.

## Skill correlate

- **Si combina con**: [`voice-learn`](../voice-learn/README.md): registra le osservazioni che questa skill rivede.
- **Workflow**: [Scrivere con la propria voce e mantenerla aggiornata](../../../../README.md#write-in-your-voice-and-keep-it-current): promuovere le osservazioni a regole e sfoltire il profilo.
