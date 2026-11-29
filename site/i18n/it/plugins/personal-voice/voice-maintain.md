---
source: "personal-voice/skills/voice-maintain/README.md"
sourceHash: "ef0d915e347aad21"
summary: "Rivede il profilo di voce quando lo chiedi, propone quali osservazioni trasformare in regole e cosa unire, risolvere o rimuovere, e modifica solo le voci che indichi."
---

# voice-maintain

`voice-maintain` rivede il profilo di voce quando lo chiedi ed elenca proposte numerate supportate da riscontri: osservazioni pronte a diventare regole, regole sovrapposte o in contraddizione e regole superate o che non aggiungono nulla. Modifica solo le voci che indichi e può anche cambiare l'archivio della voce di un progetto da personale a versionato e viceversa.

## Perché

Un profilo lasciato crescere da solo finirebbe per trasformare correzioni occasionali in regole, conservare regole in conflitto e allungarsi a ogni sessione. `voice-maintain` è l'unico punto in cui le regole cambiano, e ogni aggiornamento spetta a te.

- Un'osservazione viene proposta come regola quando compare in due testi indipendenti; una singola occorrenza viene proposta solo se lo chiedi esplicitamente.
- Non cambia nulla finché non indichi le voci. Una risposta come "ok" non vale come approvazione.
- Il materiale personale non viene mai spostato nell'archivio di un progetto, indipendentemente da ciò che approvi.

## Casi d'uso

### Trasformare una correzione ripetuta in una regola

**Contesto:** Hai rimosso "therefore" da due testi diversi e l'osservazione in sospeso conserva entrambi i casi come riscontro.

**Azione:** Scrivi "rivedi il mio profilo di voce", poi rispondi con il numero di quella voce.

**Risultato:** La regola viene aggiunta a `languages/en.md` nell'archivio globale e l'osservazione viene rimossa da `observations.md`.

### Condividere il glossario di un progetto con il team

**Contesto:** La cartella `.personal-voice/` del progetto è personale, quindi Git la ignora.

**Azione:** Scrivi "vorrei condividere il glossario del progetto con il team", verifica cosa comporta il versionamento e conferma.

**Risultato:** `git status` mostra `.personal-voice/` come non tracciata e pronta per il commit; nessun commit viene eseguito automaticamente.

## Uso

`personal-voice:voice-maintain` non accetta argomenti e si avvia solo quando lo chiedi ("rivedi il mio profilo di voce") o quando accetti un suggerimento di [`voice-learn`](../voice-learn/README.md). Restituisce un elenco numerato come il seguente:

```text
1. PROMOTE → global › languages/en.md › Avoid
   [en] Avoid "therefore"; drop it or restructure the sentence. (evidence: 2)
   Evidence: 2026-09-18 meeting follow-up to the team · "Therefore, we postpone…" → "We postpone…"
             2026-09-25 retrospective reminder to the team · "I never use 'therefore'"
```

Rispondi con le voci da applicare (ad esempio `1, 3 remove, 2 keep A`), oppure con `all` per applicare tutte le voci che non richiedono una decisione. Per una promozione puoi anche scrivere `1 edit: <new text>` o `1 scope: project`. Le voci che non indichi restano invariate.

## Input e output

`voice-maintain` legge l'archivio globale e la cartella `.personal-voice/` del progetto corrente. Per le voci che indichi, scrive le regole nei file del profilo e rimuove le osservazioni da cui provengono. Il passaggio dell'archivio di un progetto tra personale e versionato modifica il file `.git/info/exclude` del repository, mai `.gitignore`. Consulta [il formato dell'archivio](../../shared/store-format.md) per i dettagli sui file.

## Requisiti

Il plugin `personal-voice` con l'impostazione `store_dir` configurata. Se `store_dir` non è impostata, `voice-maintain` spiega come configurarla e si interrompe.

## Limiti

- `voice-maintain` non si avvia mai autonomamente.
- Opera solo sull'archivio del progetto corrente. Per circoscrivere una regola a un altro progetto, eseguilo in quel progetto.
- Non esegue il commit delle modifiche. Dopo aver impostato un archivio come versionato, esegui tu il commit dei file; i file già sottoposti a commit restano nella cronologia di Git quando torni alla modalità personale.
