---
source: "personal-voice/README.md"
sourceHash: "65b0de1d1887d970"
summary: "Mantiene un profilo di come scrivi, lo costruisce dalle tue revisioni e dai tuoi testi e lo applica quando Claude scrive documenti, email e messaggi per te."
---

# personal-voice

`personal-voice` mantiene un profilo di come scrivi, lo costruisce a partire dalle modifiche che apporti alle bozze e dai testi che scrivi tu e lo applica quando Claude scrive documenti, email e messaggi per te. Funziona in qualsiasi lingua e le sue regole cambiano solo con la tua approvazione.

## Perché

I testi scritti da un assistente suonano spesso impersonali rispetto ai tuoi: riflettono le abitudini degli LLM e non hanno il tuo tono, il tuo lessico né le tue espressioni ricorrenti. Finisci per correggere le bozze a mano ogni volta, e da quelle revisioni non si impara nulla.

- Il plugin registra le tue revisioni mentre lavori, senza chiederti conferma prima di ogni registrazione.
- Un'osservazione diventa una regola solo con la tua approvazione: ti viene proposta quando compare in due testi indipendenti, o prima se lo chiedi.
- Il profilo è composto da file Markdown salvati in una directory a tua scelta, così puoi leggerli e modificarli direttamente.
- I termini legati a clienti e progetti restano in un archivio di progetto, separato dal profilo personale.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`voice-write`](skills/voice-write/README.md) | Applica il tuo profilo quando Claude scrive testi per lettori umani |
| [`voice-learn`](skills/voice-learn/README.md) | Registra osservazioni dalle tue revisioni e dai tuoi testi |
| [`voice-maintain`](skills/voice-maintain/README.md) | Trasforma le osservazioni in regole e mantiene il profilo compatto, chiedendo approvazione per ogni elemento |

## Installazione

Installa `personal-voice` come plugin di Claude Code dal marketplace `mrbogomips`:

```bash
claude plugin marketplace add MrBogomips/claude-plugins
claude plugin install personal-voice@mrbogomips
```

**Skill autonome: no, solo con il plugin.** Installa l'intero plugin. Le skill condividono il formato dell'archivio definito in `shared/store-format.md` e leggono il percorso dell'archivio globale dall'impostazione `store_dir` del plugin. Se le installi singolarmente (ad esempio con `npx skills add`), non trovano nessuno dei due e `voice-learn` e `voice-maintain` non scrivono nulla.

Se avevi già installato `personal-voice@mrbogomips-tools` (dove le skill si chiamavano `write`, `learn` e `maintain`), disinstallalo e installa `personal-voice@mrbogomips`, perché non si può spostare un'installazione da un marketplace all'altro. Il tuo archivio della voce rimane intatto.

## Avvio rapido

Imposta la directory dell'archivio della voce quando Claude Code te la chiede e aggiungi le regole `allow` descritte in [Permessi](#permissions), altrimenti ogni scrittura nell'archivio globale richiede il permesso. Poi passa a Claude alcuni testi scritti da te:

```text
Ecco tre email che ho scritto personalmente a dei clienti, senza IA. Impara il mio stile da queste.
```

`voice-learn` risponde con una sola riga che indica le osservazioni e gli estratti che ha registrato e dove.

## Configurazione

`store_dir` (**Directory dell'archivio della voce**, obbligatorio, nessun valore predefinito): la directory che contiene il tuo profilo globale. Claude Code te la chiede quando abiliti il plugin, la conserva nelle impostazioni utente e puoi modificarla in seguito da `/config`. Scegli una directory inclusa nei backup: disinstallare il plugin non la elimina mai.

Finché `store_dir` non è impostato, le skill spiegano come configurarlo e non scrivono nulla nel profilo.

Per evitare le richieste di permesso sull'archivio, vedi [Permessi](#permissions).

## Limiti

- Gli studi sulla personalizzazione dello stile rilevano miglioramenti contenuti e i registri informali sono i più difficili da riprodurre.
- Il profilo parte vuoto e cresce lentamente; fornire a `voice-learn` alcuni testi scritti da te è il modo più rapido per iniziare.

## Permessi

Le skill scrivono nell'archivio usando gli strumenti per i file di Claude Code. In modalità manuale ogni scrittura richiede il permesso; in modalità `acceptEdits` le scritture fuori dal progetto (nell'archivio globale) continuano a richiederlo. Per evitare le richieste, aggiungi queste regole `allow` alle impostazioni utente (`~/.claude/settings.json`), sostituendo il percorso di esempio con quello del tuo archivio:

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

`//` indica un percorso assoluto; per un archivio nella directory home puoi usare invece `~/path/to/voice-store/**`. La regola `Read` consente alle skill di leggere l'archivio globale fuori dai tuoi progetti, mentre le regole `Edit` coprono le scritture sia nell'archivio globale sia negli archivi di progetto.

Creare un archivio di progetto in un repository git modifica `.git/info/exclude`. Poiché Claude Code protegge `.git/`, questa modifica richiede sempre il permesso, indipendentemente dalle regole `allow` configurate.

## Privacy

L'archivio globale contiene estratti dei tuoi testi e note su come scrivi. Resta nella directory che hai scelto e il plugin non lo invia mai da nessuna parte. Le osservazioni in sospeso registrano il percorso del progetto in cui è stato scritto un testo, così la manutenzione può distinguere i vari progetti; quel percorso non viene mai scritto in un archivio di progetto.

L'archivio di progetto contiene solo materiale del progetto, mai estratti di testi personali. In un repository git puoi scegliere se mantenerlo locale (impostazione predefinita) o tracciarlo insieme al progetto: in quel caso chiunque abbia accesso in lettura al repository può vedere i termini legati al cliente.

## Licenza

MIT
