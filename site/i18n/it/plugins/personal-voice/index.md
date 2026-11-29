---
source: "personal-voice/README.md"
sourceHash: "30f943826f55572e"
summary: "Mantiene un profilo di come scrivi, lo impara dalle tue revisioni e dai tuoi testi e lo applica quando Claude scrive documenti, email e messaggi per te."
---

# personal-voice

`personal-voice` mantiene un profilo di come scrivi, lo costruisce a partire dalle revisioni delle tue bozze e dai tuoi testi e lo applica quando Claude scrive documenti, email e messaggi per te. Funziona in qualsiasi lingua e il profilo cambia solo con la tua approvazione.

## Perché

I testi scritti da un assistente suonano spesso impersonali rispetto ai tuoi: riflettono le abitudini degli LLM e mancano del tuo tono, del tuo vocabolario e delle tue espressioni ricorrenti. Finisci per correggere le bozze a mano ogni volta, e da quelle revisioni non viene appreso nulla.

- Il plugin registra le tue revisioni mentre lavori, senza fare domande.
- Un'osservazione diventa una regola solo dopo essere comparsa in due testi indipendenti e dopo che l'hai approvata.
- Il profilo viene salvato sotto forma di file Markdown in una directory a tua scelta, così puoi leggerli e modificarli direttamente.
- I termini relativi a clienti e progetti restano in un archivio di progetto, separato dal tuo profilo personale.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`voice-write`](skills/voice-write/README.md) | Applica il tuo profilo quando Claude scrive testi destinati a lettori umani |
| [`voice-learn`](skills/voice-learn/README.md) | Registra osservazioni a partire dalle tue revisioni e dai tuoi testi |
| [`voice-maintain`](skills/voice-maintain/README.md) | Trasforma le osservazioni in regole e mantiene il profilo compatto, con approvazione per singolo elemento |

## Installazione

Installa `personal-voice` come plugin di Claude Code dal marketplace `mrbogomips`:

```bash
claude plugin marketplace add MrBogomips/claude-plugins
claude plugin install personal-voice@mrbogomips
```

Le skill non funzionano come skill autonome; installa l'intero plugin. Condividono il formato dell'archivio definito in `shared/store-format.md` e leggono la posizione dell'archivio globale dall'impostazione `store_dir` del plugin. Se le installi singolarmente (ad esempio con `npx skills add`), non trovano nessuno dei due e `voice-learn` e `voice-maintain` non scrivono nulla.

Se in precedenza avevi installato `personal-voice@mrbogomips-tools` (dove le skill si chiamavano `write`, `learn` e `maintain`), disinstallalo e installa `personal-voice@mrbogomips`, perché le installazioni non possono essere spostate da un marketplace all'altro. Il tuo archivio della voce rimane intatto.

## Avvio rapido

Imposta la directory dell'archivio della voce quando Claude Code te la richiede, poi fornisci a Claude alcuni testi scritti da te:

```text
Ecco tre email che ho scritto personalmente a dei clienti, senza IA. Impara il mio stile da queste.
```

`voice-learn` risponde con una sola riga che indica quante osservazioni ha registrato e dove.

## Configurazione

`store_dir` (**Directory dell'archivio della voce**, obbligatorio, nessun valore predefinito): la directory che contiene il tuo profilo globale. Claude Code te la richiede quando abiliti il plugin e puoi modificarla in seguito da `/config`. Scegli un percorso incluso nei tuoi backup: la disinstallazione del plugin non la elimina mai.

Finché `store_dir` non è impostato, le skill spiegano come configurarlo e non scrivono nulla nel profilo.

Per evitare richieste di permesso per l'archivio, vedi [Permessi](#permissions).

## Limiti

- Gli studi sulla personalizzazione dello stile rilevano miglioramenti contenuti e i registri informali sono i più difficili da riprodurre.
- Il profilo parte vuoto e cresce lentamente; fornire a `voice-learn` alcuni testi scritti da te è il modo più rapido per iniziare.

## Permessi

Le skill scrivono nell'archivio usando gli strumenti per i file di Claude Code. In modalità manuale, ogni scrittura richiede il permesso; in modalità `acceptEdits`, le scritture esterne al progetto (nell'archivio globale) continuano a richiederlo. Per evitare queste richieste, aggiungi le seguenti regole di consenso alle impostazioni utente (`~/.claude/settings.json`), sostituendo il percorso di esempio con quello del tuo archivio:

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

`//` indica un percorso assoluto; per un archivio situato nella tua directory home puoi usare invece `~/path/to/voice-store/**`. La regola `Read` consente alle skill di leggere l'archivio globale al di fuori dei tuoi progetti, mentre le regole `Edit` coprono le scritture sia nell'archivio globale sia negli archivi di progetto.

La creazione di un archivio di progetto in un repository git modifica `.git/info/exclude`. Poiché Claude Code protegge `.git/`, tale modifica richiede sempre il permesso indipendentemente dalle regole di consenso configurate.

## Privacy

L'archivio globale contiene estratti dei tuoi testi e note su come scrivi. Resta nella directory che hai scelto e il plugin non lo invia mai da nessuna parte. Le osservazioni in sospeso registrano il percorso del progetto in cui è stato scritto un testo, così la manutenzione può distinguere i vari progetti; quel percorso non viene mai scritto in un archivio di progetto.

L'archivio di progetto contiene solo materiale del progetto, mai estratti di testi personali. In un repository git puoi scegliere se mantenerlo locale (impostazione predefinita) o tracciarlo insieme al progetto, nel qual caso chiunque abbia accesso in lettura al repository potrà vedere i termini relativi al cliente.

## Licenza

MIT
