---
source: "personal-voice/skills/voice-write/README.md"
sourceHash: "81698fae19ce43cc"
summary: "Applica le regole di tono e lessico che hai approvato nel tuo profilo di voce quando Claude scrive documenti, email, messaggi e post che invierai a tuo nome."
---

# voice-write

`voice-write` applica il tuo profilo di voce, ossia le regole di tono e lessico che hai approvato e gli estratti dei tuoi scritti, quando Claude scrive testi che invierai, pubblicherai o consegnerai a tuo nome, come documenti, report, email, messaggi o post. Funziona in qualsiasi lingua tu scriva e legge il profilo senza modificarlo.

## Perché

Le bozze scritte per te portano con sé le abitudini degli LLM invece del tuo modo di esprimerti, e così finisci per correggere a mano sempre le stesse cose. `voice-write` applica queste correzioni prima che tu veda la bozza.

- Applica solo le regole che hai approvato, mai le osservazioni ancora in attesa di revisione.
- Quando il profilo non contiene voci per la lingua e il tema, Claude scrive normalmente e non presenta il testo come scritto con la tua voce.
- I termini del progetto corrente hanno la precedenza su quelli generali.
- Il contenuto proviene dalla tua richiesta: il profilo cambia il modo in cui suona il testo, mai i fatti.

## Casi d'uso

### Scrivere ai colleghi come fai tu

**Contesto:** Il tuo profilo registra come ti rivolgi ai colleghi e i termini software che usi.

**Azione:** Chiedi a Claude: "Scrivi una breve email al team: da oggi la versione 2.4 è nell'ambiente di test e il deploy è previsto per venerdì."

**Risultato:** Un'email che usa il tuo modo di rivolgerti ai destinatari, la tua formula di chiusura e la tua terminologia, senza fatti aggiuntivi rispetto alla tua richiesta.

### Usare i termini di un cliente nel progetto di quel cliente

**Contesto:** Il tuo profilo usa "deploy", mentre il glossario del progetto del cliente specifica "release".

**Azione:** Chiedi di scrivere l'email dall'interno di quel progetto.

**Risultato:** L'email usa "release"; la stessa richiesta fuori dal progetto usa "deploy".

## Uso

Claude carica `personal-voice:voice-write` automaticamente quando chiedi un testo destinato ad altre persone. Puoi anche richiederla direttamente (ad esempio, "scrivilo con la mia voce"). La skill non accetta argomenti; lingua, tema e destinatari derivano dalla tua richiesta.

```text
Scrivi una bozza di email per il nostro cliente per spiegare che la consegna slitta a martedì prossimo.
```

Claude restituisce l'email con il tono che il tuo profilo definisce per i clienti. Se il tema o i destinatari non sono chiari, fa prima una breve domanda.

Dopo che Claude ha prodotto una bozza, se modifichi il testo o chiudi la sessione si avvia [`voice-learn`](../voice-learn/README.md).

## Input e output

`voice-write` legge lo store globale nella tua directory `store_dir` e, se presente, lo store del progetto in `.personal-voice/` nella root del progetto. Non scrive in nessuno dei due. Consulta [il formato dello store](../../shared/store-format.md) per i dettagli su questi file.

## Requisiti

Il plugin `personal-voice` con `store_dir` configurato. Finché non imposti `store_dir`, `voice-write` ti spiega una sola volta come configurarlo e scrive il testo normalmente.

## Limiti

- `voice-write` non si applica al codice, ai commenti nel codice, ai messaggi di commit o ai file di configurazione, a meno che tu non richieda di usare la tua voce per quello specifico testo.
- Quando un'altra skill, un template o le convenzioni del progetto definiscono la struttura, il registro o la terminologia di un testo, questi hanno la precedenza; il tuo profilo si applica solo dove lasciano margine, come nella scelta delle parole all'interno di una frase.
- Un'abitudine compare nelle bozze solo dopo che [`voice-maintain`](../voice-maintain/README.md) l'ha trasformata in una regola.
- Le risposte che Claude ti dà in chat non sono scritte con la tua voce.
