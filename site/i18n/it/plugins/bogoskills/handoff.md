---
source: "skills/handoff/README.md"
sourceHash: "7ce51d0cbbb938be"
summary: "Scrive un prompt per il passaggio di consegne che permette a un'altra sessione dell'agente o a un collega di proseguire un lavoro, con una patch o uno zip per il materiale a cui non ha accesso."
---

# handoff

`handoff` prepara un prompt che permette a un'altra sessione dell'agente o a un collega di proseguire il lavoro senza altre domande. Si concentra su un unico argomento, indica i file accessibili al destinatario e fornisce in una patch o in uno zip tutto ciò a cui non ha accesso.

## Perché

Quando il lavoro passa a un'altra sessione, a un'altra macchina o a un'altra persona, parte del contesto si perde: cosa è stato deciso, quali file sono rilevanti e di cosa non è mai stato fatto il push. Un riassunto scritto a memoria tralascia le modifiche presenti solo sulla tua macchina.

`handoff` verifica ogni informazione confrontandola con i file e con git, poi include insieme al prompt tutto il materiale a cui il destinatario non ha accesso. Ti chiede l'autorizzazione prima che qualsiasi dato sensibile esca dalla tua macchina. Non fa mai commit né modifica il repository, e fa il push solo quando confermi.

## Casi d'uso

### Proseguire in una nuova sessione sulla stessa macchina

**Contesto:** La sessione è diventata lunga e per un argomento serve ripartire da zero.

**Azione:** Chiedi un passaggio di consegne solo per quell'argomento, destinato a un'altra sessione.

**Risultato:** Il prompt viene copiato negli appunti con percorsi assoluti, pronto da incollare nella nuova sessione.

### Passare a un collega del lavoro di cui non hai fatto il push

**Contesto:** Un collega prende in carico una correzione che in parte è ancora senza commit sulla tua macchina.

**Azione:** Chiedi un passaggio di consegne indicando il nome del collega.

**Risultato:** `<topic>-handoff.zip` nella directory corrente, con `HANDOFF.md` e `changes.patch`.

### Istruire un agente cloud che accetta solo testo

**Contesto:** Un agente remoto clona il repository e riceve solo testo incollato.

**Azione:** Chiedi un passaggio di consegne per quell'agente.

**Risultato:** Un unico prompt con i percorsi relativi al repository, l'URL remoto, il branch e il commit, più le modifiche di cui non hai fatto il push, in formato diff inline.

## Installazione

```bash
npx skills add MrBogomips/skills --skill handoff
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `handoff` anziché `bogoskills:handoff`.

## Uso

```text
/bogoskills:handoff [--file] [--zip | --no-zip] [--patch | --no-patch] [free text]
```

Il testo libero facoltativo circoscrive l'argomento e può indicare il destinatario; se lo ometti, l'argomento predefinito è l'attività corrente. Senza flag, la skill sceglie la modalità di consegna in base al destinatario e a ciò a cui non ha accesso. `--zip` crea sempre uno zip, con copie complete dei file a meno che tu non aggiunga `--patch`; `--no-zip` non ne crea mai. `--patch` consegna le tue modifiche ai file del repository come diff rispetto all'ultimo commit di cui è stato fatto il push; `--no-patch` consegna copie complete in uno zip e, in un prompt, si limita a indicare i file che mancano al destinatario. Puoi anche esprimere le opzioni in linguaggio naturale: "salvalo su file" equivale a `--file` e "crea uno zip" equivale a `--zip`.

Per esempio:

```text
/bogoskills:handoff --file only the parser fix
```

Questo comando scrive il prompt in `<topic>-handoff.md` invece di copiarlo negli appunti e indica cosa ha prodotto e cosa ha tralasciato.

## Input e output

- **Predefinito:** Copia il prompt negli appunti senza scrivere file.
- **`--file` (o se manca uno strumento funzionante per gli appunti):** Scrive `<topic>-handoff.md` nella directory corrente o nella posizione indicata dalle regole del progetto.
- **Zip:** Scrive `<topic>-handoff.zip` nella directory corrente con `HANDOFF.md` all'interno e copia negli appunti un'istruzione di una riga che dice al destinatario di estrarre l'archivio e seguire `HANDOFF.md`.

`handoff` non sovrascrive mai i file esistenti e non fa mai il commit del proprio output.

## Requisiti

Richiede un harness degli agenti con una shell. Se disponibili, `handoff` usa anche git, gli appunti di sistema e uno strumento zip.

## Skill correlate

- **Alternativa**: [`pause`](../pause/README.md): quando riprenderai il lavoro in autonomia più tardi nella stessa sessione.
- **Si combina con**: [`done`](../done/README.md): quando `done` rileva lavoro mancante che qualcun altro porterà a termine.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../README.md#design-stress-test-hand-over): passare un progetto messo alla prova a chi lo realizzerà.
- **Workflow**: [Chiudere una sessione di lavoro](../../README.md#close-a-work-session): quando la sessione si conclude con lavoro lasciato a qualcun altro.
