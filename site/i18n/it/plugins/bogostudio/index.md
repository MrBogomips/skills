---
source: "bogostudio/README.md"
sourceHash: "65da8ccab26bc941"
summary: "Scrive testi come ghostwriter, li fa rivedere da un secondo modello, li traduce, fa ricerche sul web e disegna immagini, perlopiù tramite altri modelli."
---

# bogostudio

Skill per testi, ricerche e immagini. Scrivono un pezzo insieme a te come ghostwriter, lo fanno rivedere da un secondo editor, lo traducono, fanno ricerche sul web verificando ogni fatto sulle pagine lette e generano o modificano immagini. La maggior parte affida il lavoro a un altro modello, tramite la CLI di un agente sulla tua macchina o l'API di Gemini.

## Perché

Alcuni lavori riescono meglio a un modello diverso da quello con cui stai parlando: una revisione che non ha le abitudini di chi ha scritto, una ricerca che non riempie la tua sessione, un'immagine che il tuo agente non sa disegnare. La maggior parte di queste skill pilota uno strumento di questo tipo con una procedura fissa e ne verifica il risultato, invece di fidarsi. Sono raccolte in un plugin a sé perché quasi tutte richiedono strumenti, account e quote che alle altre skill di questo repository non servono.

## Come funziona

Le skill lavorano una dopo l'altra sullo stesso pezzo. [`gemini-web-research`](skills/gemini-web-research/README.md) raccoglie i fatti, [`ghost-writer`](skills/ghost-writer/README.md) concorda con te lettori e lunghezza e stende la bozza, [`image-gen`](skills/image-gen/README.md) prepara le immagini, [`editorial-review`](skills/editorial-review/README.md) fa rivedere la bozza e [`gemini-translate`](skills/gemini-translate/README.md) la porta in un'altra lingua. Ognuna funziona anche da sola. Ciò che esce dalla sessione viene controllato al ritorno: le citazioni sulle pagine lette, il codice e i link sull'originale.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`ghost-writer`](skills/ghost-writer/README.md) | Imposta insieme a te un post per il blog, un articolo o un racconto (brief, consigli schietti su cosa tenere o tagliare, scaletta approvata) prima di stenderlo, poi lo mette alla prova su un lettore nuovo. |
| [`editorial-review`](skills/editorial-review/README.md) | Fa rivedere un testo da un secondo editor, un altro modello avviato in questo ruolo tramite `agy`, Claude Code o `codex`, seguendo le regole di scrittura del tuo progetto. |
| [`gemini-translate`](skills/gemini-translate/README.md) | Traduce testi e file con Google Gemini in qualsiasi lingua e nel registro che scegli, lasciando intatti codice e segnaposto. |
| [`gemini-web-research`](skills/gemini-web-research/README.md) | Delega le ricerche sul web a worker Gemini in parallelo e verifica ogni affermazione sulle pagine che hanno letto. |
| [`image-gen`](skills/image-gen/README.md) | Genera o modifica immagini tramite la CLI `codex` (quota dell'account Codex) o, su richiesta, tramite l'API di Google Gemini con la tua chiave. |

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogostudio@mrbogomips
```

Il plugin installa tutte e cinque le skill, che richiami con `/bogostudio:<name>`.

**Skill autonome: sì.** Ogni skill si installa anche da sola in qualsiasi agente supportato dalla CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o successivo): non perde nulla e si richiama con il proprio nome, senza il prefisso `bogostudio:`.

```bash
npx skills add MrBogomips/skills/bogostudio --skill <name>
```

Fino alla versione 4 queste cinque skill facevano parte del plugin `skills`, ora `bogoskills`. Se aggiorni quel plugin, spariscono finché non installi `bogostudio`.

## Avvio rapido

```text
/bogostudio:image-gen a paper boat on a calm lake, watercolour, saved as boat.png
```

Se hai fatto l'accesso alla CLI `codex`, ottieni l'immagine nel percorso indicato oppure il motivo per cui non è stata prodotta.

## Requisiti

Ogni skill elenca i propri requisiti nel suo README: la CLI `agy`, Claude Code o `codex`, con l'accesso già fatto, oppure una chiave API di Gemini, oltre a Python 3.9 o successivo. A `ghost-writer` non serve nulla di tutto questo.

Tranne che con `ghost-writer`, ciò che passi a una skill va al provider dello strumento che la skill usa, e ogni esecuzione consuma la quota di quell'account o viene addebitata sulla tua chiave.

## Licenza

MIT
