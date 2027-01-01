---
source: "plugins/bogoskills/skills/skill-readme/README.md"
sourceHash: "761414180dd8d4bb"
summary: "Controlla il README pubblico di un plugin di Claude Code e di ogni skill che distribuisce, e ne stende la bozza, secondo un unico contratto fisso di sezioni."
---

# skill-readme

Controlla il `README.md` pubblico di un plugin e di ogni skill che distribuisce, e ne stende la bozza. Ricevi delle note di revisione che elencano ogni problema con il file, la sezione e le prove; in modalità bozza, anche un README breve per ogni componente.

## Perché

Un README scritto a mano si allontana dal codice, mentre una bozza scritta da un modello, se nessuno la controlla, inventa comandi o ripete l'intero `SKILL.md`. Questa skill tiene ogni README conciso e accurato: uno script controlla struttura e dimensioni, e un revisore separato (l'agente `readme-reviewer`) confronta ogni affermazione con i file del componente. Conserva i contenuti esistenti che servono a chi legge ed elenca nelle note ciò che taglia. Il README di ogni skill rimanda inoltre alle skill correlate del suo repository, anche di altri plugin, e il controllo trova le relazioni mancanti o a senso unico.

## Casi d'uso

### Trovare che cosa non va in un README esistente

**Contesto:** Da quando il README è stato scritto, al tuo plugin si sono aggiunti un agente e un'impostazione.

**Azione:** Esegui `/bogoskills:skill-readme check <plugin folder>`.

**Risultato:** Note di revisione nella risposta, con ogni rilievo indicato per sezione e riga.

### Ristrutturare un README che hai già

**Contesto:** Il README di una skill ha sezioni proprie, tra cui una generata da uno strumento.

**Azione:** Esegui `/bogoskills:skill-readme draft <skill folder> <output folder>`.

**Risultato:** Una bozza che riporta prima le sezioni del contratto e poi quelle esistenti, conservate, più un file `review-notes.md` con le domande a cui devi rispondere tu.

### Collegare una skill al resto del repository

**Contesto:** Hai aggiunto una skill accanto ad altre in un repository che ospita diversi plugin.

**Azione:** Esegui `/bogoskills:skill-readme draft <skill folder>`.

**Risultato:** Una sezione `Related skills` che nomina le sue alternative, le skill con cui si combina e i suoi workflow. Nelle note trovi, da approvare, le righe speculari da aggiungere ai README delle altre skill.

## Uso

```text
/bogoskills:skill-readme check|draft <plugin or skill folder> [output folder]
```

`check` è in sola lettura. `draft` scrive nella cartella di output e non sovrascrive mai un README esistente; la skill applica una bozza solo quando lo chiedi. Se non indichi la cartella di un plugin o di una skill, la skill usa il plugin nella cartella di lavoro.

Per le sezioni obbligatorie del README vedi [references/contract.md](references/contract.md).

## Input e output

Legge il manifest, ogni `SKILL.md` con i suoi riferimenti, script e test, e i README già esistenti. `check` non scrive nulla: le note sono nella risposta. `draft` lascia le bozze nella cartella di output, per impostazione predefinita `readme-drafts/<plugin name>/` nella cartella temporanea della sessione. Ogni README si trova nel percorso che ha nel plugin, con `review-notes.md` accanto. Quando chiedi di applicare una bozza, questa sostituisce il `README.md` del componente.

## Requisiti

Il plugin `bogoskills` e Python 3.9 o successivo come `python3`.

## Limiti

- Lavora su un plugin alla volta.
- Verifica le affermazioni confrontandole con i file, senza eseguire il componente.
- Il contratto è fisso e la skill gestisce solo README in inglese.

## Skill correlate

- **Si combina con**: [`skill-new`](../skill-new/README.md): fa scrivere la skill di cui poi stendi il README.
- **Si combina con**: [`skill-check`](../skill-check/README.md): controlla la skill in sé ed elenca gli errori del suo README.
- **Si combina con**: [`skill-audit`](../skill-audit/README.md): giudica le skill di una raccolta, non i loro README.
- **Workflow**: [Creare una nuova skill](../../../../README.md#create-a-new-skill): stendere la bozza del README della nuova skill.
