---
source: "skills/solution-shaping/README.md"
sourceHash: "368d21b81805a0f3"
summary: "Progetta con te una soluzione a partire da un'idea o da una bozza, un livello alla volta, salvandola in una cartella di progetto su disco; il perimetro e le decisioni restano tuoi."
---

# solution-shaping

`solution-shaping` progetta con te una soluzione a partire da un'idea o da una bozza, un livello alla volta. Per prima cosa ti aiuta a definire un'overview di una pagina (obiettivi, perimetro, componenti), poi elabora ogni componente: il confine e le scelte costose da cambiare. Ottieni un progetto di alto livello da consegnare (non una specifica dei requisiti) e, se il progetto non è piccolo, anche un file di stato da cui riprendere il lavoro.

## Perché

Quando chiedi a un agente di progettare qualcosa con te, tende a decidere al posto tuo: nelle nostre prove ha incorporato nel progetto nuove idee sul perimetro o le ha scartate senza chiedere, ha fatto domande su decisioni senza proporre raccomandazioni e ha mescolato nello stesso turno domande generali e di dettaglio. Una breve istruzione nel prompt ha risolto parte del problema. Con la skill, in tutte le esecuzioni l'agente ha lasciato alla persona le nuove idee sul perimetro e ha proposto una raccomandazione per ogni decisione; in 16 esecuzioni su 18 ha mantenuto i turni su un solo livello.

## Casi d'uso

### Impostare una piattaforma software

**Contesto:** Gestisci dodici cliniche di fisioterapia e vuoi un'unica piattaforma per prenotazioni, cartelle cliniche e fatturazione.

**Azione:** Chiedi «progettiamo insieme questa piattaforma, pezzo per pezzo».

**Risultato:** Un'overview con obiettivi e componenti confermati da te, seguita da un file per ogni componente, elaborato nell'ordine che hai scelto.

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

La skill inizia chiedendoti obiettivi e perimetro, oppure riprende una cartella di progetto esistente. I turni si presentano come domande numerate, in testo semplice o tramite lo strumento per le domande dell'ambiente di esecuzione:

```markdown
**Overview round 2.** We are on the overview; this round settles scope; next, the first component.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
```

Rispondi «decidi tu» per accettare una raccomandazione; le domande che lasci senza risposta vengono riproposte più avanti. Per terminare in anticipo, chiedi subito il progetto: se farlo comporta rischi, la skill spiega il perché e ti lascia scegliere; in chiusura, contrassegna i punti rimasti aperti come presupposti e riepiloga le ipotesi principali.

## Input e output

Ogni progetto ha la sua cartella, `design-<slug>/` (per esempio `design-farmers-market/`). Contiene `overview.md` (il problema, poi la soluzione: componenti, decisioni trasversali, rischi), un file `component-<name>.md` per ogni componente e `status.md` (stati di lavorazione, questioni di perimetro aperte, punto a cui è arrivato il lavoro). Un progetto piccolo consiste nel solo `overview.md`. L'overview e i file dei componenti sono ciò che consegni; `status.md` serve solo durante il lavoro. La skill salva la cartella nella posizione indicata dalle istruzioni del progetto per i documenti di lavoro; altrimenti ti chiede una sola volta dove salvarla e ti comunica il percorso. Senza accesso al file system, stampa nella conversazione i file modificati alla chiusura di ogni componente e alla fine.

Anche un progetto scritto dalla versione 4.2.0 o da versioni precedenti (`frame.md` e `part-<name>.md`, oppure un unico file per un progetto piccolo) viene ripreso nella cartella in cui si trova: la skill propone una sola volta di passare ai nomi e alla struttura attuali; se rifiuti, mantiene la vecchia struttura.

## Requisiti

- Modello: classe Opus. Su un modello meno capace, la skill ti avvisa prima di proseguire: nelle nostre prove su Sonnet, la cartella di un progetto complesso ha finito per contenere voci obsolete o in contraddizione tra loro.

## Limiti

Non è pensata per mettere alla prova un piano già scritto (per quello usa `maieutic`), per generare idee a ruota libera o per stendere un piano di implementazione. Propone un passo successivo senza eseguirlo. Se si contano le sottodomande, il limite di cinque domande per turno non viene sempre rispettato. La ripresa dei progetti scritti dalle versioni precedenti e la suddivisione in overview, componenti e stato non sono ancora state verificate sugli scenari di prova.

## Skill correlate

- **Alternativa**: [`maieutic`](../maieutic/README.md): quando il piano esiste già e vuoi chiudere le decisioni aperte con cicli di domande.
- **Si combina con**: [`work-plan`](../work-plan/README.md): trasforma il progetto approvato in un piano.
- **Si combina con**: [`gemini-web-research`](../../bogostudio/skills/gemini-web-research/README.md): quando un componente del progetto richiede dati dal web, ciascuno verificato sulla pagina di origine.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../README.md#design-stress-test-hand-over): definire il progetto, poi metterlo alla prova e passare le consegne.
- **Workflow**: [Progettare, pianificare, realizzare](../../README.md#design-plan-and-build): definire il progetto da cui parte il piano.
