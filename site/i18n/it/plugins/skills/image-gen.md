---
source: "skills/image-gen/README.md"
sourceHash: "ba93d433213091f1"
summary: "Genera o modifica immagini raster e le salva in un percorso, tramite la CLI codex sulla tua quota Codex o, quando lo chiedi, tramite l'API Google Gemini sulla tua chiave."
---

# image-gen

`image-gen` genera o modifica immagini raster (illustrazioni, foto, icone, mockup, concept di loghi e scontorni trasparenti) e le salva nel percorso specificato. Per impostazione predefinita usa lo strumento per le immagini integrato nella CLI `codex` sulla tua quota di login Codex; su richiesta usa i modelli per immagini Gemini di Google ("Nano Banana"), addebitati sulla tua chiave API.

## Perché

`codex exec` non prevede un'opzione per scrivere un'immagine in un percorso su file, e una richiesta semplice restituisce spesso del testo o un disegno realizzato con ImageMagick anziché un'immagine generata. Questa skill scrive l'immagine generata nel percorso specificato, oppure segnala perché non ne è stata prodotta alcuna.

La spesa resta sotto il tuo controllo: l'API Gemini viene usata solo quando chiedi Google, Gemini, Nano Banana o Imagen, oppure quando accetti di usarla dopo un errore di Codex. Non entra mai in loop, non richiede varianti extra per sicurezza e non ripiega mai sull'API di OpenAI.

## Installazione

```bash
npx skills add MrBogomips/skills --skill image-gen
```

Questo comando installa la stessa skill inclusa nel plugin `skills`, con il nome `image-gen` anziché `skills:image-gen`.

## Uso

Chiedi all'agente di generare un'immagine o di modificarne una esistente ("rendi il cielo viola"); menziona Google o Gemini per usare la tua chiave API anziché Codex. In Claude Code con il plugin puoi anche invocare `/skills:image-gen`. L'agente esegue lo script incluso dalla cartella della skill:

```bash
python3 scripts/image_gen.py -p "a lone red bicycle against a wet stone wall at dusk, cinematic photograph" -o bike.png
python3 scripts/image_gen.py --backend api -p "a lone red bicycle at dusk" -o bike.png
```

Ogni comando salva `bike.png` e ne stampa il percorso. Passa `--print-prompt` per vedere cosa verrebbe inviato senza spendere nulla. Consulta [SKILL.md](SKILL.md) per proporzioni, immagini di riferimento, modifiche, varianti multiple, dimensioni esatte in pixel e selezione del modello.

## Input e output

- L'immagine viene salvata nel percorso passato a `-o`. L'estensione rispecchia il formato effettivo: un output PNG richiesto come `bike.jpg` viene salvato come `bike.png`.
- Le varianti multiple (`-n 3`) vengono salvate come `opt.png`, `opt-2.png` e `opt-3.png`.
- `--fit WxH` salva sempre un file PNG.

## Requisiti

- Python 3.9 o versione successiva, solo libreria standard. Pillow è richiesto solo per `--fit`.
- Backend Codex (predefinito): la CLI `codex` nel `PATH`, con accesso effettuato tramite `codex login`. Imposta `CODEX_BIN` per usare un binario diverso.
- Backend API: accesso alla rete e una chiave API Gemini in `GEMINI_API_KEY` o `GOOGLE_API_KEY`, di solito su un progetto Google con fatturazione abilitata. Il modello predefinito è `gemini-nano-banana-2.1`; passa `--model <id>` o imposta `GOOGLE_IMAGE_MODEL` per sceglierne un altro.

## Limiti

- Ogni modifica genera una nuova immagine anziché intervenire sui singoli pixel, perciò inquadratura e dettagli si discostano a ogni passaggio.
- Con Codex, `--aspect` è solo un suggerimento; l'API rifiuta le proporzioni non supportate dal modello. Solo `--fit` garantisce le dimensioni esatte, tramite padding o ritaglio.
- Con l'API, ogni variante è una chiamata separata a pagamento (`-n 3` corrisponde a tre chiamate, massimo 8). Con Codex, il modello può restituire meno varianti di quelle richieste.
- I modelli a volte sbagliano il testo, il numero di elementi o i dettagli richiesti. Controlla il risultato.
