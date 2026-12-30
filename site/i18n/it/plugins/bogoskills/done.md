---
source: "skills/done/README.md"
sourceHash: "0a4f464e4f2f17ee"
summary: "Verifica in base a prove se una sessione di lavoro soddisfa la Definition of Done, poi fa pulizia e archivia il lavoro finito dopo aver riportato nella documentazione ciò che resta valido."
---

# done

`done` verifica se una sessione di lavoro è conclusa controllando ogni criterio con un comando o un file, anziché affidarsi alla memoria. Quando il verdetto lo consente, elimina i file temporanei e i branch già uniti, allinea il branch di integrazione locale e sistema il titolo della sessione. Quando un lavoro è finito, ne archivia la cartella e aggiorna la documentazione con ciò che contiene.

## Perché

Gli agenti tendono a dare per concluso il lavoro anche quando una pull request è ancora aperta o restano bozze in giro. `done` restituisce un verdetto fondato su prove (`NOT DONE` con ciò che manca, `DONE` o `DONE, closable`), secondo criteri sotto il tuo controllo: il file `DoD.md` del repository, le istruzioni del progetto o una configurazione predefinita generica.

La pulizia rimuove solo ciò che è dimostrabilmente eliminabile. Il merge richiede la tua conferma, a meno che il file `DoD.md` nella root non lo autorizzi. La conferma serve sempre anche per eliminare un branch di cui non sia provato il merge, oppure un file che non sia una bozza della sessione né corrisponda a un pattern di `DoD.md`.

Nessuno rilegge i documenti di un lavoro concluso, mentre le pagine che si leggono davvero continuano a dire cose non più vere. Chiudere il lavoro le corregge.

## Installazione

```bash
npx skills add MrBogomips/skills --skill done
```

Questo comando installa la stessa skill dal plugin `bogoskills`, con il nome `done` invece di `bogoskills:done`.

## Uso

```text
/bogoskills:done [init] [--check] [free text]
```

| Argomento | Comportamento |
| --- | --- |
| Nessuno | Valuta la sessione, poi esegue la pulizia consentita dal verdetto. |
| `--check` | Mostra il verdetto e la pulizia prevista senza modificare nulla. |
| `init` | Crea o aggiorna il file `DoD.md` nella root del repository senza valutare la sessione. |
| Testo libero | Modifica solo l'esecuzione corrente: «ignora la PR della documentazione» o «elimina anche il branch di spike». |

Puoi anche invocare `done` in linguaggio naturale, ad esempio con «abbiamo finito?» o «finalizza e ripulisci».

Esempio:

```text
/bogoskills:done --check
```

La risposta segue un formato fisso: il verdetto; ogni criterio con indicatore di stato (superato, non superato, non verificabile o non applicabile) e prove; ogni azione di pulizia con l'esito (`OK`, `FAILED`, `SKIPPED`, `DECLINED`, `PENDING` o, con `--check`, `WOULD RUN`); al massimo una domanda per eventuali conferme in sospeso.

## Input e output

Il file `DoD.md` è facoltativo, si trova nella root del repository e contiene due sezioni: `## Requirements` raccoglie la checklist (un criterio per voce, con eventuali sottovoci raggruppate sotto una condizione di attivazione comune, come «Al rilascio:»); `## On Done` elenca le azioni di pulizia che il file autorizza o disabilita. Per il formato consulta [references/init.md](references/init.md).

L'output è un breve resoconto. Oltre alla pulizia, `done` modifica i file solo dopo una tua conferma: scrive `DoD.md` quando esegui `init` o accetti la proposta di crearne uno, e archivia la cartella di un lavoro concluso o abbandonato (`changes/<name>/`). Prima di spostarla in `changes/archive/`, riporta ciò che resta valido nella documentazione del progetto (`docs/`, se le tue istruzioni non indicano un altro posto), in una sintesi verificata sul codice: funzionalità, comportamento, fatti di dominio, decisioni difficili da revocare. Prima vedi le modifiche; una sola conferma basta per approvarle insieme allo spostamento e al modo in cui entrano nel repository.

## Requisiti

Un modello di classe Sonnet o superiore: un modello di fascia inferiore non svolge questo compito in modo adeguato. Serve un harness per agenti dotato di shell. `done` usa git quando lavori in un repository e la CLI di GitHub (`gh`) quando è installata. Se non sono disponibili, i controlli corrispondenti vengono segnalati come non verificabili.

## Limiti

- `done` non esegue mai commit, stash, reset o force-push, né riscrive la cronologia; l'unica eccezione, con la tua conferma, è il commit per archiviare una cartella di lavoro e aggiornare la documentazione con ciò che contiene. Il lavoro senza commit produce un verdetto `NOT DONE`.
- Valuta solo il lavoro della sessione corrente. Altri branch obsoleti vengono segnalati a parte e non influiscono sul verdetto.
- Un criterio non verificabile (senza `gh`, su un'altra forge o senza rete) non porta a un verdetto negativo, ma esclude `DONE, closable`.

## Skill correlate

- **Si combina con**: [`kaizen`](../../kaizen/skills/kaizen/README.md): prima di chiudere, trasforma gli errori e le rilavorazioni della sessione in correzioni ai file del progetto.
- **Si combina con**: [`pr-status`](../pr-status/README.md): mostra a colpo d'occhio lo stato delle varie pull request aperte durante il lavoro.
- **Si combina con**: [`handoff`](../handoff/README.md): passa il lavoro che `done` ha segnalato come incompleto a chi lo porterà a termine.
- **Workflow**: [Creare una nuova skill](../../README.md#create-a-new-skill): chiudere la sessione dopo aver verificato e documentato la nuova skill.
- **Workflow**: [Chiudere una sessione di lavoro](../../README.md#close-a-work-session): verificare la sessione rispetto alla Definition of Done, poi riordinare.
