---
source: "skills/handoff/README.md"
sourceHash: "366df83871ab28e8"
summary: "Scrive un prompt per il passaggio di consegne che permette a un'altra sessione dell'agente o a un collega di proseguire un lavoro, con una patch o uno zip per il materiale a cui non può accedere."
---

# handoff

`handoff` prepara un prompt che permette a un'altra sessione dell'agente o a un collega di proseguire il tuo lavoro senza bisogno di ulteriori domande. Si concentra su un unico argomento, indica i file a cui il destinatario può accedere e fornisce tutto ciò a cui non può accedere sotto forma di patch o in uno zip.

## Perché

Quando il lavoro passa a un'altra sessione, a un'altra macchina o a un'altra persona, parte del contesto va persa: cosa è stato deciso, quali file sono rilevanti e di cosa non è mai stato eseguito il push. Un riassunto scritto a memoria tralascia le modifiche presenti solo sulla tua macchina.

`handoff` verifica ogni informazione confrontandola con i tuoi file e con git, quindi include insieme al prompt tutto il materiale a cui il destinatario non può accedere. Prima che qualsiasi dato sensibile lasci la tua macchina, ti chiede l'autorizzazione. Non esegue mai commit né modifica il repository, ed esegue il push solo quando confermi.

## Casi d'uso

### Proseguire in una nuova sessione sulla stessa macchina

**Contesto:** La sessione è diventata lunga e per un argomento serve ripartire da zero.

**Azione:** Chiedi un passaggio di consegne solo per quell'argomento, destinato a un'altra sessione.

**Risultato:** Il prompt viene copiato negli appunti con percorsi assoluti, pronto da incollare nella nuova sessione.

### Passare a un collega lavoro di cui non è stato eseguito il push

**Contesto:** Un collega sta prendendo in carico una correzione, di cui una parte è ancora senza commit sulla tua macchina.

**Azione:** Chiedi un passaggio di consegne indicando il nome del collega.

**Risultato:** `<topic>-handoff.zip` nella directory corrente, contenente `HANDOFF.md` e `changes.patch`.

### Istruire un agente cloud che accetta solo testo

**Contesto:** Un agente remoto clona il repository e riceve soltanto testo incollato.

**Azione:** Chiedi un passaggio di consegne per quell'agente.

**Risultato:** Un unico prompt che contiene i percorsi relativi al repository, l'URL remoto, il branch e il commit, più le modifiche di cui non è stato eseguito il push sotto forma di diff inline.

## Installazione

```bash
npx skills add MrBogomips/skills --skill handoff
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `handoff` anziché `skills:handoff`.

## Uso

```text
/skills:handoff [--file] [--zip | --no-zip] [--patch | --no-patch] [free text]
```

Il testo libero facoltativo circoscrive l'argomento e può indicare il destinatario; se lo ometti, l'argomento predefinito è l'attività corrente. Puoi anche esprimere le opzioni in linguaggio naturale: "salvalo su file" equivale a `--file` e "crea uno zip" equivale a `--zip`.

Ad esempio:

```text
/skills:handoff --file only the parser fix
```

Questo comando scrive il prompt in `<topic>-handoff.md` invece di copiarlo negli appunti e indica cosa è stato prodotto e cosa è stato tralasciato.

## Input e output

- **Predefinito:** Copia il prompt negli appunti senza scrivere alcun file.
- **`--file` (o in assenza di uno strumento funzionante per gli appunti):** Scrive `<topic>-handoff.md` nella directory corrente o nella posizione specificata dalle regole del progetto.
- **Zip:** Scrive `<topic>-handoff.zip` nella directory corrente con `HANDOFF.md` al suo interno e copia negli appunti un'istruzione di una riga che indica al destinatario di estrarre l'archivio e seguire `HANDOFF.md`.

`handoff` non sovrascrive mai i file esistenti e non esegue mai il commit del proprio output.

## Requisiti

Richiede un harness degli agenti con una shell. Quando sono disponibili, `handoff` usa anche git, gli appunti di sistema e uno strumento zip.
