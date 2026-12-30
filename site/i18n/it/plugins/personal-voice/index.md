---
source: "personal-voice/README.md"
sourceHash: "d0ff4a3b730871c5"
summary: "Mantiene un profilo di come scrivi, lo costruisce dalle tue revisioni e dai tuoi testi e lo applica quando Claude scrive documenti, email e messaggi per te."
---

# personal-voice

`personal-voice` mantiene un profilo di come scrivi, lo costruisce dalle revisioni che fai alle bozze e dai testi scritti da te e lo applica quando Claude scrive documenti, email e messaggi per te. Funziona in qualsiasi lingua e le sue regole cambiano solo con la tua approvazione.

## Perché

I testi scritti da un assistente suonano spesso impersonali accanto ai tuoi: hanno le abitudini degli LLM e non il tuo tono, il tuo lessico e le tue espressioni ricorrenti. Finisci per correggere le bozze a mano ogni volta, e da quelle revisioni nessuno impara nulla.

- Il plugin registra le tue revisioni mentre lavori, senza chiedere prima di ogni registrazione.
- Un'osservazione diventa una regola solo con la tua approvazione: ti viene proposta quando compare in due testi indipendenti, o prima se lo chiedi.
- Il profilo è fatto di file Markdown in una directory che scegli tu, così puoi leggerli e modificarli da te.
- I termini di clienti e progetti restano in un archivio di progetto, separato dal tuo profilo personale.

## Come funziona

Il profilo cresce in un ciclo. [`voice-write`](skills/voice-write/README.md) stende la bozza con le regole che hai approvato, tu la correggi, [`voice-learn`](skills/voice-learn/README.md) registra come l'hai corretta e [`voice-maintain`](skills/voice-maintain/README.md) propone un'abitudine come regola quando compare in due testi. La registrazione avviene senza chiederti nulla; per cambiare una regola serve sempre la tua approvazione.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`voice-write`](skills/voice-write/README.md) | Applica il tuo profilo quando Claude scrive testi destinati a persone |
| [`voice-learn`](skills/voice-learn/README.md) | Registra osservazioni dalle tue revisioni e dai tuoi testi |
| [`voice-maintain`](skills/voice-maintain/README.md) | Trasforma le osservazioni in regole e tiene il profilo piccolo, con un'approvazione per ogni elemento |

## Installazione

Installa `personal-voice` come plugin di Claude Code dal marketplace `mrbogomips`:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install personal-voice@mrbogomips
```

**Skill autonome: no, solo con il plugin.** Installa il plugin intero. Le skill condividono il formato dell'archivio descritto in `shared/store-format.md` e leggono la posizione dell'archivio globale dall'impostazione `store_dir` del plugin. Se le installi una per una (per esempio con `npx skills add`), non trovano né l'uno né l'altra, e `voice-learn` e `voice-maintain` non scrivono nulla.

Se avevi installato `personal-voice@mrbogomips-tools` (dove le skill si chiamavano `write`, `learn` e `maintain`), disinstallalo e installa `personal-voice@mrbogomips`, perché un'installazione non può passare da un marketplace all'altro. Il tuo archivio della voce non viene toccato.

## Avvio rapido

Imposta la directory dell'archivio della voce quando Claude Code te la chiede e aggiungi le regole di autorizzazione descritte in [Permessi](#permissions), altrimenti ogni scrittura nell'archivio globale chiede il permesso. Poi dai a Claude qualche testo scritto da te:

```text
Here are three emails I wrote to clients myself, no AI involved. Learn my style from them.
```

`voice-learn` risponde con una sola riga, che dice quali osservazioni ed estratti ha registrato e dove.

## Configurazione

`store_dir` (**Voice store directory**, obbligatoria, nessun valore predefinito): la directory che contiene il tuo profilo globale. Claude Code te la chiede quando abiliti il plugin, la conserva nelle tue impostazioni utente e puoi cambiarla in seguito da `/config`. Scegli una posizione di cui fai il backup: disinstallare il plugin non la elimina mai.

Finché `store_dir` non è impostata, le skill spiegano come configurarla e non scrivono nulla nel profilo.

Per evitare le richieste di permesso sull'archivio, vedi [Permessi](#permissions).

## Limiti

- Aspettati bozze che si avvicinano alla tua voce senza riprodurla; i registri informali sono i più difficili.
- Il profilo parte vuoto e cresce lentamente; dare a `voice-learn` qualche testo scritto da te è il modo più rapido per cominciare.

## Permessi

Le skill scrivono nell'archivio con gli strumenti per i file di Claude Code. In modalità manuale ogni scrittura chiede il permesso; in modalità `acceptEdits` continuano a chiederlo le scritture fuori dal progetto (nell'archivio globale). Per evitare queste richieste, aggiungi le regole di autorizzazione qui sotto alle tue impostazioni utente (`~/.claude/settings.json`), sostituendo il percorso di esempio con quello del tuo archivio:

```json
{
  "permissions": {
    "allow": [
      "Read(//absolute/path/to/voice-store/**)",
      "Edit(//absolute/path/to/voice-store/**)",
      "Edit(**/.personal-voice/**)"
    ]
  }
}
```

`//` indica un percorso assoluto; per un archivio sotto la tua directory home puoi usare invece `~/path/to/voice-store/**`. La regola `Read` permette alle skill di leggere l'archivio globale fuori dai tuoi progetti, e le regole `Edit` coprono le scritture sia nell'archivio globale sia negli archivi di progetto.

Creare un archivio di progetto personale in un repository git, o farne passare uno da personale a versionato e viceversa, modifica `.git/info/exclude`. Poiché Claude Code protegge `.git/`, questa modifica chiede sempre il permesso, quali che siano le tue regole di autorizzazione.

## Privacy

L'archivio globale contiene estratti dei tuoi testi e note su come scrivi. Resta nella directory che hai scelto; ciò che una skill ne legge entra nella tua sessione di Claude, come ogni file che Claude legge. Le osservazioni in sospeso dell'archivio globale registrano il percorso del progetto in cui un testo è stato scritto, così la manutenzione distingue un progetto dall'altro; quel percorso non viene mai scritto in un archivio di progetto.

L'archivio di progetto contiene solo materiale del progetto, mai estratti di testi personali. In un repository git scegli tu se tenerlo locale (è il valore predefinito) o tracciarlo insieme al progetto: in questo caso chiunque possa leggere il repository vede i termini del cliente che contiene.

## Licenza

MIT
