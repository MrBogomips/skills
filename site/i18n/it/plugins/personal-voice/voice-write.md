---
source: "personal-voice/skills/voice-write/README.md"
sourceHash: "15280f6b27af1a81"
summary: "Applica le regole di tono e lessico approvate nel tuo profilo di voce quando Claude scrive documenti, email, messaggi e post che invierai a tuo nome."
---

# voice-write

`voice-write` applica il tuo profilo di voce quando Claude scrive testi che invierai, pubblicherai o consegnerai a tuo nome (documenti, report, email, messaggi o post). Il profilo raccoglie le regole di tono e lessico che hai approvato e gli estratti dei tuoi scritti; la skill funziona in qualsiasi lingua tu scriva e lo legge senza modificarlo.

## Perché

Le bozze scritte per te riproducono le abitudini degli LLM invece del tuo modo di esprimerti, così finisci per correggere a mano sempre le stesse cose. `voice-write` applica queste correzioni prima che tu veda la bozza.

- Usa solo le regole che hai approvato, mai le osservazioni ancora in attesa di revisione.
- Quando il profilo non contiene voci per la lingua e il tema, Claude scrive normalmente e non presenta il testo come scritto con la tua voce.
- I termini del progetto corrente hanno la precedenza su quelli generali.
- Il contenuto viene dalla tua richiesta: il profilo cambia come suona il testo, mai i fatti.

## Casi d'uso

### Scrivere ai colleghi come fai tu

**Contesto:** Il tuo profilo registra come ti rivolgi ai colleghi e i termini legati al software che usi.

**Azione:** Chiedi a Claude: "Scrivi una breve email al team: da oggi la versione 2.4 è nell'ambiente di test e il deploy è previsto per venerdì."

**Risultato:** Un'email che usa il modo di rivolgerti ai destinatari, la formula di chiusura e la terminologia del tuo profilo, senza aggiungere fatti rispetto alla richiesta.

### Usare i termini di un cliente nel suo progetto

**Contesto:** Il tuo profilo usa "deploy", mentre il glossario di progetto del cliente indica "release".

**Azione:** Chiedi di scrivere l'email mentre lavori in quel progetto.

**Risultato:** L'email usa "release"; la stessa richiesta fuori dal progetto usa "deploy".

## Uso

Claude carica automaticamente `personal-voice:voice-write` quando chiedi un testo destinato ad altre persone. Puoi anche richiamarla direttamente (per esempio "scrivilo con la mia voce"). La skill non accetta argomenti: ricava lingua, tema e destinatari dalla tua richiesta.

```text
Scrivi una bozza di email per il nostro cliente per spiegare che la consegna slitta a martedì prossimo.
```

Claude restituisce l'email con il tono definito nel tuo profilo per i clienti; con un profilo vuoto scrive normalmente. Se il tema o i destinatari non sono chiari, fa prima una breve domanda.

Dopo che Claude ha scritto una bozza, se modifichi il testo o dici che per oggi hai finito si avvia [`voice-learn`](../voice-learn/README.md).

## Input e output

`voice-write` legge l'archivio globale nella directory `store_dir` e, se presente, quello in `.personal-voice/` nella root del progetto. Non scrive in nessuno dei due. Per i dettagli su questi file, consulta [il formato dell'archivio](../../shared/store-format.md).

## Requisiti

Il plugin `personal-voice` con [`store_dir`](../../README.md#configuration) configurato. Finché non imposti `store_dir`, `voice-write` ti spiega una sola volta come farlo e scrive il testo normalmente.

## Limiti

- `voice-write` non si applica al codice, ai commenti nel codice, ai messaggi di commit o ai file di configurazione, a meno che tu non chieda di usare la tua voce per quel testo specifico.
- Quando un'altra skill, un template o le convenzioni del progetto definiscono la struttura, il registro o la terminologia di un testo, hanno la precedenza; il profilo interviene solo dove lasciano margine, come nella scelta delle parole in una frase.
- Un'abitudine diventa una regola nelle bozze solo dopo che [`voice-maintain`](../voice-maintain/README.md) l'ha promossa; fino ad allora, a influire sulla formulazione sono solo gli estratti dei tuoi testi registrati da `voice-learn`.
- Le risposte che Claude ti dà in chat non sono scritte con la tua voce.

## Skill correlate

- **Si combina con**: [`ghost-writer`](../../../bogostudio/skills/ghost-writer/README.md): gestisce la stesura del pezzo (brief, scaletta, test del lettore) mentre `voice-write` mantiene la tua voce.
- **Si combina con**: [`editorial-review`](../../../bogostudio/skills/editorial-review/README.md): fa rivedere da un secondo modello ciò che hai scritto con la tua voce.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../README.md#write-and-publish-an-article): mantenere la tua voce nella bozza.
- **Workflow**: [Scrivere con la propria voce e mantenerla aggiornata](../../../README.md#write-in-your-voice-and-keep-it-current): scrivere con la tua voce, poi imparare dalle tue revisioni.
