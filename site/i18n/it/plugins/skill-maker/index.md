---
source: "skill-maker/README.md"
sourceHash: "e246955948a79b5e"
summary: "Plugin per Claude Code che stabilisce con una prova pratica se una nuova skill debba esistere, verifica skill e plugin in base a un unico regolamento, passa in rassegna le raccolte e controlla o redige i relativi README."
---

# skill-maker

Un plugin per Claude Code per creare e pubblicare skill e plugin solidi. Stabilisce con una prova pratica
se una nuova skill debba esistere, verifica una skill o un plugin in base a un regolamento di creazione, passa in rassegna
una raccolta e controlla o redige i README pubblici. Ogni verdetto è accompagnato dalle relative prove e i file
vengono modificati solo quando approvi.

## Perché

Quando gli si chiede di creare una skill, un agente la scrive subito, a prescindere dal fatto che il modello sappia già svolgere quel compito: gli
strumenti di creazione aiutano a scrivere una skill, ma nessuno si chiede se debba esistere. Una skill è scritta per
gli agenti, quindi i suoi difetti restano nascosti finché non fa cilecca: un trigger nella lingua sbagliata, materiale di test
distribuito insieme al codice. Chi deve sceglierla ha bisogno di un README, che spesso si disallinea dal codice.
skill-maker introduce una verifica di utilità prima della scrittura, controlla il risultato in base a regole fisse tramite script
e un revisore indipendente in sola lettura, e passa le consegne agli strumenti di creazione di Anthropic laddove svolgono già il compito. Il regolamento e il contratto dei README seguono scelte ben precise: installare
il plugin significa adottarli.

## Componenti inclusi

| Skill | Cosa fa |
|---|---|
| [`skill-new`](skills/skill-new/README.md) | Stabilisce con una prova pratica se una nuova skill debba esistere, poi la fa scrivere ridotta all'essenziale. |
| [`skill-check`](skills/skill-check/README.md) | Verifica una skill o un plugin in base al regolamento e corregge solo i rilievi che approvi tramite ID. |
| [`skill-audit`](skills/skill-audit/README.md) | Assegna a ogni skill di una raccolta un verdetto tra mantenere, migliorare, unire o ritirare, in sola lettura. |
| [`skill-readme`](skills/skill-readme/README.md) | Controlla e redige il README di un plugin e di ciascuna skill che include. |

## Agenti

- `rulebook-reviewer`: esamina skill, agenti e plugin in base al regolamento in un nuovo contesto, in sola lettura.
- `readme-reviewer`: rilegge ciascun README in un nuovo contesto e ne verifica i fatti rispetto ai file sorgente, in sola lettura.

## Installazione

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install skill-maker@mrbogomips
```

**Skill autonome: no, solo plugin.** Le skill eseguono gli script del plugin, ne leggono il regolamento e
avviano i relativi agenti revisori.

## Avvio rapido

```text
/skill-maker:skill-check <skill or plugin folder>
```

Ottieni un report di rilievi numerati, ciascuno con l'ID della regola e `path:line`, e nulla viene modificato finché
non rispondi con gli ID da applicare.

## Requisiti

Python 3.9 o versione successiva, disponibile come `python3`. Fortemente consigliati: skill-creator e plugin-dev (vedi
[Strumenti consigliati](#recommended-tools)).

## Limiti

- `skill-new` esegue il compito su nuovi agenti, il che comporta un consumo del modello; le altre skill leggono i file e
  non eseguono mai una skill né le relative eval.
- Le revisioni si basano su un modello, pertanto i rilievi possono variare da un'esecuzione all'altra.

## Regolamento di creazione

Le regole si trovano in [`shared/rules/`](shared/rules/README.md), raggruppate per ID: utilità di una skill rispetto
alle funzionalità native (V), `SKILL.md` e descrizioni (S), test (T), struttura e manifest (P) e
agenti, hook e comandi di Claude Code (C). Il file `AGENTS.md` o `CLAUDE.md` del progetto prevale
sulla documentazione ufficiale, ed entrambi prevalgono sul regolamento. Le indicazioni degli strumenti di creazione ufficiali
hanno valore di consiglio: quando una regola se ne discosta, lo dichiara e ne spiega il motivo.

## Strumenti consigliati

Fortemente consigliati. skill-maker funziona anche senza, ripiegando sui metodi manuali previsti dalle proprie
regole, ma a ogni esecuzione i report di `skill-check` e `skill-audit` elencano quelli mancanti:

- **skill-creator**, per la stesura di skill, le eval e la messa a punto delle descrizioni:
  `/plugin install skill-creator@claude-plugins-official`
- **plugin-dev**, per scrivere agenti, hook, comandi e impostazioni dei plugin:
  `/plugin install plugin-dev@claude-plugins-official`

Cosa aggiunge ciascuno strumento e gli altri strumenti ufficiali a cui skill-maker si affida sono indicati in
[`shared/official-references.md`](shared/official-references.md).

## Licenza

MIT
