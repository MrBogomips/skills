---
source: "skills/done/README.md"
sourceHash: "9431cb4102e77c54"
summary: "Verifica in base a prove se una sessione di lavoro soddisfa la Definition of Done, poi ripulisce file temporanei, branch già uniti e branch di integrazione locale, e sistema il titolo della sessione."
---

# done

`done` verifica se una sessione di lavoro è conclusa controllando ogni criterio con un comando o un file, anziché affidarsi alla memoria. Quando il verdetto lo consente, ripulisce i file temporanei, i branch già uniti e il branch di integrazione locale, e sistema il titolo della sessione.

## Perché

Gli agenti tendono a dare per concluso il lavoro anche quando i test erano passati in precedenza, una pull request è ancora aperta o restano bozze in giro. `done` restituisce un verdetto fondato su prove (`NOT DONE` con ciò che manca, `DONE` o `DONE, closable`), valutato su criteri sotto il tuo controllo: il file `DoD.md` del repository, le istruzioni del progetto o una configurazione predefinita generica.

La pulizia rimuove solo ciò che è dimostrabilmente eliminabile. Il merge richiede la tua approvazione, a meno che il file `DoD.md` nella root non lo autorizzi; eliminare qualsiasi elemento di cui non sia provato il merge richiede sempre approvazione.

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

La risposta segue un formato fisso: il verdetto, ogni criterio con indicatore di stato (superato, non superato, non verificabile o non applicabile) e prove, ogni azione di pulizia con l'esito (`OK`, `FAILED`, `SKIPPED`, `DECLINED`, `PENDING` o, con `--check`, `WOULD RUN`) e al massimo una domanda per eventuali conferme in sospeso.

## Input e output

Il file `DoD.md` è facoltativo, si trova nella root del repository e contiene due sezioni: `## Requirements` raccoglie la checklist (un criterio per voce, con eventuali sottovoci raggruppate sotto una condizione di attivazione comune, come «Al rilascio:»); `## On Done` elenca le azioni di pulizia che il file autorizza o disabilita. Per il formato consulta [references/init.md](references/init.md).

L'output è un breve resoconto nella conversazione. Oltre alla pulizia, `done` modifica i file del progetto solo dopo una tua conferma: scrive `DoD.md` quando esegui `init` o accetti la proposta di crearne uno, e archivia la cartella di lavoro (`changes/<name>/`) a lavoro concluso o abbandonato. Prima di spostarla in `changes/archive/`, elenca ciò che dovrebbe sopravvivere a quel lavoro (fatti di dominio, decisioni per un ADR, punti aperti); la stessa conferma copre le copie, lo spostamento e il relativo commit.

## Requisiti

Un modello di classe Sonnet o superiore: un modello di fascia inferiore non svolge questo compito in modo adeguato. Serve un harness per agenti dotato di shell. `done` usa git quando lavori in un repository e la CLI di GitHub (`gh`) quando è installata. Se non sono disponibili, i controlli corrispondenti vengono segnalati come non verificabili.

## Limiti

- `done` non esegue mai commit (tranne per archiviare una cartella di lavoro, con la tua conferma), stash, reset o force-push, né riscrive la cronologia. Il lavoro senza commit produce un verdetto `NOT DONE`.
- Valuta solo il lavoro della sessione corrente. Altri branch obsoleti vengono segnalati a parte e non influiscono sul verdetto.
- Un criterio non verificabile (senza `gh`, su un'altra forge o senza rete) non porta a un verdetto negativo, ma esclude `DONE, closable`.

## Skill correlate

- **Si combina con**: [`kaizen`](../../kaizen/skills/kaizen/README.md): prima di chiudere, trasforma gli errori e le rilavorazioni della sessione in correzioni ai file del progetto.
- **Si combina con**: [`pr-status`](../pr-status/README.md): mostra a colpo d'occhio lo stato delle varie pull request aperte durante il lavoro.
- **Si combina con**: [`handoff`](../handoff/README.md): passa il lavoro che `done` ha rilevato come incompleto a chi lo porterà a termine.
- **Workflow**: [Creare una nuova skill](../../README.md#create-a-new-skill): chiudere la sessione una volta che la nuova skill è stata verificata e documentata.
- **Workflow**: [Chiudere una sessione di lavoro](../../README.md#close-a-work-session): verificare la sessione rispetto alla Definition of Done, poi riordinare.
