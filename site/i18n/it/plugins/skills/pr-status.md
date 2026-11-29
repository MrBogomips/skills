---
source: "skills/pr-status/README.md"
sourceHash: "db43eec8c4f6aafb"
summary: "Stampa lo stato in tempo reale di più pull request contemporaneamente, una per riga con un'emoji di stato, letto da GitHub quando lo chiedi."
---

# pr-status

`pr-status` stampa una riga per ogni pull request su cui stai lavorando: un'emoji di stato, il repository, il numero, lo stato a parole e l'URL. Legge lo stato da GitHub in quel preciso momento e non si avvia mai da sola.

## Perché

Un lavoro che coinvolge più pull request, spesso in diversi repository, richiede un elenco degli stati leggibile a colpo d'occhio. Un agente a cui lo si chiede in poche parole risponde ogni volta con una tabella diversa e riporta ciò che ricorda o ciò che suggerisce un singolo campo: mostra gli stati di merge grezzi e lascia a te il compito di capire quale pull request richiede il tuo intervento. È facile sbagliare le regole: la revisione di un bot non è una revisione e un controllo rieseguito lascia dietro di sé il vecchio fallimento. `pr-status` rilegge sempre i dati da GitHub, applica le stesse regole tramite uno script collaudato e stampa lo stesso elenco.

## Installazione

```bash
npx skills add MrBogomips/skills --skill pr-status
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `pr-status` invece di `skills:pr-status`.

## Uso

Invoca `/pr-status` (`/skills:pr-status` con il plugin in Claude Code), con o senza riferimenti:

```
/pr-status acme/design#78 acme/app#421 https://github.com/acme/app/pull/430
```

```
---
Pull requests
- ✅ design: #78 merged · https://github.com/acme/design/pull/78
- ❌ app: #421 open, sbom check failed (not required) · https://github.com/acme/app/pull/421
- ⛔ app: #430 open, changes requested · https://github.com/acme/app/pull/430
```

- Senza riferimenti, elenca le pull request presenti nella conversazione e chiede quali usare quando non ce ne sono.
- Ogni riga riporta una sola emoji, la prima applicabile: ✅ unita, 🗑️ chiusa senza merge, ⛔ conflitto o modifiche richieste, ❌ un controllo fallito, 📝 bozza, 🆕 non ancora revisionata da una persona, 🔄 in corso.
- Un titolo, i nomi brevi dei repository e un ordine definiti nelle istruzioni del progetto vengono usati così come sono.
- Una richiesta formulata con altre parole ("mostrami lo stato delle PR") non la avvia.

## Requisiti

- La CLI di GitHub (`gh`), autenticata e con accesso ai repository.
- Python 3.8 o versioni successive.

## Limiti

- Solo GitHub (github.com o l'host a cui `gh` ha effettuato l'accesso).
- Legge le prime 100 revisioni e i primi 100 controlli di una pull request.
- Sola lettura: non aggiunge mai commenti o etichette, né approva, unisce o chiude.
- GitHub non indica quali controlli siano richiesti: un controllo fallito viene segnalato come "non richiesto" solo quando la pull request può ancora essere unita.
- Negli harness diversi da Claude Code, solo la descrizione impedisce all'agente di avviarla di propria iniziativa.
