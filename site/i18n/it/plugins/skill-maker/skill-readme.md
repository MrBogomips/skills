---
source: "skill-maker/skills/skill-readme/README.md"
sourceHash: "5abeee8062e5cec6"
summary: "Verifica e prepara la bozza del README pubblico di un plugin di Claude Code e di ogni skill che include, secondo un contratto fisso per le sezioni."
---

# skill-readme

Verifica e prepara la bozza del file `README.md` pubblico di un plugin e di ogni skill che include. Produce note di revisione che elencano ogni problema indicando file, sezione e riscontri; in modalità bozza genera anche un README conciso per ciascun componente.

## Perché

Un README scritto a mano finisce per disallinearsi dal codice, mentre una bozza generata da un modello senza controlli inventa comandi o ripete l'intero `SKILL.md`. Questa skill mantiene ogni README conciso e accurato: uno script controlla struttura e dimensioni; un revisore separato verifica ogni affermazione rispetto ai file del componente. Conserva i contenuti esistenti che servono a chi legge ed elenca nelle note ciò che taglia. Il README di ciascuna skill rimanda inoltre alle skill correlate presenti nel repository, anche tra plugin diversi, e la verifica individua le relazioni mancanti o unidirezionali.

## Casi d'uso

### Individuare i problemi in un README esistente

**Contesto:** Dopo la stesura del README sono stati aggiunti al plugin un agente e un'impostazione.

**Azione:** Esegui `/skill-maker:skill-readme check <plugin folder>`.

**Risultato:** Note di revisione nella risposta, con ogni rilievo organizzato per sezione e riga.

### Ristrutturare un README che hai già

**Contesto:** Il README di una skill ha sezioni proprie, tra cui una generata da uno strumento.

**Azione:** Esegui `/skill-maker:skill-readme draft <skill folder> <output folder>`.

**Risultato:** Una bozza che apre con le sezioni previste dal contratto e conserva di seguito quelle esistenti, oltre a un file `review-notes.md` con le domande rimaste in sospeso per te.

### Collegare una skill al resto del repository

**Contesto:** Hai aggiunto una skill accanto ad altre in un repository che ospita diversi plugin.

**Azione:** Esegui `/skill-maker:skill-readme draft <skill folder>`.

**Risultato:** Una sezione `Related skills` che ne indica alternative, abbinamenti e workflow, più le righe speculari da aggiungere ai README delle altre skill, elencate nelle note per la tua approvazione.

## Uso

```text
/skill-maker:skill-readme check|draft <plugin or skill folder> [output folder]
```

`check` è in sola lettura. `draft` scrive nella cartella di output e non sovrascrive mai un README esistente; la skill applica una bozza solo quando glielo chiedi. Se ometti la cartella del plugin o della skill, la skill usa il plugin nella directory di lavoro. Se ometti la cartella di output, le bozze vanno in `readme-drafts/<plugin name>/` nella directory temporanea della sessione, ciascun README nel suo percorso all'interno del plugin, con `review-notes.md` accanto. La modalità check non scrive nulla e fornisce le note nella risposta.

Consulta [references/contract.md](references/contract.md) per le sezioni obbligatorie del README.

## Requisiti

Il plugin `skill-maker` e Python 3.9 o successivo, disponibile come `python3`.

## Limiti

- Opera su un solo plugin alla volta.
- Verifica le affermazioni rispetto ai file, senza eseguire il componente.
- Il contratto è fisso e la skill gestisce solo README in inglese.

## Skill correlate

- **Si combina con**: [`skill-new`](../skill-new/README.md): fa scrivere la skill di cui poi stendi il README.
- **Workflow**: [Creare una nuova skill](../../../README.md#create-a-new-skill): stendere la bozza del README della nuova skill.
