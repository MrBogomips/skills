---
source: "plugins/bogoskills/skills/tldr/README.md"
sourceHash: "1b9ba99339e1fdfb"
summary: "Riassume una risposta in un formato fisso, con ciò che richiede attenzione per primo, poi aggiunge un riassunto come footer alle risposte lunghe successive finché non la fermi."
---

# tldr

`tldr` condensa una risposta in pochi punti con etichetta, sempre nello stesso formato. Una volta avviata, aggiunge un footer nello stesso formato anche alle risposte lunghe successive, finché non le dici di smettere.

## Perché

Qualsiasi modello sa riassumere se glielo chiedi, ma a un semplice «TLDR» risponde ogni volta in una forma diversa: il riassunto è tre o quattro volte più lungo del necessario, in ordine cronologico, a volte in un'altra lingua, con un footer che passa da una riga di prosa a un elenco. Per avere ogni volta lo stesso formato serve un'istruzione lunga. `tldr` sta al posto di quell'istruzione: produce pochi punti con etichetta, nella lingua della conversazione, mette per primo ciò che richiede la tua attenzione e tiene distinto ciò che è proposto, ciò che è fatto e ciò che è verificato. Il lavoro e la risposta completa restano invariati.

## Installazione

```bash
npx skills add MrBogomips/skills --skill tldr
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `tldr` invece di `bogoskills:tldr`.

## Uso

Invia `TLDR`, `TL;DR`, «in breve», `/tldr` o `$tldr` come prompt a sé stante (oppure `/bogoskills:tldr` se usi il plugin in Claude Code). Ottieni il riassunto della risposta precedente:

```markdown
**TLDR**

- **Question:** Postmark or SES for email?
- **Next:** Check account deletion on staging; unit tests passed.
- **Decision:** Deleted accounts can be recovered for 30 days.
- **Caution:** Final deletion is irreversible.
```

- Per riassumere invece un altro messaggio o un argomento, indicalo.
- Ogni invocazione attiva anche il footer TLDR per il resto della conversazione, a meno che tu non la limiti (ad esempio «solo per questa volta»). Le risposte brevi, gli aggiornamenti sull'avanzamento e le chiamate agli strumenti non hanno footer.
- Invia «Basta TLDR» per disattivare il footer.
- Altri modi di chiedere un riassunto («riassumi questo») non avviano la skill: l'agente risponde a modo suo.
