---
source: "plugins/bogoskills/skills/pr-status/README.md"
sourceHash: "dfdd897ea561dc4d"
summary: "Stampa lo stato aggiornato di più pull request alla volta, una per riga con un'emoji di stato, leggendolo da GitHub quando lo chiedi."
---

# pr-status

`pr-status` stampa una riga per ogni pull request su cui stai lavorando: un'emoji di stato, il repository, il numero, lo stato a parole e l'URL. Legge lo stato da GitHub in quel momento e non si avvia mai da sola.

## Perché

Quando un lavoro attraversa più pull request, spesso in repository diversi, serve un elenco degli stati leggibile a colpo d'occhio. Un agente a cui lo chiedi in poche parole può leggere correttamente ogni pull request e rispondere comunque con una tabella larga di campi grezzi: mostra gli stati di merge così come sono e lascia a te capire quale pull request richiede il tuo intervento. Le regole sono facili da sbagliare: la revisione di un bot non è una revisione, e di un controllo rieseguito resta anche il vecchio fallimento. `pr-status` rilegge sempre GitHub, applica le stesse regole con uno script collaudato e stampa l'elenco sempre nella stessa forma.

## Installazione

```bash
npx skills add MrBogomips/skills --skill pr-status
```

Questo comando installa la stessa skill inclusa nel plugin `bogoskills`, con il nome `pr-status` invece di `bogoskills:pr-status`.

## Uso

Avviala con `/pr-status` o `$pr-status` (`/bogoskills:pr-status` con il plugin in Claude Code), con o senza riferimenti:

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

- Senza riferimenti elenca le pull request di cui si parla nella conversazione e, se non ce ne sono, chiede quali.
- Ogni riga porta una sola emoji, la prima che si applica: ✅ unita, 🗑️ chiusa senza merge, ⛔ conflitto o modifiche richieste, ❌ un controllo fallito, 📝 bozza, 🆕 non ancora rivista da una persona, 🔄 in corso.
- Se le istruzioni del tuo progetto definiscono un titolo, nomi brevi per i repository o un ordine, li usa così come sono.
- Una richiesta fatta con altre parole («mostrami lo stato delle PR») non la avvia.

## Requisiti

- La CLI di GitHub (`gh`), autenticata e con accesso ai repository.
- Python 3.8 o successivo.

## Limiti

- Solo GitHub (github.com, o l'host su cui `gh` è autenticata). Un URL è accettato solo per github.com: per un altro host scrivi `owner/repo#N`.
- Di una pull request legge le prime 100 revisioni e i primi 100 controlli.
- Sola lettura: non commenta, non mette etichette, non approva, non unisce e non chiude.
- GitHub non dice quali controlli sono obbligatori: un controllo fallito è riportato come «not required» solo quando la pull request si può ancora unire.
- Negli harness diversi da Claude Code, solo la descrizione della skill impedisce all'agente di avviarla di sua iniziativa.

## Skill correlate

- **Si combina con**: [`done`](../done/README.md): verifica se il lavoro è unito e finito, poi riordina.
