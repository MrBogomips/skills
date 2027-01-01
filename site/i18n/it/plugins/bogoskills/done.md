---
source: "plugins/bogoskills/skills/done/README.md"
sourceHash: "ff14d9c9e43b13e7"
summary: "Verifica in base a prove se una sessione di lavoro soddisfa la sua Definition of Done, la ripulisce e archivia il lavoro finito dopo aver portato nella documentazione ciò che resta valido."
---

# done

`done` verifica se una sessione di lavoro è conclusa, controllando ogni criterio con un comando o un file. Quando il verdetto lo consente, elimina i file temporanei e i branch già uniti, aggiorna il branch di integrazione locale e contrassegna il titolo della sessione. Quando un lavoro è finito, `done` aggiorna la documentazione a partire dalla cartella di lavoro, poi archivia la cartella.

## Perché

Gli agenti danno per concluso un lavoro troppo presto, anche con una pull request ancora aperta o con bozze rimaste in giro. `done` restituisce un verdetto fondato su prove: `NOT DONE` con ciò che manca, `DONE` oppure `DONE, closable`. I criteri sono i tuoi: il file `DoD.md` del repository, le istruzioni del progetto o un insieme generico predefinito.

La pulizia rimuove solo ciò che risulta eliminabile in base a prove. Il merge richiede la tua approvazione, a meno che `DoD.md` non lo autorizzi. L'approvazione serve sempre per eliminare un branch di cui non è provato il merge o un file che non sia della sessione né corrisponda a un pattern di `DoD.md`.

Nessuno rilegge i documenti di un lavoro concluso, mentre le pagine che si leggono davvero continuano a dire cose non più vere. Quando chiudi il lavoro, `done` corregge quelle pagine.

## Installazione

```bash
npx skills add MrBogomips/skills --skill done
```

Questo comando installa la stessa skill del plugin `bogoskills`, con il nome `done` invece di `bogoskills:done`.

## Uso

```text
/bogoskills:done [init] [--check] [free text]
```

| Argomento | Comportamento |
| --- | --- |
| Nessuno | Valuta la sessione, poi esegue la pulizia consentita dal verdetto. |
| `--check` | Riporta il verdetto e la pulizia prevista senza modificare nulla. |
| `init` | Crea o rivede il file `DoD.md` nella root del repository, senza valutare la sessione. |
| Testo libero | Adatta solo questa esecuzione: «ignora la PR della documentazione» o «elimina anche il branch di spike». |

Puoi anche avviare la skill in linguaggio naturale, ad esempio con «abbiamo finito?» o «finalizza e ripulisci».

Esempio:

```text
/bogoskills:done --check
```

La risposta segue un formato fisso: il verdetto; ogni criterio con il suo indicatore di stato (superato, non superato, non verificabile o non applicabile) e le prove; ogni azione di pulizia con il suo esito (`OK`, `FAILED`, `SKIPPED`, `DECLINED`, `PENDING` o, con `--check`, `WOULD RUN`); al massimo una domanda, che raccoglie le conferme rimaste.

## Input e output

Il file `DoD.md` è facoltativo e si trova nella root del repository. La sua sezione `## Requirements` è la tua checklist; `## On Done` autorizza o disattiva le azioni di pulizia. Il formato è descritto in [references/init.md](references/init.md).

Pulizia a parte, `done` modifica i tuoi file solo con la tua approvazione. Scrive `DoD.md` quando esegui `init` o accetti la sua proposta di crearlo, e archivia la cartella di lavoro, `changes/<name>/`, quando il lavoro è finito o abbandonato. Prima di archiviarla, porta nella documentazione ciò che resta valido, verificato sul codice: in `docs/`, o dove indicano le tue istruzioni, e nel README, nei punti in cui non dice più il vero. `done` ti mostra le modifiche, e una sola approvazione vale per quelle, per lo spostamento della cartella e per il commit.

Propone l'archiviazione solo quando ogni incremento del piano è unito o accettato e nessuna tua prova è ancora in sospeso, oppure quando dici che i documenti erano tutto ciò che c'era da consegnare o che il lavoro è abbandonato. Finché l'archivio non è sul branch di integrazione, o finché non dici di no, il verdetto è `DONE`, non `DONE, closable`.

## Requisiti

`done` richiede un harness con una shell e un modello di classe Sonnet o superiore; un modello meno capace non svolge abbastanza bene questo lavoro. Usa git quando il lavoro è in un repository, e la CLI di GitHub (`gh`) quando è installata. Se mancano, i controlli corrispondenti sono riportati come non verificabili.

## Limiti

- `done` non fa mai commit, stash, reset o force-push, né riscrive la cronologia; l'unica eccezione, con la tua approvazione, è il commit che archivia una cartella di lavoro e aggiorna la documentazione a partire da quella. Il lavoro senza commit porta a un verdetto `NOT DONE`.
- Valuta solo il lavoro della sessione corrente. Gli altri branch rimasti indietro sono segnalati a parte e non influiscono sul verdetto.
- Un criterio che non si può verificare (manca `gh`, la forge non è GitHub o non c'è rete) non rende negativo il verdetto, ma esclude `DONE, closable`.

## Skill correlate

- **Si combina con**: [`kaizen`](../../../kaizen/skills/kaizen/README.md): prima di chiudere, trasforma gli errori e le rilavorazioni della sessione in correzioni ai file del progetto.
- **Si combina con**: [`work-execution`](../work-execution/README.md): propone `done` quando il piano è stato eseguito.
- **Si combina con**: [`pr-status`](../pr-status/README.md): mostra a colpo d'occhio lo stato delle pull request aperte dal lavoro.
- **Si combina con**: [`handoff`](../handoff/README.md): passa a chi lo porterà a termine il lavoro che secondo `done` manca.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): chiudere il lavoro e archiviarne la cartella.
- **Workflow**: [Creare una nuova skill](../../../../README.md#create-a-new-skill): chiudere la sessione dopo aver controllato e documentato la nuova skill.
- **Workflow**: [Chiudere una sessione di lavoro](../../../../README.md#close-a-work-session): verificare la sessione rispetto alla sua Definition of Done, poi ripulire.
