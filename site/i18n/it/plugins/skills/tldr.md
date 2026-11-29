---
source: "skills/tldr/README.md"
sourceHash: "d216da07e2da5962"
summary: "Riassume una risposta in un formato fisso, dando priorità a ciò che richiede attenzione, e può mantenerlo come footer nelle risposte lunghe successive."
---

# tldr

`tldr` condensa una risposta in pochi punti elenco con etichetta, sempre nello stesso formato. Una volta invocata, aggiunge lo stesso footer anche alle risposte lunghe successive, finché non chiedi di interromperlo.

## Perché

Qualsiasi modello è in grado di riassumere su richiesta, ma un semplice "TLDR" produce ogni volta un risultato diverso: da due a quattro volte troppo lungo, in ordine cronologico, a volte in un'altra lingua e con un footer che oscilla tra una riga in prosa e un elenco. Ottenere sempre lo stesso formato richiede un'istruzione lunga. `tldr` racchiude quell'istruzione: pochi punti elenco con etichetta, prima ciò che richiede attenzione, una netta distinzione tra ciò che è proposto, fatto e verificato, nella lingua della conversazione. Il lavoro svolto e la risposta completa restano invariati.

## Installazione

```bash
npx skills add MrBogomips/skills --skill tldr
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `tldr` invece di `skills:tldr`.

## Uso

Invia `TLDR`, `TL;DR`, "in breve", `/tldr` o `$tldr` come prompt a sé stante (oppure `/skills:tldr` se usi il plugin in Claude Code). Questo riassume la risposta precedente:

```markdown
**TLDR**

- **Question:** Postmark or SES for email?
- **Next:** Check account deletion on staging; unit tests passed.
- **Decision:** Deleted accounts can be recovered for 30 days.
- **Caution:** Final deletion is irreversible.
```

- Indica un altro messaggio o argomento se invece vuoi riassumere quello.
- Ogni invocazione attiva anche il footer TLDR per il resto della conversazione, a meno che non la limiti (ad esempio, "solo per questa volta"). Le risposte brevi, gli aggiornamenti sull'avanzamento e le chiamate agli strumenti non includono il footer.
- Invia "Basta TLDR" per disattivare il footer.
- Altri modi di chiedere un riassunto ("riassumi questo") non attivano la skill: l'agente risponde a modo suo.
