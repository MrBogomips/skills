---
source: "personal-voice/skills/voice-maintain/README.md"
sourceHash: "e71ef3d73aed8e86"
summary: "Rivede il profilo di voce quando lo chiedi, propone quali osservazioni trasformare in regole e cosa unire o rimuovere, e fa passare l'archivio di un progetto da personale a versionato e viceversa."
---

# voice-maintain

`voice-maintain` rivede il profilo di voce quando lo chiedi ed elenca proposte numerate con i relativi riscontri: osservazioni pronte a diventare regole, regole che si sovrappongono o si contraddicono e altre superate o che non aggiungono nulla. A parte la data di ogni esecuzione, modifica solo le voci che indichi e può anche far passare l'archivio del profilo di un progetto da personale a versionato e viceversa.

## Perché

Un profilo lasciato crescere da solo finirebbe per trasformare correzioni occasionali in regole, conservare regole in conflitto e allungarsi a ogni sessione. `voice-maintain` è l'unico punto in cui le regole cambiano, e ogni aggiornamento spetta a te.

- `voice-maintain` propone un'osservazione come regola quando compare in due testi indipendenti; per una singola occorrenza lo fa solo se lo chiedi esplicitamente.
- Non cambia nulla finché non indichi le voci. Una risposta come "ok" non vale come approvazione.
- Il materiale personale non viene mai spostato nell'archivio di un progetto, qualunque cosa tu approvi.

## Casi d'uso

### Trasformare una correzione ripetuta in una regola

**Contesto:** Hai rimosso "therefore" da due testi diversi e l'osservazione in sospeso conserva entrambi i casi come riscontro.

**Azione:** Scrivi "rivedi il mio profilo di voce", poi rispondi con il numero di quella voce.

**Risultato:** `voice-maintain` aggiunge la regola a `languages/en.md` nell'archivio globale e rimuove l'osservazione da `observations.md`.

### Condividere il glossario di un progetto con il team

**Contesto:** La cartella `.personal-voice/` del progetto è personale, quindi Git la ignora.

**Azione:** Scrivi "vorrei condividere il glossario del progetto con il team", verifica cosa comporta il versionamento e conferma.

**Risultato:** `git status` mostra `.personal-voice/` come non tracciata e pronta per il commit; `voice-maintain` non fa commit in automatico.

## Uso

`personal-voice:voice-maintain` non accetta argomenti e si avvia solo quando lo chiedi ("rivedi il mio profilo di voce") o quando accetti un suggerimento di [`voice-learn`](../voice-learn/README.md). Mostra un elenco numerato come questo:

```text
1. PROMOTE → global › languages/en.md › Avoid
   [en] Avoid "therefore"; drop it or restructure the sentence. (evidence: 2)
   Evidence: 2026-09-18 meeting follow-up to the team · "Therefore, we postpone…" → "We postpone…"
             2026-09-25 retrospective reminder to the team · "I never use 'therefore'"
```

Rispondi con le voci da applicare (per esempio `1, 3 remove, 2 keep A`), oppure con `all` per applicare tutte quelle che non richiedono una decisione. Per una promozione puoi anche scrivere `1 edit: <new text>` o `1 scope: project`. Le voci che non indichi restano invariate.

## Input e output

`voice-maintain` legge l'archivio globale e la cartella `.personal-voice/` del progetto corrente. Per le voci che indichi, scrive le regole nei file del profilo, rimuove le osservazioni da cui provengono ed elimina o accorcia le voci del profilo e gli estratti. Ogni esecuzione registra la propria data (`last_maintenance`) nel file `observations.md` globale e, se una voce va spostata o promossa in un archivio di progetto che non esiste ancora, `voice-maintain` lo crea prima. Quando fai passare l'archivio di un progetto da personale a versionato o viceversa, modifica il file `.git/info/exclude` del repository, mai `.gitignore`. Consulta [il formato dell'archivio](../../shared/store-format.md) per i dettagli sui file.

## Requisiti

Il plugin `personal-voice` con l'impostazione [`store_dir`](../../README.md#configuration) configurata. Se `store_dir` non è definita, `voice-maintain` spiega come configurarla e si interrompe.

## Limiti

- `voice-maintain` non si avvia mai di sua iniziativa.
- Agisce solo sull'archivio del progetto corrente. Per limitare una regola a un altro progetto, esegui `voice-maintain` in quel progetto.
- Non fa il commit delle modifiche. Dopo aver impostato un archivio come versionato, fai tu il commit dei file; quelli già inclusi in un commit restano nella cronologia di Git quando torni alla modalità personale.

## Skill correlate

- **Si combina con**: [`voice-learn`](../voice-learn/README.md): registra le osservazioni da esaminare.
- **Workflow**: [Scrivere con la propria voce e mantenerla aggiornata](../../../README.md#write-in-your-voice-and-keep-it-current): promuovere le osservazioni a regole e ripulire il profilo.
