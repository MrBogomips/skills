---
source: "skill-maker/skills/skill-readme/README.md"
sourceHash: "ae4f2727054fbc05"
summary: "Verifica e prepara la bozza del README pubblico di un plugin di Claude Code e di ogni skill che distribuisce, in base a un contratto di sezioni fisso."
---

# skill-readme

Verifica e prepara la bozza del file `README.md` pubblico di un plugin e di ogni skill che distribuisce. Produce note di revisione che elencano ogni problema indicando file, sezione e riscontri, oltre a un README conciso per ciascun componente in modalità bozza.

## Perché

Un README scritto a mano finisce per disallinearsi dal codice, mentre una bozza generata da un modello senza controlli inventa comandi o ripete l'intero `SKILL.md`. Questa skill mantiene ogni README conciso e accurato: uno script ne controlla struttura e dimensioni, mentre un revisore separato verifica ogni affermazione confrontandola con i file del componente. Inoltre, preserva i contenuti esistenti.

## Casi d'uso

### Individuare i problemi in un README esistente

**Contesto:** Al plugin sono stati aggiunti un agente e un'impostazione dopo la stesura del README.

**Azione:** Esegui `/skill-maker:skill-readme check <plugin folder>`.

**Risultato:** Note di revisione nella risposta, con l'elenco di ogni rilievo organizzato per sezione e riga.

### Ristrutturare un README senza perderne il contenuto

**Contesto:** Il README di una skill ha sezioni proprie, tra cui una generata da un tool.

**Azione:** Esegui `/skill-maker:skill-readme draft <skill folder> <output folder>`.

**Risultato:** Una bozza con le sezioni previste dal contratto all'inizio seguite dalle sezioni esistenti conservate, più un file `review-notes.md` con le domande rimaste in sospeso per te.

## Uso

```text
/skill-maker:skill-readme check|draft <plugin or skill folder> [output folder]
```

`check` è in sola lettura. `draft` scrive nella cartella di output e non sovrascrive mai un README esistente; la skill applica una bozza solo quando lo chiedi. Se ometti la cartella, la skill usa il plugin nella directory di lavoro.

Consulta [references/contract.md](references/contract.md) per le sezioni obbligatorie del README.

## Requisiti

Il plugin `skill-maker` e Python 3.9 o versione successiva disponibile come `python3`.

## Limiti

- Opera su un solo plugin alla volta.
- Verifica le affermazioni confrontandole con i file, senza eseguire il componente.
- Il contratto è fisso e sono supportati solo README in inglese.
