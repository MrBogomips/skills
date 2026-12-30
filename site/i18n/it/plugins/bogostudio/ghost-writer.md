---
source: "bogostudio/skills/ghost-writer/README.md"
sourceHash: "2d8b4e0910dab1b7"
summary: "Lavora con te, come un ghostwriter, a un post per il blog, un articolo, un saggio o un racconto che pubblicherai a tuo nome, e ne chiarisce lo scopo prima di stenderlo."
---

# ghost-writer

`ghost-writer` lavora con te, come un ghostwriter, a un pezzo breve che pubblicherai a tuo nome: un post per il blog, un articolo, un saggio o un racconto. Prima di stendere una riga concordate un brief, il materiale da tenere e una scaletta; poi il testo viene messo alla prova su un lettore che non sa nulla della vostra conversazione.

## Perché

Se chiedi a un agente un articolo o un racconto, scrive tutto il testo di getto: nelle nostre prove, sei esecuzioni su sei hanno scelto da sole pubblico, scopo e lunghezza, non hanno dato alcun consiglio su cosa lasciare fuori e non hanno mai controllato il testo dal punto di vista del lettore. Un workflow generico di scrittura a quattro mani non ha fatto molto meglio sui pezzi brevi. `ghost-writer` lascia a te queste scelte, dice cosa terrebbe e cosa taglierebbe e perché, segnala una tesi debole e fa domande solo sulle scelte che cambiano il pezzo.

## Come funziona

Il testo finito va a un lettore nuovo: un subagente che riceve solo il testo e quindi non può colmarne le lacune con la vostra conversazione. Ogni prova costa un'esecuzione e le correzioni vengono provate di nuovo, fino a tre esecuzioni. Senza subagenti, la skill ti chiede di fare la prova in una sessione nuova.

## Installazione

```bash
npx skills add MrBogomips/skills/bogostudio --skill ghost-writer
```

Questo comando installa la stessa skill inclusa nel plugin `bogostudio`, con il nome `ghost-writer` invece di `bogostudio:ghost-writer`.

## Uso

Richiama `/bogostudio:ghost-writer` con il plugin in Claude Code, oppure `/ghost-writer` o `$ghost-writer` dove la skill è installata da sola, seguito da ciò che vuoi scrivere:

```text
/bogostudio:ghost-writer an article for a trade magazine on language models in code review
```

La skill comincia chiedendoti tutto quello che hai sul pezzo. Rispondi in modo telegrafico, e con i numeri quando elenca domande o materiale candidato («1 sì, 3 salta», «tieni 2 4, taglia 5»). Mentre stende la bozza, dille che cosa cambiare invece di modificare tu il file: così riporta ogni preferenza anche sulle parti non ancora scritte.

## Input e output

Il brief indica il file in cui il pezzo viene scritto: nel posto che le istruzioni del tuo progetto assegnano ai documenti, oppure nella cartella di lavoro.

## Requisiti

- Modello: classe Opus. Con un modello più piccolo la skill ti avvisa e prosegue.
- Facoltativi: i subagenti, per la prova del lettore, e la ricerca web, per documentarsi.
- Facoltativa: una skill che applica la tua voce personale, come `personal-voice:voice-write`; quando c'è, è lei a occuparsi della scelta delle parole.

## Limiti

Gestisce un solo pezzo breve per sessione. Non serve per i libri o per altri lavori che occupano più sessioni, per email e messaggi di chat, per la documentazione del codice o per rivedere un testo che esiste già. Verifica i fatti e le fonti che usa e segnala ciò che non ha potuto verificare, ma l'ultima lettura e il controllo di fatti e link prima della pubblicazione spettano a te. Si avvia solo quando la richiami.

## Skill correlate

- **Si combina con**: [`voice-write`](../../../personal-voice/skills/voice-write/README.md): tiene il pezzo nel tuo tono e nel tuo lessico, secondo il profilo di voce che hai approvato.
- **Si combina con**: [`editorial-review`](../editorial-review/README.md): fa rivedere la bozza finita da un secondo modello.
- **Si combina con**: [`image-gen`](../image-gen/README.md): disegna la copertina o le illustrazioni del pezzo.
- **Si combina con**: [`gemini-web-research`](../gemini-web-research/README.md): cerca i fatti che il pezzo cita, ciascuno verificato sulle pagine lette.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../README.md#write-and-publish-an-article): dalla ricerca al pezzo tradotto.
