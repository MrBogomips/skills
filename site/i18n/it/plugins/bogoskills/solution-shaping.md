---
source: "skills/solution-shaping/README.md"
sourceHash: "e920e79f62504f4a"
summary: "Progetta con te una soluzione a partire da un'idea o da una bozza, un livello alla volta, in file su disco; il perimetro e le decisioni restano tuoi."
---

# solution-shaping

`solution-shaping` progetta con te una soluzione a partire da un'idea o da una bozza, livello per livello. Ti aiuta a mettere a fuoco gli obiettivi, confronta i modi per raggiungerli, redige una panoramica di una pagina e poi definisce i confini e le scelte più onerose di ogni componente. Ottieni un progetto ad alto livello pronto da consegnare, non una specifica dei requisiti.

## Perché

Quando chiedi a un agente di progettare qualcosa con te, tende a decidere al posto tuo: nelle nostre prove ha incorporato nel progetto nuove idee sul perimetro o le ha scartate senza chiedere, ha fatto domande su decisioni senza proporre raccomandazioni e ha mescolato nello stesso turno domande generali e di dettaglio. Una breve istruzione nel prompt ha risolto parte del problema. Con la skill, in tutte le esecuzioni l'agente ha lasciato all'utente le nuove idee sul perimetro e ha proposto una raccomandazione per ogni decisione; in 16 esecuzioni su 18 ha mantenuto i turni su un solo livello.

## Casi d'uso

### Impostare una piattaforma software

**Contesto:** Gestisci dodici cliniche di fisioterapia e vuoi un'unica piattaforma per prenotazioni, cartelle cliniche e fatturazione.

**Azione:** Chiedi «progettiamo insieme questa piattaforma, pezzo per pezzo».

**Risultato:** Una panoramica con obiettivi e componenti confermati da te, seguita da un file per ogni componente, elaborato nell'ordine che hai scelto.

### Progettare un'iniziativa non software

**Contesto:** Stai pianificando un programma di abbonamento per un mercato agricolo e, mentre ne parli, continuano a emergere nuove idee.

**Azione:** Chiedi di progettarlo insieme, dal quadro generale ai dettagli.

**Risultato:** Ogni nuova idea viene accantonata come questione aperta sul perimetro e lasciata alla tua decisione, anziché essere incorporata d'ufficio.

## Installazione

```bash
npx skills add MrBogomips/skills --skill solution-shaping
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `solution-shaping` invece di `bogoskills:solution-shaping`.

## Uso

Fai la richiesta con parole tue, oppure invoca `/bogoskills:solution-shaping` tramite il plugin in Claude Code, seguito dall'idea o dal percorso di una bozza:

```text
/bogoskills:solution-shaping a membership scheme for our 35-stall farmers' market
```

La skill inizia chiedendoti obiettivi e perimetro, oppure riprende un progetto già salvato su disco, poi confronta due o tre modi per arrivarci. Ogni turno propone domande numerate, in testo semplice o tramite lo strumento per le domande dell'ambiente di esecuzione:

```markdown
**Overview round 2.** We are on the overview; this round settles scope; next, the first component.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
```

Rispondi «decidi tu» per accettare una raccomandazione; le domande che lasci senza risposta vengono riproposte più avanti. Per terminare in anticipo, chiedi subito il progetto: se farlo comporta rischi, la skill spiega perché e ti lascia scegliere; in chiusura, contrassegna i punti rimasti aperti come presupposti e riepiloga le ipotesi principali.

## Input e output

La skill assegna a ogni progetto una cartella di lavoro, `work/<name>/`, che contiene `overview.md` (prima il problema, poi la soluzione), un file `component-<name>.md` per ciascun componente e `status.md` (lo stato dei lavori, le questioni aperte sul perimetro, il passo successivo). Un progetto piccolo comprende solo `overview.md` e poche righe di stato. La panoramica e i file dei componenti sono il materiale da consegnare. La cartella viene salvata dove il progetto conserva i documenti di lavoro; altrimenti la skill propone una posizione una sola volta e la memorizza. Senza accesso ai file, stampa il contenuto direttamente nella conversazione.

Prima della tua approvazione, un agente nuovo che non sa nulla del progetto lo legge e segnala ciò che dovrebbe indovinare (dove l'harness dispone di subagenti; per i progetti di una sola pagina, solo quando la realizzazione sarà affidata ad altri).

Un progetto in una cartella `design-<name>/` viene ripreso dove si trova; per le strutture della versione 4.2.0 o precedenti, la skill propone una sola volta di passare ai nomi attuali.

## Requisiti

- Modello: classe Opus. Su un modello meno capace, la skill ti avvisa prima di proseguire: nelle nostre prove su Sonnet, la cartella di un progetto complesso ha finito per contenere voci obsolete o in contraddizione tra loro.

## Limiti

Non è pensata per mettere in discussione un piano già scritto (usa `maieutic`), generare idee a ruota libera o stendere un piano di implementazione. Propone un passo successivo senza eseguirlo. Se si contano le sottodomande, il limite di cinque domande per turno non viene sempre rispettato. La ripresa di progetti scritti con versioni precedenti e la suddivisione in panoramica, componenti e stato non sono ancora state verificate sugli scenari di prova; il confronto tra gli approcci e la lettura da parte di un agente nuovo sono stati provati su un unico caso inventato.

## Skill correlate

- **Alternativa**: [`maieutic`](../maieutic/README.md): quando il piano esiste già e vuoi chiudere le decisioni aperte con cicli di domande.
- **Si combina con**: [`work-plan`](../work-plan/README.md): trasforma il progetto approvato in un piano.
- **Si combina con**: [`gemini-web-research`](../../bogostudio/skills/gemini-web-research/README.md): quando un componente del progetto richiede dati dal web, ciascuno verificato sulla pagina di origine.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../README.md#design-stress-test-hand-over): definire il progetto, poi metterlo alla prova e passare le consegne.
- **Workflow**: [Progettare, pianificare, realizzare](../../README.md#design-plan-and-build): definire il progetto da cui parte il piano.
