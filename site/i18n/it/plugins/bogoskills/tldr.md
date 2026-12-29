---
source: "skills/tldr/README.md"
sourceHash: "8bf3c46ef03f1112"
summary: "Riassume una risposta in un formato fisso, dando priorità a ciò che richiede attenzione, e può mantenerlo attivo come footer nelle risposte lunghe successive."
---

# tldr

`tldr` condensa una risposta in pochi punti elenco con etichetta, sempre nello stesso formato. Una volta invocata, aggiunge il footer TLDR anche alle risposte lunghe successive, finché non chiedi di disattivarlo.

## Perché

Qualsiasi modello sa riassumere su richiesta, ma un semplice "TLDR" produce ogni volta un risultato diverso: da tre a quattro volte più lungo del necessario, in ordine cronologico, a volte in un'altra lingua e con un footer che oscilla tra una riga di prosa e un elenco. Per ottenere sempre lo stesso formato serve un'istruzione lunga. `tldr` la incapsula: pochi punti elenco con etichetta, prima ciò che richiede attenzione, una distinzione netta tra ciò che è proposto, fatto e verificato, sempre nella lingua della conversazione. Il lavoro svolto e la risposta completa restano invariati.

## Installazione

```bash
npx skills add MrBogomips/skills --skill tldr
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `tldr` invece di `bogoskills:tldr`.

## Uso

Invia `TLDR`, `TL;DR`, "in breve", `/tldr` o `$tldr` come prompt a sé stante (oppure `/bogoskills:tldr` se usi il plugin in Claude Code). Così l'agente riassume la risposta precedente:

```markdown
**TLDR**

- **Question:** Postmark or SES for email?
- **Next:** Check account deletion on staging; unit tests passed.
- **Decision:** Deleted accounts can be recovered for 30 days.
- **Caution:** Final deletion is irreversible.
```

- Se invece vuoi riassumere un altro messaggio o argomento, indicalo.
- Ogni invocazione attiva anche il footer TLDR per il resto della conversazione, a meno che tu non la limiti (ad esempio, "solo per questa volta"). Le risposte brevi, gli aggiornamenti sull'avanzamento e le chiamate agli strumenti non lo includono.
- Invia "Basta TLDR" per disattivare il footer.
- Altri modi di chiedere un riassunto (come "riassumi questo") non attivano la skill: l'agente risponde a modo suo.
