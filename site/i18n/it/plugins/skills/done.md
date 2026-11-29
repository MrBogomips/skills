---
source: "skills/done/README.md"
sourceHash: "d1f2fead6abb0022"
summary: "Verifica sulla base di prove se una sessione di lavoro soddisfa la propria Definition of Done, quindi mette in ordine i file temporanei, i branch già uniti, il branch di integrazione locale e il titolo della sessione."
---

# done

`done` verifica se una sessione di lavoro è conclusa controllando ogni criterio tramite un comando o un file, anziché affidarsi alla memoria. Quando il verdetto lo consente, ripulisce i file temporanei, i branch già uniti, il branch di integrazione locale e il titolo della sessione.

## Perché

Gli agenti tendono a considerare concluso il lavoro anche quando i test sono stati superati in precedenza, una pull request è ancora aperta o ci sono bozze lasciate in giro. `done` restituisce un verdetto basato su prove (`NOT DONE` con ciò che manca, `DONE` oppure `DONE, closable`), valutato rispetto a criteri sotto il tuo controllo: il file `DoD.md` del repository, le istruzioni del progetto o una configurazione predefinita generica.

La pulizia rimuove solo ciò che è dimostrabilmente eliminabile. Il merge richiede la tua approvazione, a meno che il file `DoD.md` nella root non lo autorizzi; l'eliminazione di qualsiasi elemento di cui non sia provato il merge richiede sempre l'approvazione.

## Installazione

```bash
npx skills add MrBogomips/skills --skill done
```

Questo comando installa la stessa skill dal plugin `skills`, con il nome `done` invece di `skills:done`.

## Uso

```text
/skills:done [init] [--check] [free text]
```

| Argomento | Comportamento |
| --- | --- |
| Nessuno | Valuta la sessione, quindi esegue la pulizia consentita dal verdetto. |
| `--check` | Riporta il verdetto e la pulizia pianificata senza apportare modifiche. |
| `init` | Crea o aggiorna il file `DoD.md` nella root del repository senza eseguire la valutazione. |
| Testo libero | Modifica solo questa esecuzione: "ignora la PR della documentazione" o "elimina anche il branch di spike". |

Puoi anche invocarla in linguaggio naturale, ad esempio con "abbiamo finito?" o "finalizza e ripulisci".

Esempio:

```text
/skills:done --check
```

La risposta segue un formato fisso: il verdetto, ogni condizione con il relativo indicatore di stato (superata, non superata, non verificabile o non applicabile) e le relative prove, ogni azione di pulizia con il relativo esito (`OK`, `FAILED`, `SKIPPED`, `DECLINED`, `PENDING`) e al massimo una domanda per eventuali conferme rimanenti.

## Input e output

Il file `DoD.md` è facoltativo, si trova nella root del repository e contiene due sezioni: `## Requirements` raccoglie la checklist (una condizione per voce, con eventuali sottovoci raggruppate sotto una condizione di attivazione comune come "Al rilascio:") e `## On Done` elenca le azioni di pulizia che il file autorizza o disabilita. Consulta [references/init.md](references/init.md) per il formato.

L'output è un breve resoconto nella conversazione. `done` non scrive alcun file a meno che tu non esegua `init`, che scrive `DoD.md` solo dopo una tua conferma.

## Requisiti

Un modello di classe Sonnet o superiore; un modello meno capace non svolge questo compito in modo adeguato. È richiesto un harness degli agenti dotato di shell. `done` usa git quando il lavoro si svolge in un repository e la CLI di GitHub (`gh`) quando è installata. In loro assenza, i relativi controlli vengono segnalati come non verificabili.

## Limiti

- `done` non esegue mai commit, stash, reset o force-push, né riscrive la cronologia. Il lavoro non sottoposto a commit produce un verdetto `NOT DONE`.
- Valuta solo il lavoro della sessione corrente. Altri branch obsoleti vengono segnalati separatamente e non influiscono sul verdetto.
- Un criterio che non può essere verificato (assenza di `gh`, un'altra forge o assenza di rete) non fa fallire il verdetto, ma esclude `DONE, closable`.
