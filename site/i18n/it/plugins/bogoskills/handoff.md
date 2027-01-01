---
source: "plugins/bogoskills/skills/handoff/README.md"
sourceHash: "b77d57da49d836a9"
summary: "Scrive un prompt di passaggio di consegne con cui un'altra sessione dell'agente o un collega può proseguire un lavoro, con una patch o uno zip per il materiale che non può raggiungere."
---

# handoff

`handoff` prepara un prompt con cui un'altra sessione dell'agente o un collega può proseguire il tuo lavoro senza dover fare altre domande. Si concentra su un solo argomento, indica i file che il destinatario può raggiungere e consegna in una patch o in uno zip tutto ciò che non può raggiungere.

## Perché

Quando il lavoro passa a un'altra sessione, a un'altra macchina o a un'altra persona, il contesto si perde: che cosa è stato deciso, quali file contano e che cosa è rimasto senza push. Un riassunto scritto a memoria tralascia le modifiche che esistono solo sulla tua macchina.

`handoff` verifica ogni fatto sui tuoi file e su git, poi allega al prompt il materiale che il destinatario non può raggiungere. Prima che qualcosa di sensibile lasci la tua macchina, ti chiede il permesso. Non fa mai commit né modifica il tuo repository, e fa il push solo quando confermi.

## Casi d'uso

### Proseguire in una nuova sessione sulla stessa macchina

**Contesto:** La sessione è diventata lunga e un argomento ha bisogno di ripartire da zero.

**Azione:** Chiedi un passaggio di consegne solo per quell'argomento, destinato a un'altra sessione.

**Risultato:** Il prompt viene copiato negli appunti con percorsi assoluti, pronto da incollare nella nuova sessione.

### Passare a un collega un lavoro di cui non hai fatto il push

**Contesto:** Un collega prende in carico una correzione che in parte è ancora senza commit sulla tua macchina.

**Azione:** Chiedi un passaggio di consegne e indica il collega.

**Risultato:** `<topic>-handoff.zip` nella directory corrente, con dentro `HANDOFF.md` e `changes.patch`.

### Istruire un agente cloud che accetta solo testo

**Contesto:** Un agente remoto clona il repository e riceve solo testo incollato.

**Azione:** Chiedi un passaggio di consegne per quell'agente.

**Risultato:** Un unico prompt con i percorsi relativi al repository, l'URL del remote, il branch e il commit, più le modifiche di cui non hai fatto il push come diff nel testo.

## Installazione

```bash
npx skills add MrBogomips/skills --skill handoff
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `handoff` invece di `bogoskills:handoff`.

## Uso

```text
/bogoskills:handoff [--file] [--zip | --no-zip] [--patch | --no-patch] [free text]
```

Il testo libero, facoltativo, restringe l'argomento e può indicare il destinatario; se lo ometti, l'argomento è l'attività in corso.

Senza opzioni, la skill sceglie come consegnare in base al destinatario e a ciò che non può raggiungere. `--zip` crea sempre uno zip, con le copie complete dei file a meno che tu non aggiunga `--patch`; `--no-zip` non lo crea mai. `--patch` consegna le tue modifiche ai file del repository come diff rispetto all'ultimo commit di cui è stato fatto il push; `--no-patch` consegna le copie complete in uno zip, mentre in un prompt si limita a nominare i file che mancano al destinatario. Puoi dare le opzioni anche in linguaggio naturale: «salvalo su file» vale come `--file` e «crea uno zip» come `--zip`.

Per esempio:

```text
/bogoskills:handoff --file only the parser fix
```

Questo comando scrive il prompt in `<topic>-handoff.md` invece di copiarlo negli appunti, e riferisce che cosa ha prodotto e che cosa ha lasciato fuori.

## Input e output

Legge i tuoi file, git e, quando esiste una cartella di lavoro in `changes/<name>/`, il suo `status.md`, il cui percorso entra nel prompt.

- **Predefinito, quando il destinatario può raggiungere tutto:** Copia il prompt negli appunti senza scrivere file. Se non dici a chi è destinato e qualcosa esiste solo sulla tua macchina, lo chiede.
- **`--file` (o quando manca uno strumento funzionante per gli appunti):** Scrive `<topic>-handoff.md` nella directory corrente, o dove indicano le regole del tuo progetto.
- **Zip (anche senza opzioni, quando a un destinatario che sta altrove mancherebbero dei file):** Scrive `<topic>-handoff.zip` nella directory corrente, con `HANDOFF.md` all'interno, e copia negli appunti un'istruzione di una riga che dice al destinatario di estrarre l'archivio e seguire `HANDOFF.md`.

`handoff` non sovrascrive mai file esistenti e non fa mai il commit di ciò che produce.

## Requisiti

Richiede un harness con una shell. Quando sono disponibili, `handoff` usa anche git, gli appunti di sistema e uno strumento per gli zip.

## Skill correlate

- **Alternativa**: [`pause`](../pause/README.md): quando il lavoro lo riprendi tu, più tardi, nella stessa sessione.
- **Si combina con**: [`done`](../done/README.md): quando `done` trova lavoro mancante che qualcun altro porterà a termine.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../../../README.md#design-stress-test-hand-over): passa un design messo alla prova a chi lo realizzerà.
- **Workflow**: [Chiudere una sessione di lavoro](../../../../README.md#close-a-work-session): quando la sessione finisce con del lavoro lasciato a qualcun altro.
