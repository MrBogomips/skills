---
source: "bogostudio/README.md"
sourceHash: "48592949c0a6d425"
summary: "Scrive testi come ghostwriter, li fa rivedere da un secondo editor, li traduce, fa ricerche sul web e disegna immagini, perlopiù tramite altri modelli."
---

# bogostudio

Skill per testi, ricerche e immagini. Scrivono un testo insieme a te come ghostwriter, lo fanno rivedere da un secondo editor, lo traducono, fanno ricerche sul web verificando ogni dato sulla pagina di origine e generano o modificano immagini. La maggior parte affida il lavoro a un altro modello, tramite la CLI di un agente sulla tua macchina o l'API di Gemini.

## Perché

Alcuni lavori riescono meglio se affidati a un modello diverso da quello con cui stai parlando: una revisione immune dalle abitudini di chi ha scritto, una ricerca che non intasi la sessione, un'immagine che il tuo agente non sa disegnare. La maggior parte di queste skill pilota uno strumento esterno con una procedura fissa e ne verifica il risultato, invece di fidarsi. Sono raccolte in un plugin a sé perché quasi tutte richiedono strumenti, account e quote che alle altre skill di questo repository non servono.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`ghost-writer`](skills/ghost-writer/README.md) | Imposta insieme a te un post per il blog, un articolo o un racconto (brief, consigli schietti su cosa tenere o tagliare, scaletta approvata) prima di stenderlo; poi lo mette alla prova su un lettore a freddo. |
| [`editorial-review`](skills/editorial-review/README.md) | Fa rivedere un testo da un secondo editor (un altro modello avviato in questo ruolo tramite `agy`, Claude Code o `codex`) seguendo le regole di scrittura del tuo progetto. |
| [`gemini-translate`](skills/gemini-translate/README.md) | Traduce testi e file con Google Gemini in qualsiasi lingua e nel registro che scegli, lasciando intatti codice e segnaposto. |
| [`gemini-web-research`](skills/gemini-web-research/README.md) | Delega le ricerche sul web a worker Gemini in parallelo e verifica ogni affermazione sulle pagine consultate. |
| [`image-gen`](skills/image-gen/README.md) | Genera o modifica immagini tramite la CLI `codex` (quota dell'account Codex) o, su richiesta, tramite l'API di Google Gemini con la tua chiave. |

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install bogostudio@mrbogomips
```

Il plugin installa tutte e cinque le skill, richiamabili con `/bogostudio:<name>`.

**Skill autonome: sì.** Ogni skill si installa anche singolarmente in qualsiasi agente supportato dalla CLI [`skills`](https://github.com/vercel-labs/skills) (richiede Node.js 22.20 o successivo): non perde nulla e si richiama con il proprio nome, senza il prefisso `bogostudio:`.

```bash
npx skills add MrBogomips/skills/bogostudio --skill <name>
```

Fino alla versione 4, queste cinque skill facevano parte del plugin `skills` (ora `bogoskills`). Se aggiorni quel plugin, vengono rimosse: per riaverle, installa `bogostudio`.

## Avvio rapido

```text
/bogostudio:image-gen a paper boat on a calm lake, watercolour, saved as boat.png
```

Se hai fatto l'accesso alla CLI `codex`, ottieni l'immagine nel percorso indicato oppure il motivo per cui non è stata generata.

## Requisiti

Ogni skill elenca i propri nel relativo README: la CLI `agy`, Claude Code o `codex` (con l'accesso già fatto) oppure una chiave API di Gemini, oltre a Python 3.9 o successivo. `ghost-writer` non richiede nessuno di questi strumenti.

A eccezione di `ghost-writer`, ciò che passi a una skill viene inviato al provider dello strumento sottostante e ogni esecuzione consuma la quota di quell'account o viene addebitata sulla tua chiave.

## Licenza

MIT
