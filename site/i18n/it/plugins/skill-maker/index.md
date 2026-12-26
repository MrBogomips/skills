---
source: "skill-maker/README.md"
sourceHash: "7802c55629a2a2e7"
summary: "Plugin per Claude Code che stabilisce con una prova pratica se una nuova skill debba esistere, verifica skill e plugin secondo un unico regolamento, esamina le raccolte e controlla i loro README o ne prepara una bozza."
---

# skill-maker

Un plugin per Claude Code con cui creare e pubblicare skill e plugin solidi. Stabilisce con una prova pratica se una nuova skill debba esistere, distilla le tue procedure operative, verifica una skill o un plugin secondo un regolamento di creazione, esamina una raccolta e controlla i README pubblici o ne prepara una bozza. Ogni verdetto mostra le prove su cui si basa e nulla di esistente viene modificato finché non approvi.

## Perché

Se chiedi a un agente di creare una skill, la scrive subito, che il modello sappia già svolgere quel compito o meno: gli strumenti di creazione aiutano a scriverla, ma nessuno si chiede se debba esistere. Poiché una skill è scritta per gli agenti, i suoi difetti restano nascosti finché non fa cilecca: un trigger nella lingua sbagliata o materiale di test distribuito insieme alla skill. Chi deve sceglierla ha bisogno di un README, che però si disallinea spesso dal codice. skill-maker introduce una verifica di utilità prima della scrittura e controlla il risultato secondo regole fisse tramite script e un revisore indipendente in sola lettura; dove gli strumenti di creazione di Anthropic svolgono già il compito, passa loro le consegne. Il regolamento e il contratto dei README seguono scelte ben precise: installare il plugin significa adottarli.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`skill-new`](skills/skill-new/README.md) | Verifica con una prova pratica se una nuova skill merita di esistere, oppure distilla una tua procedura, e poi la fa scrivere. |
| [`skill-check`](skills/skill-check/README.md) | Verifica una skill o un plugin secondo il regolamento e risolve solo i rilievi che approvi tramite ID. |
| [`skill-audit`](skills/skill-audit/README.md) | Esamina in sola lettura una raccolta e assegna a ogni skill un verdetto: mantenere, migliorare, unire o ritirare. |
| [`skill-readme`](skills/skill-readme/README.md) | Verifica e stende la bozza del README di un plugin e di ciascuna skill che include, con le relative skill correlate. |

## Agenti

- `rulebook-reviewer`: esamina in sola lettura skill, agenti e plugin secondo il regolamento, in un nuovo contesto.
- `readme-reviewer`: rilegge in sola lettura ogni README in un nuovo contesto e ne verifica i fatti rispetto ai file sorgente.

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install skill-maker@mrbogomips
```

**Skill autonome: no, solo plugin.** Le skill eseguono gli script del plugin, ne leggono il regolamento e avviano i suoi agenti revisori.

## Avvio rapido

```text
/skill-maker:skill-check <skill or plugin folder>
```

Ottieni un report di rilievi numerati: ciascuno riporta l'ID della regola e `path:line`. Nulla viene modificato finché non rispondi con gli ID da applicare.

## Requisiti

Python 3.9 o successivo, disponibile come `python3`. Fortemente consigliati: skill-creator e plugin-dev (vedi [Strumenti consigliati](#recommended-tools)).

## Limiti

- `skill-new` esegue il compito su agenti che partono da zero, tranne per le procedure che fornisci tu, e questo comporta un consumo del modello; le altre skill leggono i file e non eseguono mai una skill né le sue eval.
- Le revisioni si basano su un modello, quindi i rilievi possono variare da un'esecuzione all'altra.

## Regolamento di creazione

Le regole si trovano in [`shared/rules/`](shared/rules/README.md), raggruppate per ID: utilità di una skill rispetto alle funzionalità native (V); `SKILL.md` e descrizioni (S); test (T); struttura e manifest (P); agenti, hook e comandi di Claude Code (C). Il file `AGENTS.md` o `CLAUDE.md` del progetto prevale sulla documentazione ufficiale, ed entrambi prevalgono sul regolamento. Le indicazioni degli strumenti di creazione ufficiali e della pagina ufficiale di best practice per la creazione valgono come consiglio: quando una regola se ne discosta, lo dichiara e ne spiega il motivo.

## Strumenti consigliati

Fortemente consigliati. skill-maker funziona anche senza e ripiega sui metodi manuali previsti dalle sue regole, ma a ogni esecuzione i report di `skill-check` e `skill-audit` elencano quelli mancanti:

- **skill-creator**, per la stesura di skill, le eval e la messa a punto delle descrizioni:
  `/plugin install skill-creator@claude-plugins-official`
- **plugin-dev**, per scrivere agenti, hook, comandi e impostazioni dei plugin:
  `/plugin install plugin-dev@claude-plugins-official`

In [`shared/official-references.md`](shared/official-references.md) trovi cosa aggiunge ciascuno strumento e gli altri strumenti ufficiali a cui skill-maker si affida.

## Licenza

MIT
