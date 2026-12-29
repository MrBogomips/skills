---
source: "README.md"
sourceHash: "bdbc9efa633dcb26"
---

## Workflow

Skill pensate per lavorare in sequenza, anche tra plugin diversi. Ogni passaggio è facoltativo: quelli che non servono si saltano. Il README di ciascuna skill elenca le alternative e le skill con cui si combina alla voce **Skill correlate**.

### Scrivere e pubblicare un articolo

1. [`gemini-web-research`](bogostudio/skills/gemini-web-research/README.md): raccogliere i fatti, ciascuno verificato sulla pagina di origine.
2. [`ghost-writer`](bogostudio/skills/ghost-writer/README.md): brief, scaletta e bozza, con un test del lettore; [`voice-write`](personal-voice/skills/voice-write/README.md) mantiene la voce dell'autore.
3. [`image-gen`](bogostudio/skills/image-gen/README.md): la copertina o le illustrazioni.
4. [`editorial-review`](bogostudio/skills/editorial-review/README.md): un secondo modello rivede la bozza.
5. [`gemini-translate`](bogostudio/skills/gemini-translate/README.md): il pezzo in un'altra lingua, seguito da un altro passaggio di `editorial-review` sulla traduzione.

### Progettare, mettere alla prova, passare le consegne

1. [`solution-shaping`](skills/solution-shaping/README.md): il progetto, elaborato insieme all'utente, un livello per volta.
2. [`maieutic`](skills/maieutic/README.md) in modalità hard: mette in discussione le decisioni e chiude con un pre-mortem.
3. [`handoff`](skills/handoff/README.md): passa il progetto a chi lo realizzerà.

### Creare una nuova skill

1. [`skill-new`](skills/skill-new/README.md): valutare con una prova pratica se la skill debba esistere, oppure distillare una tua procedura, poi farla scrivere.
2. [`skill-check`](skills/skill-check/README.md): verificarla rispetto alle regole di scrittura.
3. [`skill-readme`](skills/skill-readme/README.md): stendere la bozza del suo README pubblico, incluse le skill correlate.
4. [`done`](skills/done/README.md): verificare il lavoro rispetto alla Definition of Done e riordinare.

### Chiudere una sessione di lavoro

1. [`kaizen`](kaizen/skills/kaizen/README.md): trasformare gli errori e le rilavorazioni della sessione in correzioni ai file del progetto.
2. [`done`](skills/done/README.md): verificare la sessione rispetto alla Definition of Done, poi riordinare.
3. Quando il lavoro deve interrompersi prima di essere concluso: [`pause`](skills/pause/README.md) per riprenderlo in autonomia più tardi, oppure [`handoff`](skills/handoff/README.md) per passare le consegne.

### Scrivere con la propria voce e mantenerla aggiornata

1. [`voice-write`](personal-voice/skills/voice-write/README.md): testi da inviare a proprio nome, con il proprio tono e il proprio lessico.
2. [`voice-learn`](personal-voice/skills/voice-learn/README.md): registra le revisioni come osservazioni.
3. [`voice-maintain`](personal-voice/skills/voice-maintain/README.md): trasforma le osservazioni in regole e ripulisce il profilo.

### Mantenere snelle le istruzioni per gli agenti

1. [`kaizen`](kaizen/skills/kaizen/README.md): correggere le istruzioni a partire da ciò che è andato storto in una sessione.
2. [`optimize-agents-md`](skills/optimize-agents-md/README.md): snellire e ristrutturare `AGENTS.md` e `CLAUDE.md` senza alterarne il significato.
