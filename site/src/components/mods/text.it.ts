// The home, in Italian: the source of the English text. Commands, file names and answers stay as the skills write them.
import type { StationId } from "./desk";
import type { Answer } from "./retro";

export type PluginId = "bogoskills" | "bogostudio" | "kaizen" | "personal-voice";
/** The same shape for the four plugins: the problem, the scene, the method, how to begin. */
export interface Plugin {
  readonly id: PluginId;
  /** The job, as the opening calls it. */
  readonly job: string;
  readonly title: string;
  readonly problem: string;
  readonly method: readonly { readonly name: string; readonly says: string }[];
  /** What to write first, and what to know before. */
  readonly first: string;
  readonly then: string;
  readonly needs: string;
  readonly docs: readonly { readonly name: string; readonly path: string }[];
}
interface Station { readonly name: string; readonly who: string; readonly check: string; readonly else: string }
interface Incident { readonly id: string; readonly what: string; readonly file: string; readonly before?: string; readonly after?: string; readonly advice?: string }
/** A part of a sample text: plain, taken out, put in, or code. */
export type Piece = string | { readonly out: string } | { readonly in: string } | { readonly code: string };
interface Mail { readonly name: string; readonly lines: readonly (readonly Piece[])[]; readonly reply?: string }

export const TEXT = {
  opening: {
    title: "A ogni lavoro il suo metodo",
    lead: "Quattro plugin per Claude Code. Ciascuno risolve un problema diverso, si installa separatamente e non ha bisogno degli altri.",
    ask: "Da dove si comincia?",
    see: "Vedi come lavora",
    others: "Con un altro agente, o una skill alla volta",
  },
  module: { method: "Il metodo", begin: "Per cominciare", install: "Installare il plugin in Claude Code", write: "Scrivere la prima frase" },
  plugins: [
    {
      id: "bogoskills", job: "Portare a termine un lavoro",
      title: "Dall’idea al «fatto», senza giri a vuoto",
      problem: "Un agente parte subito dal codice. Quello che non ha chiesto, o che la sessione precedente non ha lasciato scritto, torna indietro come lavoro da rifare.",
      method: [
        { name: "Prima i dubbi", says: "`domain-research` cerca i fatti alla fonte. `feasibility-trial` mette alla prova ciò che può far saltare tutto." },
        { name: "Si approva, poi si va", says: "Si approvano il design e il piano, insieme se il design sta in una pagina. Da lì l’agente va avanti, e si ferma soprattutto per ciò che non si può annullare o che ha effetti all’esterno." },
        { name: "La causa, poi la correzione", says: "Quando qualcosa non funziona, `root-cause` trova il perché, corregge lì e cerca la stessa causa altrove." },
        { name: "Si riparte dai lavori aperti", says: "La guida di `method-guide` apre ogni sessione nuova con i lavori in corso e la skill da cui cominciare. Se riconosce un altro plugin attivo che mostra una guida sua, si fa da parte." },
      ],
      first: "/bogoskills:solution-shaping un’app per le prenotazioni del laboratorio",
      then: "Comincia dagli obiettivi, con poche domande per volta.",
      needs: "Un lavoro piccolo e chiaro si fa e basta, senza cartella né piano.",
      docs: [{ name: "Il metodo, disegnato", path: "method/" }, { name: "Tutto bogoskills", path: "plugins/bogoskills/" }],
    },
    {
      id: "bogostudio", job: "Scrivere, cercare, illustrare",
      title: "Ogni testo torna controllato",
      problem: "Chi scrive un testo non ne vede i difetti. Vale anche per un modello: se si rilegge da solo, le sue abitudini restano dove le ha messe.",
      method: [
        { name: "Prima ci si accorda", says: "Lettori, scopo, lunghezza e che cosa lasciare fuori: `ghost-writer` lo chiede prima di scrivere una riga." },
        { name: "Il lavoro va a un altro modello", says: "Revisione, traduzione, ricerche e immagini escono dalla sessione, con istruzioni fisse." },
        { name: "Al ritorno si controlla", says: "Per ricerche, revisioni e traduzioni il confronto lo fa uno script. Quello che non torna resta a parte, segnalato." },
        { name: "L’ultima lettura è di chi firma", says: "Anche il controllo finale di fatti e link, prima di pubblicare." },
      ],
      first: "/bogostudio:ghost-writer un articolo sulla macinatura del caffè, per il blog",
      then: "Prima raccoglie il materiale, poi propone che cosa tenere e che cosa tagliare.",
      needs: "`ghost-writer` non chiede altro. Per le altre skill serve una CLI con l’accesso già fatto (`agy`, Claude Code o `codex`) o una chiave Gemini.",
      docs: [{ name: "Tutto bogostudio", path: "plugins/bogostudio/" }],
    },
    {
      id: "kaizen", job: "Imparare dagli errori",
      title: "Dall’errore alla riga che lo causa",
      problem: "Un comando sbagliato in `CLAUDE.md`, una skill che manda nella cartella sbagliata: finché la riga resta lì, ogni sessione inciampa nello stesso punto.",
      method: [
        { name: "Parte solo a richiesta", says: "Dopo una sessione faticosa il plugin propone la retrospettiva, con una riga, al massimo una volta. Senza un sì non comincia." },
        { name: "Ogni proposta ha la sua prova", says: "Cita un episodio della sessione e il testo che l’ha causato. Se non trova niente, lo dice." },
        { name: "Un altro paio d’occhi", says: "Un revisore in sola lettura controlla le modifiche alle istruzioni prima che vengano mostrate." },
        { name: "Si applica ciò che si nomina", says: "Si risponde con l’ID della proposta e la lettera della soluzione scelta. Fuori dal progetto arrivano solo consigli." },
      ],
      first: "/kaizen",
      then: "A fine lavoro, nella stessa sessione. Risponde con l’elenco delle proposte, e nessun file cambia.",
      needs: "Per spegnere la proposta a fine sessione: `KAIZEN_STOP_HOOK=0`.",
      docs: [{ name: "Tutto kaizen", path: "plugins/kaizen/" }],
    },
    {
      id: "personal-voice", job: "Scrivere con la propria voce",
      title: "Bozze che suonano come chi le firma",
      problem: "Le bozze di un assistente portano le sue abitudini. Si correggono a mano ogni volta, sempre allo stesso modo, e di quelle correzioni non resta niente.",
      method: [
        { name: "Le correzioni si registrano", says: "Mentre si lavora, senza domande: basta una riga di avviso. Contano tono e parole, mai i fatti." },
        { name: "Due testi, poi una proposta", says: "Un’abitudine vista in due testi diversi diventa una regola proposta. Si può anche chiederlo prima." },
        { name: "Decide chi scrive", says: "Nessuna regola cambia senza approvazione, voce per voce." },
        { name: "Ogni progetto ha le sue parole", says: "I termini di un cliente restano nel suo progetto, separati dal profilo personale." },
      ],
      first: "Ecco tre e-mail che ho scritto io, senza IA. Impara il mio stile da queste.",
      then: "È il modo più rapido per cominciare: il profilo parte vuoto.",
      needs: "All’attivazione chiede in quale cartella tenere il profilo. Sono file Markdown, e restano lì.",
      docs: [{ name: "Tutto personal-voice", path: "plugins/personal-voice/" }],
    },
  ] as readonly Plugin[],
  trip: {
    read: "Leggi di",
    /** What each stretch of the way leaves, and what it is. */
    files: {
      design: [["overview.md", "il design"], ["component-<nome>.md", "un componente"], ["status.md", "a che punto è"]],
      plan: [["plan.md", "gli incrementi"]],
      work: [["progress.md", "fatto, con la prova"]],
      done: [["docs/", "ciò che resta valido"], ["changes/archive/", "il resto"]],
    } as Record<string, readonly (readonly [string, string])[]>,
    note: "Il punto è la sessione. Con una skill attiva prende la strada più corta, e lascia i suoi file in `changes/etichette-sacchetti/`: da lì può ripartire chiunque.",
  },
  doors: {
    title: "Nella stessa giornata",
    names: { questions: "Le domande scomode, prima del codice", relay: "Chi continua sa dove si era rimasti", done: "«Fatto», prove alla mano" },
    day: "Una giornata con bogoskills",
  },
  desk: {
    session: "La sessione",
    other: "Un altro modello",
    label: "Le fermate di un articolo",
    who: "Chi lavora",
    check: "Che cosa si controlla",
    else: "Se qualcosa non torna",
    stations: {
      research: { name: "Ricerca", who: "Gemini, con più ricerche in parallelo tramite la CLI `agy`", check: "Ogni citazione viene cercata nelle pagine che la ricerca ha davvero letto.", else: "L’affermazione resta una pista, e la risposta lo dice." },
      draft: { name: "Bozza", who: "L’agente di sempre, insieme all’autore", check: "Un lettore nuovo riceve soltanto il testo e dice che cosa non capisce.", else: "Si corregge e si riprova, al massimo tre volte." },
      cover: { name: "Copertina", who: "La CLI `codex`, oppure Gemini se lo si chiede", check: "L’immagine è nel percorso indicato.", else: "Arriva il motivo, mai un ripiego a pagamento non chiesto." },
      review: { name: "Revisione", who: "Un altro modello, avviato come editor con `agy`, Claude Code o `codex`", check: "Codice, link e segnaposto sono gli stessi di prima.", else: "La revisione resta in un file a parte, da guardare." },
      translation: { name: "Traduzione", who: "Gemini, con la propria chiave API", check: "Codice, indirizzi, segnaposto, titoli e tabelle corrispondono all’originale.", else: "La traduzione resta in un file a parte, con l’elenco delle differenze." },
    } as Record<StationId, Station>,
    research: {
      name: "la risposta, con le fonti",
      found: ["Trovata.", "Il caffè macinato perde aroma più in fretta di quello in grani."],
      quote: "«la superficie a contatto con l’aria aumenta»",
      source: "torrefattori.example/ossidazione",
      lead: ["Solo una pista.", "Metà dell’aroma se ne va in un quarto d’ora."],
      leadWhy: "La citazione non è nelle pagine lette.",
      open: ["Ancora aperto.", "Quanto conta la temperatura della stanza."],
    },
    draft: {
      name: "brief, approvato",
      brief: [["Lettori", "chi compra in grani e ha già un macinino"], ["Scopo", "macinare al momento, almeno per una settimana"], ["Lunghezza", "600 parole"], ["Fuori", "la storia della tostatrice: interessa solo a noi"]],
      text: "Macinare il caffè al momento non è un vezzo da intenditori. È importante sottolineare che l’aria rappresenta un fattore cruciale.",
    },
    cover: { name: "articoli/copertina.png", alt: "Una tazza di caffè e un macinino, disegnati con una linea sola" },
    review: {
      name: "articoli/macinatura.reviewed.md",
      lines: [
        ["Macinare il caffè al momento non è un vezzo da intenditori. ", { out: "È importante sottolineare che l’aria rappresenta un fattore cruciale." }, " ", { in: "L’aria comincia a portarsi via l’aroma appena il chicco si apre." }],
        [{ out: "In conclusione, il" }, " ", { in: "Il" }, " macinino giusto costa ", { code: "{{prezzo}}" }, ": ", { out: "scopri di più nella" }, " ", { in: "come sceglierlo è nella" }, " ", { code: "[guida](/guida/macinini)" }, "."],
      ] as readonly (readonly Piece[])[],
    },
    /** The translation of the sample: into English here, into Italian on the English page. */
    translation: {
      name: "articoli/macinatura.en.md",
      lang: "en",
      lines: [
        ["Grinding coffee just before you brew it is no connoisseur’s whim. Air starts carrying the aroma away the moment the bean breaks open."],
        ["The right grinder costs ", { code: "{{prezzo}}" }, ": how to choose one is in the ", { code: "[guide](/guida/macinini)" }, "."],
      ] as readonly (readonly Piece[])[],
    },
  },
  retro: {
    session: "Questa sessione",
    straight: "La prossima sessione passa dritta.",
    stumbles: "La prossima sessione inciampa ancora qui.",
    reply: "La risposta",
    incidents: [
      { id: "A1", what: "Lancia i test con npm tre volte: il progetto usa pnpm.", file: "CLAUDE.md:14", before: "Esegui i test con `npm test`.", after: "Esegui i test con `pnpm test`." },
      { id: "A2", what: "Crea il componente nella cartella sbagliata, poi lo sposta.", file: ".claude/skills/ui/SKILL.md:9", before: "Crea il file in `src/ui/`.", after: "Crea il file in `src/components/`." },
      { id: "B1", what: "Due regole sui commit si contraddicono: si ferma a chiedere quale vale.", file: "~/.claude/CLAUDE.md:31", advice: "È un file personale, fuori dal progetto: `kaizen` consiglia che cosa cambiare, ma non lo tocca." },
    ] as readonly Incident[],
    answers: {
      ok: "Non basta. Nessun file cambia, e `kaizen` chiede quali ID applicare.",
      one: "Una riga corretta in `CLAUDE.md`. A2 resta com’era, e non c’è nessun commit.",
      both: "Due righe corrette, nient’altro. Nessun commit: si guarda la differenza e si decide.",
    } as Record<Answer, string>,
  },
  voice: {
    label: "I passaggi",
    steps: ["Prima e-mail", "Seconda e-mail", "L’approvazione", "La bozza dopo"],
    author: "Come scrive l’autore",
    draft: "La bozza",
    /** On the drawing: the two habits. */
    marks: ["Attacco", "Chiusura"] as readonly string[],
    profile: "languages/it.md",
    traits: ["Niente frasi di cortesia in apertura", "In chiusura, che cosa fare ed entro quando"],
    states: ["vista in 1 testo", "vista in 2 testi", "regola", "regola"],
    notices: [
      "Profilo di voce: registrate 2 osservazioni — global › languages/it.md (nuove).",
      "Profilo di voce: registrate 2 osservazioni — global › languages/it.md (+1 testo ciascuna).",
      "Applico 1 e 2: da ora sono regole del profilo.",
      "Nessuna correzione, niente da registrare.",
    ],
    mails: [
      { name: "A Marta · la consegna", lines: [["Ciao Marta,"], [{ out: "spero che questa e-mail ti trovi bene. Ti scrivo per informarti che" }, " la consegna passa a martedì."], [{ out: "Resto a disposizione per qualsiasi chiarimento." }, " ", { in: "Se martedì non va, dimmelo entro venerdì." }]] },
      { name: "A Paolo · la fattura", lines: [["Ciao Paolo,"], [{ out: "mi auguro che la settimana sia iniziata al meglio. Con la presente ti segnalo che" }, " ", { in: "nella" }, " fattura di novembre ", { in: "manca" }, " ", { out: "risulta mancante" }, " il numero d’ordine."], [{ out: "Ti ringrazio anticipatamente per la collaborazione." }, " ", { in: "Me la rimandi entro giovedì?" }]] },
      { name: "Manutenzione del profilo · 2 proposte", lines: [["1. Entrare subito nel merito, senza frasi di cortesia. Visto in 2 testi: a Marta, a Paolo."], ["2. Chiudere con che cosa fare ed entro quando. Visto in 2 testi: a Marta, a Paolo."]], reply: "1, 2" },
      { name: "Ad Anna · il corso", lines: [["Ciao Anna,"], ["il corso di sabato comincia alle 10, non alle 9."], ["Se non riesci a venire, avvisami entro giovedì."]] },
    ] as readonly Mail[],
  },
  elsewhere: {
    title: "Con un altro agente, una skill alla volta",
    lead: "Una skill è una cartella di file Markdown e piccoli script, da leggere prima di installarla. La maggior parte funziona anche fuori da Claude Code.",
    /** {alone} and {all} are counted from the repository. */
    says: {
      bogoskills: "{alone} skill su {all}, da scegliere in un elenco. Restano fuori la guida all’inizio della sessione, i revisori e le quattro skill che creano e controllano skill.",
      bogostudio: "Tutte e cinque le skill, senza perdere niente.",
      kaizen: "La skill. Restano fuori la proposta a fine sessione e il revisore.",
      "personal-voice": "Solo come plugin per Claude Code: le skill condividono il profilo e le impostazioni.",
    } as Record<PluginId, string>,
    install: "Guida all’installazione",
    workflows: "Più skill per uno stesso lavoro",
    needs: "Licenza MIT. Il comando `skills` richiede Node.js 22.20 o successivo.",
  },
};
export type ModsText = typeof TEXT;
