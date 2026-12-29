---
source: "skills/pr-status/README.md"
sourceHash: "69634b9fdf75b626"
summary: "Stampa lo stato in tempo reale di più pull request alla volta, una per riga con un'emoji, leggendolo da GitHub quando lo chiedi."
---

# pr-status

`pr-status` stampa una riga per ogni pull request su cui stai lavorando: un'emoji, il repository, il numero, lo stato a parole e l'URL. Interroga GitHub sul momento e non si avvia mai da sola.

## Perché

Quando lavori su più pull request, spesso in repository diversi, ti serve un elenco degli stati leggibile a colpo d'occhio. Se lo chiedi a un agente in poche parole, può leggere correttamente ogni pull request e rispondere comunque ogni volta con una tabella diversa: mostra gli stati di merge grezzi e lascia a te capire su quale pull request intervenire. È facile applicare male le regole: la revisione di un bot non conta come revisione e un controllo rieseguito lascia ancora presente il vecchio fallimento. `pr-status` rilegge sempre i dati da GitHub, applica le stesse regole con uno script collaudato e stampa l'elenco sempre nello stesso modo.

## Installazione

```bash
npx skills add MrBogomips/skills --skill pr-status
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `pr-status` invece di `bogoskills:pr-status`.

## Uso

Esegui `/pr-status` o `$pr-status` (`/bogoskills:pr-status` con il plugin in Claude Code), con o senza riferimenti:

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

- Senza riferimenti, elenca le pull request presenti nella conversazione e, se non ce ne sono, chiede quali usare.
- Ogni riga riporta una sola emoji, la prima applicabile: ✅ unita, 🗑️ chiusa senza merge, ⛔ conflitto o modifiche richieste, ❌ un controllo fallito, 📝 bozza, 🆕 non ancora revisionata da una persona, 🔄 in corso.
- Se le istruzioni del progetto definiscono un titolo, i nomi brevi dei repository o un ordine, `pr-status` li usa così come sono.
- Una richiesta formulata con altre parole ("mostrami lo stato delle PR") non la avvia.

## Requisiti

- La CLI di GitHub (`gh`), autenticata e con accesso ai repository.
- Python 3.8 o successivo.

## Limiti

- Solo GitHub (github.com o l'host su cui la CLI `gh` è autenticata).
- Legge le prime 100 revisioni e i primi 100 controlli di una pull request.
- Sola lettura: non aggiunge mai commenti o etichette, né approva, unisce o chiude.
- GitHub non indica quali controlli siano richiesti: `pr-status` segnala un controllo fallito come "non richiesto" solo quando la pull request si può ancora unire.
- Negli harness diversi da Claude Code, solo la descrizione impedisce all'agente di avviarla di propria iniziativa.

## Skill correlate

- **Si combina con**: [`done`](../done/README.md): verifica se il lavoro è stato unito (merged) e completato, poi riordina.
