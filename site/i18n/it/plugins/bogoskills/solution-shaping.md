---
source: "skills/solution-shaping/README.md"
sourceHash: "71d0abdaac5d9ee4"
summary: "Progetta con te una soluzione a partire da un'idea o da una bozza, un livello alla volta, salvandola in una cartella di progetto su disco; il perimetro e le decisioni restano tuoi."
---

# solution-shaping

`solution-shaping` progetta con te una soluzione a partire da un'idea o da una bozza, un livello alla volta. Per prima cosa ti aiuta a definire una overview di una pagina (obiettivi, perimetro, componenti), poi elabora ogni componente: il suo confine e le scelte costose da cambiare. Ottieni un progetto di alto livello da consegnare, non una specifica dei requisiti, e, oltre un progetto piccolo, un file di stato da cui riprendere il lavoro.

## Perché

Quando chiedi a un agente di progettare qualcosa insieme, tende a decidere al posto tuo: nelle nostre prove ha incorporato nel progetto nuove idee sul perimetro o le ha scartate senza chiedere, ha posto domande su decisioni senza proporre raccomandazioni e ha mescolato nello stesso turno domande generali e di dettaglio. Una breve istruzione nel prompt ha risolto parte del problema. Con lo skill, in tutte le esecuzioni l'agente ha lasciato alla persona le nuove idee sul perimetro e ha fornito una raccomandazione per ogni decisione; in 16 esecuzioni su 18 ha mantenuto i turni su un solo livello.

## Casi d'uso

### Impostare una piattaforma software

**Contesto:** Gestisci dodici cliniche di fisioterapia e vuoi un'unica piattaforma per prenotazioni, cartelle cliniche e fatturazione.

**Azione:** Chiedi «progettiamo insieme questa piattaforma, pezzo per pezzo».

**Risultato:** Una overview con obiettivi e componenti confermati da te, seguita da un file per ogni componente, elaborato nell'ordine che hai scelto.

### Progettare un'iniziativa non software

**Contesto:** Stai pianificando un programma di abbonamento per un mercato agricolo e mentre ne parli continuano a emergere nuove idee.

**Azione:** Chiedi di progettarlo insieme, dal quadro generale ai dettagli.

**Risultato:** Ogni nuova idea viene accantonata come questione aperta sul perimetro e lasciata alla tua decisione, anziché essere incorporata d'ufficio.

## Installazione

```bash
npx skills add MrBogomips/skills --skill solution-shaping
```

Questo comando installa lo stesso skill incluso nel plugin `bogoskills`, con il nome `solution-shaping` invece di `bogoskills:solution-shaping`.

## Uso

Fai la richiesta con parole tue, oppure invoca `/bogoskills:solution-shaping` tramite il plugin in Claude Code, seguito dall'idea o dal percorso di una bozza:

```text
/bogoskills:solution-shaping a membership scheme for our 35-stall farmers' market
```

Lo skill inizia chiedendoti obiettivi e perimetro, oppure riprende una cartella di progetto esistente. I turni si presentano come domande numerate, in testo semplice o tramite lo strumento per le domande dell'ambiente di esecuzione:

```markdown
**Overview round 2.** We are on the overview; this round settles scope; next, the first component.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
```

Rispondi «decidi tu» per accettare una raccomandazione; le domande che lasci senza risposta vengono riproposte più avanti. Per terminare in anticipo, chiedi subito il progetto: se farlo comporta rischi, lo skill spiega il perché e ti lascia scegliere; in chiusura, contrassegna i punti rimasti aperti come presupposti e riepiloga le ipotesi principali.

## Input e output

Ogni progetto ha la sua cartella, `design-<slug>/` (per esempio `design-farmers-market/`), che contiene `overview.md` (il problema, poi la soluzione: componenti, decisioni trasversali, rischi), un file `component-<name>.md` per ogni componente e `status.md` (stati di lavorazione, questioni di perimetro aperte, punto a cui è arrivato il lavoro). Un progetto piccolo è il solo `overview.md`. La overview e i file dei componenti sono ciò che consegni; `status.md` serve solo al lavoro. La cartella viene salvata nella posizione indicata dalle istruzioni del progetto per i documenti di lavoro; altrimenti lo skill ti chiede una sola volta dove salvarla e ti comunica il percorso. Senza accesso al file system, stampa nella conversazione i file modificati ogni volta che un componente si chiude e alla fine.

Anche un progetto scritto dalla versione 4.2.0 o precedenti (`frame.md` e `part-<name>.md`, oppure un unico file per un progetto piccolo) viene ripreso nella cartella in cui si trova: lo skill propone una sola volta di passare ai nomi e alla struttura attuali, e mantiene la vecchia struttura se rifiuti.

## Requisiti

- Modello: classe Opus. Su un modello meno capace lo skill ti avvisa prima di proseguire: nelle nostre prove su Sonnet, la cartella di un progetto complesso ha finito per contenere voci obsolete o in contraddizione tra loro.

## Limiti

Non è pensato per mettere alla prova un piano già scritto (per quello usa `maieutic`), per generare idee a ruota libera o per stendere un piano di implementazione. Propone un passo successivo senza eseguirlo. Se si contano le sottodomande, il limite di cinque domande per turno non viene sempre rispettato. La suddivisione in overview, componenti e stato, e la ripresa dei progetti scritti dalle versioni precedenti, non sono ancora state provate sugli scenari di prova.

## Skill correlate

- **Alternativa**: [`maieutic`](../maieutic/README.md): quando il piano esiste già e vuoi chiudere le decisioni aperte con cicli di domande.
- **Si combina con**: [`gemini-web-research`](../../bogostudio/skills/gemini-web-research/README.md): quando un componente del progetto richiede dati dal web, ciascuno verificato sulla pagina di origine.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../README.md#design-stress-test-hand-over): definire il progetto, poi metterlo alla prova e passare le consegne.
