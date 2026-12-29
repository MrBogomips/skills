---
source: "bogostudio/skills/ghost-writer/README.md"
sourceHash: "33a913f8164f6e8c"
summary: "Collabora con te come un ghostwriter alla stesura di un post per il blog, un articolo, un saggio o un racconto da pubblicare a tuo nome, definendone lo scopo prima di scrivere la bozza."
---

# ghost-writer

`ghost-writer` collabora con te come un ghostwriter su un testo breve che pubblicherai a tuo nome: un post per il blog, un articolo, un saggio o un racconto. Prima di stendere la bozza concordate un brief, il materiale da tenere e una scaletta; il testo viene poi sottoposto a un lettore che non sa nulla della vostra conversazione.

## Perché

Se chiedi a un agente di scrivere un articolo o un racconto, genera tutto il testo di getto: nei nostri test, sei esecuzioni su sei hanno scelto in autonomia pubblico, scopo e lunghezza, non hanno indicato cosa tagliare e non hanno mai verificato il testo dal punto di vista del lettore. Un flusso generico di scrittura a quattro mani non ha dato risultati molto migliori sui testi brevi. `ghost-writer` lascia a te queste decisioni, propone cosa tenere o tagliare spiegando perché, segnala se una tesi è debole e fa domande solo sulle scelte che cambiano davvero il testo.

## Come funziona

Il testo finito passa a un lettore privo di contesto: un sottoagente che riceve solo il testo, così da non poter colmare le lacune attingendo alla conversazione. Ogni verifica consuma un'esecuzione e le correzioni vengono verificate di nuovo, fino a un massimo di tre esecuzioni. Senza sottoagenti, lo skill ti chiede di eseguire la verifica in una nuova sessione.

## Installazione

```bash
npx skills add MrBogomips/skills/bogostudio --skill ghost-writer
```

Questo comando installa lo stesso skill incluso nel plugin `bogostudio`, con il nome `ghost-writer` invece di `bogostudio:ghost-writer`.

## Uso

Richiama `/bogostudio:ghost-writer` con il plugin in Claude Code, oppure `/ghost-writer` o `$ghost-writer` quando lo skill è installato da solo, seguito da ciò che vuoi scrivere:

```text
/bogostudio:ghost-writer an article for a trade magazine on language models in code review
```

Per iniziare ti chiede tutto il materiale che hai sul testo. Rispondi in modo telegrafico e usa i numeri quando elenca domande o materiale proposto ("1 sì, 3 salta", "tieni 2 4, taglia 5"). Una volta pronta la bozza, indica cosa cambiare anziché modificare direttamente il file: ogni preferenza viene applicata anche alle parti non ancora scritte.

## Input e output

Il brief indica il file in cui viene scritto il testo, nella posizione che le istruzioni del progetto prevedono per i documenti oppure nella cartella di lavoro.

## Requisiti

- Modello: classe Opus. Con un modello più piccolo lo skill mostra un avviso e prosegue.
- Facoltativi: sottoagenti per la verifica da parte di un lettore e ricerca web per documentarsi.
- Facoltativo: uno skill che applichi il tuo stile personale, come `personal-voice:voice-write`; quando è presente, si occupa della scelta delle parole.

## Limiti

Gestisce un solo testo breve per sessione. Non è pensato per libri o altri lavori distribuiti su più sessioni, email e messaggi in chat, documentazione del codice o revisione di testi esistenti. Verifica i fatti e le fonti che usa e segnala ciò che non ha potuto verificare, ma la rilettura finale e il controllo di fatti e link prima della pubblicazione spettano a te. Si attiva solo quando lo richiami.

## Skill correlate

- **Si combina con**: [`voice-write`](../../../personal-voice/skills/voice-write/README.md): mantiene nel pezzo il tuo tono e il tuo lessico, basandosi sul profilo di voce approvato.
- **Si combina con**: [`editorial-review`](../editorial-review/README.md): fa rivedere la bozza finita da un secondo modello.
- **Si combina con**: [`image-gen`](../image-gen/README.md): genera la copertina o le illustrazioni del pezzo.
- **Si combina con**: [`gemini-web-research`](../gemini-web-research/README.md): ricerca i fatti citati nel pezzo, ciascuno verificato sulla pagina di origine.
- **Workflow**: [Scrivere e pubblicare un articolo](../../../README.md#write-and-publish-an-article): dalla ricerca al pezzo tradotto.
