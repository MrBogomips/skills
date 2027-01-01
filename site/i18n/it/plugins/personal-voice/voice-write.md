---
source: "plugins/personal-voice/skills/voice-write/README.md"
sourceHash: "39af445eccfb45b5"
summary: "Applica le regole di tono e lessico che hai approvato nel tuo profilo di voce quando Claude scrive documenti, email, messaggi e post che invierai a tuo nome."
---

# voice-write

`voice-write` applica il tuo profilo di voce quando Claude scrive un testo che invierai, pubblicherai o consegnerai a tuo nome: documenti, report, email, messaggi, post. Il profilo raccoglie le regole di tono e lessico che hai approvato e gli estratti dei tuoi scritti. La skill funziona in qualsiasi lingua tu scriva e legge il profilo senza modificarlo.

## Perché

Le bozze scritte per te riflettono le abitudini degli LLM invece del tuo modo di esprimerti, e così finisci per correggere a mano sempre le stesse cose. `voice-write` applica quelle correzioni prima che tu veda la bozza.

- Applica solo le regole che hai approvato, mai le osservazioni ancora in attesa di revisione.
- Quando il profilo non contiene nulla per la lingua e l'argomento, Claude scrive come al solito e non presenta il testo come scritto con la tua voce.
- I termini del progetto corrente prevalgono su quelli generali.
- Il contenuto viene dalla tua richiesta: il profilo cambia come suona il testo, mai i fatti.

## Casi d'uso

### Scrivere ai colleghi come fai tu

**Contesto:** il tuo profilo registra come ti rivolgi ai colleghi e i termini del software che usi.

**Azione:** chiedi a Claude: «Scrivi una breve email al team: da oggi la versione 2.4 è nell'ambiente di test e il deploy è previsto per venerdì.»

**Risultato:** un'email con il tuo modo di rivolgerti ai destinatari, la tua chiusura e la tua terminologia, senza fatti oltre a quelli della richiesta.

### Usare i termini di un cliente nel progetto di quel cliente

**Contesto:** il tuo profilo usa «deploy», mentre il glossario del progetto del cliente indica «release».

**Azione:** chiedi l'email dall'interno di quel progetto.

**Risultato:** l'email usa «release»; la stessa richiesta fuori dal progetto usa «deploy».

## Uso

Claude carica automaticamente `personal-voice:voice-write` quando chiedi un testo destinato a persone. Puoi anche richiamarla direttamente (per esempio «scrivilo con la mia voce»). La skill non ha parametri: lingua, argomento e destinatari vengono dalla tua richiesta.

```text
Draft an email to our client explaining that the delivery moves to next Tuesday.
```

Claude restituisce l'email nel tono che il tuo profilo definisce per i clienti; con un profilo vuoto scrive come al solito. Se l'argomento o i destinatari non sono chiari, prima fa una breve domanda.

Se, dopo che Claude ha prodotto una bozza, rivedi il testo o dici che per oggi hai finito, si avvia [`voice-learn`](../voice-learn/README.md).

## Input e output

`voice-write` legge l'archivio globale nella tua directory `store_dir` e, se c'è, l'archivio di progetto in `.personal-voice/` nella root del progetto. Non scrive in nessuno dei due. Per i dettagli su questi file vedi [il formato dell'archivio](../../shared/store-format.md).

## Requisiti

Il plugin `personal-voice` con [`store_dir`](../../README.md#configuration) configurata. Finché non imposti `store_dir`, `voice-write` ti dice una sola volta come configurarla e scrive il testo come al solito.

## Limiti

- `voice-write` non si applica al codice, ai commenti nel codice, ai messaggi di commit e ai file di configurazione, a meno che tu non chieda la tua voce per quel testo in particolare.
- Quando un'altra skill, un template o le convenzioni del progetto definiscono la struttura, il registro o la terminologia di un testo, prevalgono loro; il tuo profilo si applica solo dove lasciano spazio, per esempio nella scelta delle parole dentro una frase.
- Un'abitudine diventa una regola nelle bozze solo dopo che [`voice-maintain`](../voice-maintain/README.md) l'ha promossa; fino ad allora sulla formulazione influiscono solo gli estratti che `voice-learn` ha registrato dai tuoi scritti.
- Le risposte che Claude dà a te in chat non sono scritte con la tua voce.

## Skill correlate

- **Si combina con**: [`voice-learn`](../voice-learn/README.md): registra come rivedi ciò che `voice-write` ha scritto.
- **Si combina con**: [`ghost-writer`](../../../bogostudio/skills/ghost-writer/README.md): guida il lavoro sul pezzo (brief, scaletta, prova del lettore) mentre `voice-write` vi mantiene la tua voce.
- **Si combina con**: [`editorial-review`](../../../bogostudio/skills/editorial-review/README.md): fa rivedere da un secondo modello ciò che hai scritto con la tua voce.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../../README.md#write-and-publish-an-article): mantenere la tua voce nella bozza.
- **Workflow**: [Scrivere con la propria voce e mantenerla aggiornata](../../../../README.md#write-in-your-voice-and-keep-it-current): scrivere con la tua voce, poi imparare dalle tue revisioni.
