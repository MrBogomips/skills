---
source: "plugins/bogoskills/skills/solution-shaping/README.md"
sourceHash: "35bc7d52cfdc8ed5"
summary: "Progetta con te una soluzione a partire da un'idea o da una bozza, livello per livello, in file su disco; il perimetro e le decisioni restano a te."
---

# solution-shaping

`solution-shaping` progetta con te una soluzione a partire da un'idea o da una bozza, livello per livello. Ti fa dire gli obiettivi, confronta i modi per raggiungerli, scrive un quadro di una pagina, poi definisce ogni componente: i suoi confini e le scelte costose. Ottieni un design ad alto livello da consegnare, non una specifica dei requisiti.

## Perché

Quando chiedi a un agente di progettare qualcosa insieme a te, l'agente decide al posto tuo. Nelle nostre prove ha incorporato nel design le nuove idee sul perimetro o le ha scartate senza chiedere, ha chiesto decisioni senza consigliare un'opzione e ha mescolato nello stesso giro domande d'insieme e di dettaglio. Una breve istruzione nel prompt ha risolto parte del problema. Con la skill, le nuove idee sul perimetro sono rimaste alla persona e ogni decisione è arrivata con una raccomandazione in tutte e sei le esecuzioni che lo verificavano; i giri sono rimasti su un solo livello in 16 esecuzioni su 18, distribuite su quattro versioni della skill.

## Casi d'uso

### Impostare una piattaforma software

**Contesto:** Gestisci dodici cliniche di fisioterapia e vuoi un'unica piattaforma per prenotazioni, cartelle cliniche e fatturazione.

**Azione:** Chiedi «progettiamo insieme questa piattaforma, pezzo per pezzo».

**Risultato:** Un quadro degli obiettivi e dei componenti che hai confermato, poi un file per componente, elaborato nell'ordine che hai scelto.

### Progettare un'iniziativa non software

**Contesto:** Stai preparando un programma di abbonamento per un mercato agricolo e, mentre ne parli, continuano a venire fuori idee nuove.

**Azione:** Chiedi di progettarlo insieme a te, dal generale al particolare.

**Risultato:** Ogni nuova idea viene messa da parte come questione aperta sul perimetro, che decidi tu, invece di entrare nel design.

## Installazione

```bash
npx skills add MrBogomips/skills --skill solution-shaping
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `solution-shaping` invece di `bogoskills:solution-shaping`.

## Uso

Chiedi con parole tue oppure, se usi il plugin in Claude Code, invoca `/bogoskills:solution-shaping` seguito dall'idea o dal percorso di una bozza:

```text
/bogoskills:solution-shaping a membership scheme for our 35-stall farmers' market
```

La skill chiede prima obiettivi e perimetro, oppure riprende un design già su disco. Poi confronta due o tre modi per raggiungere gli obiettivi. Quando la richiesta, o una definizione, resta ambigua, lo dice e propone un'intervista con [`maieutic`](../maieutic/README.md) su quel punto; poi il design riprende da dove era rimasto. I giri arrivano come domande numerate, in testo semplice o tramite lo strumento dell'harness per le domande:

```markdown
**Overview round 2.** We are on the overview; this round settles scope; next, the first component.

1. Should evening classes be in scope this year? → Recommended: no, they double the rooms to plan.
2. Fact: how many teachers work part-time?
```

Di' «decidi tu» per accettare una raccomandazione; una domanda che lasci senza risposta torna più avanti. Per fermarti prima, chiedi il design subito. Se è rischioso, la skill dice perché e lascia scegliere a te. Quando chiude il design, segna come ipotesi i punti rimasti senza risposta e riepiloga le ipotesi principali.

## Input e output

La skill legge il materiale che le indichi e i fatti che può cercare da sé. Ogni design ha una cartella di lavoro, `changes/<name>/`, che contiene `overview.md` (problema e soluzione), un `component-<name>.md` per componente e `status.md` (stato e passo successivo). Un design piccolo è fatto di `overview.md` e delle poche righe del suo stato. Ciò che un'intervista ha stabilito sta nel `decisions.md` di `maieutic`, e il design lo cita.

La cartella di lavoro va dove il tuo progetto tiene i documenti di lavoro, oppure in una posizione che la skill propone una sola volta e registra. Senza accesso ai file, la skill stampa i file.

In una sessione successiva la skill non chiede nulla a cui la cartella di lavoro risponda già. Se un design si trova in una cartella più vecchia, `work/<name>/` o `design-<name>/`, la skill lo riprende lì.

Prima che tu approvi il design, un lettore nuovo, cioè un agente che non sa altro (`fresh-reader`, con il plugin), lo legge e dice che cosa dovrebbe indovinare. Lo fa dove il tuo harness ha i subagenti e, per un design di una pagina, quando a realizzarlo sarà qualcun altro.

## Requisiti

- Modello: classe Opus. Su un modello meno capace la skill ti avvisa prima di proseguire: nelle nostre prove su Sonnet, alla fine la cartella di lavoro di un design complesso conteneva voci superate o in contraddizione tra loro.

## Limiti

La skill non serve a mettere in discussione un piano già scritto (usa `maieutic`), a generare idee a ruota libera o a scrivere un piano di implementazione. Propone un passo successivo senza compierlo. I giri hanno un limite di cinque domande, che però non sempre regge se si contano le sottodomande. La ripresa di design scritti da versioni precedenti non è ancora stata eseguita sugli scenari di prova, e la lettura da parte di un lettore nuovo è stata provata su un solo caso inventato.

## Skill correlate

- **Si combina con**: [`maieutic`](../maieutic/README.md): quando la richiesta o una definizione resta ambigua, chiarisce quel punto; serve anche a mettere in discussione un piano già scritto.
- **Si combina con**: [`work-plan`](../work-plan/README.md): trasforma il design approvato in un piano.
- **Si combina con**: [`domain-research`](../domain-research/README.md): trova i fatti quando la soluzione poggia su qualcosa che qui nessuno conosce.
- **Si combina con**: [`feasibility-trial`](../feasibility-trial/README.md): prova ciò che solo una prova può dire, prima che il design ci poggi sopra.
- **Workflow**: [Progettare, mettere alla prova, passare le consegne](../../../../README.md#design-stress-test-hand-over): definire il design, poi metterlo alla prova e passare le consegne.
- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): definire il design da cui parte il piano.
