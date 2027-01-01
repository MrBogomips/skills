---
source: "plugins/bogoskills/skills/method-guide/README.md"
sourceHash: "9015010645f33a96"
summary: "Indica da quale skill partire per un lavoro, in quali momenti ti viene chiesta una decisione e quali lavori sono aperti nel progetto."
---

# method-guide

`method-guide` è una guida di una pagina per lavorare con queste skill: da quale partire, quando l'agente si ferma per aspettarti e che cosa significa «fatto». Elenca anche i lavori aperti del progetto, così una nuova sessione sa da dove riprendere.

## Perché

Le skill si avviano una alla volta, ciascuna in base alla propria descrizione, e nulla dice quale venga prima o come si susseguano. La guida dà all'agente quest'ordine: un design prima di un piano, un piano prima del lavoro, la tua approvazione di entrambi (una sola quando il design è di una pagina) e poi avanti fino alla fine.

## Installazione

```bash
npx skills add MrBogomips/skills --skill method-guide
```

Il comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `method-guide` invece di `bogoskills:method-guide`. In Claude Code il plugin mostra la guida anche all'avvio di una sessione (vedi [Configurazione](#configuration)). Installata da sola, la skill si avvia quando lo chiedi o quando l'agente la sceglie all'inizio di un lavoro.

## Uso

```text
/bogoskills:method-guide
```

Puoi anche chiedere «dove eravamo rimasti?» o «quale skill uso?», oppure chiedere come si collegano le skill: «quale skill crea `decisions.md`?». Ottieni la guida, se la sessione non la mostra già, e l'elenco dei lavori aperti, ciascuno con il suo stato e il suo passo successivo.

## Configurazione

Con il plugin in Claude Code, la guida e l'elenco dei lavori aperti compaiono per impostazione predefinita. Per non mostrarli in un progetto, inserisci la riga `Bogoskills guide: off` nel suo `AGENTS.md` o `CLAUDE.md`. Quando il plugin riconosce un altro plugin attivo che mostra una guida propria, una sola riga avverte che la guida di `method-guide` non viene mostrata.

## Limiti

- La guida dà indicazioni: l'agente può comunque scegliere diversamente, e le tue istruzioni e quelle del tuo progetto hanno la precedenza.
- Nomina alcune skill che non sono in questo repository; se la skill di un passo manca, il passo si fa con ciò che offre il tuo agente.
- Elenca i lavori aperti solo in base ai file `status.md` delle cartelle di lavoro e delle cartelle di design più vecchie.

## La guida

All'avvio di una sessione l'agente legge la sezione «The guide» di [`SKILL.md`](SKILL.md).

<!-- site:guide -->

## Skill correlate

- **Workflow**: [Progettare, pianificare, realizzare](../../../../README.md#design-plan-and-build): l'ordine che la guida dà all'agente.
