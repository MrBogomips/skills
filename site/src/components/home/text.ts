// The words of the home page, in both languages. File names, commands, verdicts and outcomes stay as the skills write them.
// The samples are the ones the skills carry in their own SKILL.md and references: the queue of maieutic, bug 22 of handoff,
// the login redirect of done.
import type { FanLoad, PanelId } from "./fan";
import type { PlaceId } from "./day";
import type { Fact, Verdict } from "./verdict";

export type Lang = "en" | "it";

interface Named {
  readonly name: string;
  /** The skill the sentence opens with, if any. */
  readonly skill?: string;
  readonly says: string;
}
interface Place {
  readonly id: PlaceId;
  readonly name: string;
  readonly skill: string;
  readonly astray: string;
  readonly straight: string;
  /** What the skill leaves behind. */
  readonly leaves: string;
}
/** An answer, and the two lines it writes in the log. */
interface Answer {
  readonly text: string;
  readonly decided: string;
  readonly discarded: string;
}
interface Question {
  readonly name: string;
  readonly asks: string;
  /** Why the first answer is the recommended one, and the strongest case against it. */
  readonly why: string;
  readonly against: string;
  readonly answers: readonly [recommended: Answer, other: Answer];
}
/** A plugin of the pair: every skill it ships stands in one of the groups, or the build fails. */
interface Trade {
  readonly trade: string;
  readonly says: string;
  readonly groups: readonly { readonly name: string; readonly skills: readonly string[] }[];
  readonly besides: string;
  readonly more: string;
}
export interface Panel {
  readonly name: string;
  readonly load: FanLoad;
  readonly body: string;
  readonly says: string;
}

export interface HomeText {
  readonly opening: {
    title: string; lead: string; install: string; claude: string; others: string;
    places: readonly Place[];
    allOn: string; allOff: string; hint: string; pause: string; play: string;
  };
  readonly method: { title: string; text: string; folder: string; files: string; facts: readonly Named[]; guide: string };
  readonly pair: { title: string; text: string; plugins: Record<"bogoskills" | "bogostudio", Trade> };
  readonly round: {
    title: string; text: string; hint: string; recommended: string; hard: string; against: string;
    questions: readonly Question[];
    decided: string; discarded: string; file: string; log: string; more: string; shape: string;
  };
  readonly relay: {
    title: string; text: string; who: string;
    takers: readonly Named[];
    unpushed: string;
    panels: Record<PanelId, Panel>;
    facts: readonly Named[]; pause: string; handoff: string;
  };
  readonly verdict: {
    title: string; text: string; finds: string; report: string;
    facts: Record<Fact, { name: string; values: Record<string, string> }>;
    outcomes: Record<Verdict, string>;
    conditions: string; actions: string;
    /** The lines of the report, by the wordings of verdict.ts. */
    lines: Record<string, Record<string, string>>;
    more: string;
  };
  readonly sequences: { title: string; text: string; pick: string; alone: string; all: string };
  readonly gate: {
    title: string; text: string; idea: string; trial: string; dropped: string; written: string;
    proofs: readonly { figure: string; says: string; skill: string; plugin?: string }[];
    facts: readonly Named[]; record: string;
  };
  readonly start: {
    title: string; text: string; any: string; anySays: string; claude: string; claudeSays: string;
    plugins: string; pluginSays: Record<"bogostudio" | "kaizen" | "personal-voice", string>;
    guide: string; all: string; needs: string;
  };
}

const RELAY_HEAD = "https://github.com/acme/invoice-parser";
const BRANCH = "fix/bug22-date-format";

const en: HomeText = {
  opening: {
    title: "From the idea to “done”, without the detours",
    lead: "bogoskills gives a coding agent a way of working: the design, the plan, the work, the close, with your yes where it counts. A second plugin, bogostudio, is for texts, research and images.",
    install: "Install",
    claude: "In Claude Code, two lines:",
    others: "Another agent, or one skill at a time",
    places: [
      { id: "design", name: "The design", skill: "solution-shaping", astray: "The agent builds what it has understood. The wrong turn comes out halfway, and the road is walked twice.", straight: "The solution is worked out with you, from its objectives down. Other ways are compared, and nothing is decided that you have not answered.", leaves: "overview.md" },
      { id: "plan", name: "The plan", skill: "work-plan", astray: "Every page is in detail, and the doubt that could sink the work comes up last. Then it is round again.", straight: "About a page: the uncertain part first, then increments you can use one by one, each task with its proof. It waits for your yes.", leaves: "plan.md" },
      { id: "work", name: "The work", skill: "work-execution", astray: "The session breaks off. The next one does not know what was finished, and starts again from further back.", straight: "Each task closes with a commit and a proof, each increment with an independent review. A new session goes on from the record.", leaves: "progress.md" },
      { id: "done", name: "The “done”", skill: "done", astray: "The agent says it has finished, but the pull request is still a draft.", straight: "Each criterion is checked with a command or a file. What is missing is named. What lasts goes into the documentation, and the finished work into the archive.", leaves: "DONE, closable" },
    ],
    allOn: "Switch all on",
    allOff: "Switch all off",
    hint: "The dot is the session. Switch a skill on, and it takes the shorter road.",
    pause: "Pause the scene",
    play: "Resume the scene",
  },
  method: {
    title: "One folder, two approvals",
    text: "Small, clear work is simply done. The rest gets a folder that any session can pick up. You approve the design and the plan; from there the agent goes on to the end, and stops mainly for what cannot be undone, leaves the project or changes a decision of yours.",
    folder: "The folder of a piece of work",
    files: "changes/bag-labels/\n  status.md           where it stands\n  overview.md         the design\n  decisions.md        decided, discarded\n  research-scales.md  facts, with sources\n  trial-printer.md    a doubt, tried\n  plan.md             the increments\n  progress.md         done, with proof\n\nat the close\n  what lasts     ->   docs/\n  the folder     ->   changes/archive/",
    facts: [
      { name: "What nobody here knows yet", skill: "domain-research", says: "answers the questions the design raises, from the authors’ own sources first. Every fact says where it comes from." },
      { name: "A doubt that could sink it", skill: "feasibility-trial", says: "tries it with throwaway code, against a threshold written before the first run." },
      { name: "Something fails", skill: "root-cause", says: "finds the cause before any fix, then looks for the same cause elsewhere." },
      { name: "The work is over", skill: "done", says: "brings what lasts from changes/ into docs/, then archives the folder, after your yes." },
      { name: "A new session", skill: "method-guide", says: "opens each session with the open work and the skill to start from, where the plugin is installed." },
      { name: "The project has its own way", says: "With OpenSpec, Spec Kit or a method of the project’s own, that one leads." },
    ],
    guide: "All about method-guide",
  },
  pair: {
    title: "Two plugins, two trades",
    text: "One is for building things with your agent, the other for what people will read and see. Each installs on its own, and neither needs the other.",
    plugins: {
      bogoskills: {
        trade: "The work",
        says: "How a piece of work goes from the idea to the archive, and what keeps a session in order.",
        groups: [
          { name: "The method", skills: ["domain-research", "solution-shaping", "feasibility-trial", "work-plan", "work-execution", "root-cause", "done", "method-guide"] },
          { name: "Sessions and decisions", skills: ["maieutic", "pause", "handoff", "pr-status", "tldr"] },
          { name: "Instructions and skills", skills: ["optimize-agents-md", "skill-new", "skill-check", "skill-audit", "skill-readme"] },
        ],
        besides: "Your agent does the work. The plugin adds a guide at the start of each session and four read-only reviewers.",
        more: "All of bogoskills",
      },
      bogostudio: {
        trade: "Texts, research, images",
        says: "A piece written with you, then revised, translated and illustrated, and web research with every fact checked against its page.",
        groups: [
          { name: "Texts", skills: ["ghost-writer", "editorial-review", "gemini-translate"] },
          { name: "Research", skills: ["gemini-web-research"] },
          { name: "Images", skills: ["image-gen"] },
        ],
        besides: "Mostly other models do the work, through an agent CLI on your machine or the Gemini API.",
        more: "All of bogostudio",
      },
    },
  },
  round: {
    title: "The hard questions come before the code",
    text: "maieutic reads the plan and the decisions on record, looks up the facts it can find, and asks only what is left: at most five questions a round, starting with the ones that cost most to get wrong.",
    hint: "Answer, and the line goes that way. In hard mode, each recommendation also gets the strongest case against it.",
    recommended: "Recommended",
    hard: "Hard mode",
    against: "Against",
    questions: [
      {
        name: "Q1. Queue technology", asks: "The plan adds RabbitMQ. Where do the jobs go?", why: "it adds no new service to run", against: "Under load the workers would poll the same database that takes the orders.",
        answers: [
          { text: "A jobs table in the existing PostgreSQL", decided: "**Q1 Queue**: a jobs table in PostgreSQL. No new service to run for a team of three.", discarded: "**Q1 RabbitMQ**: one more system to back up and watch, for a load PostgreSQL handles." },
          { text: "RabbitMQ, as planned", decided: "**Q1 Queue**: RabbitMQ, as planned. The team already runs it for the warehouse.", discarded: "**Q1 Jobs table**: polling would weigh on the orders database." },
        ],
      },
      {
        name: "Q2. Rollout", asks: "How do the new notifications go live?", why: "a fault reaches one tenant, not all", against: "Two behaviours in production at once, and a flag that nobody remembers to remove.",
        answers: [
          { text: "Behind a flag, tenant by tenant", decided: "**Q2 Rollout**: behind a flag, tenant by tenant. A fault reaches one tenant, not all.", discarded: "**Q2 One release**: nothing to switch off if it goes wrong." },
          { text: "For everyone, in one release", decided: "**Q2 Rollout**: in one release. Four tenants, all in touch with the team.", discarded: "**Q2 Flag**: one more path to test, then to remove." },
        ],
      },
      {
        name: "Q3. Synchronous path", asks: "When does the old path go away?", why: "it is the fallback if the worker stalls", against: "For a month every fix is made twice, and nobody is in a hurry to finish.",
        answers: [
          { text: "After a month without faults", decided: "**Q3 Synchronous path**: kept for a month. It is the fallback if the worker stalls.", discarded: "**Q3 Remove it at once**: no fallback if the worker stalls." },
          { text: "At once, with the release", decided: "**Q3 Synchronous path**: removed at once. Two paths mean every fix is made twice.", discarded: "**Q3 Keep it for a month**: old code to maintain while the new one settles." },
        ],
      },
    ],
    decided: "Decided",
    discarded: "Discarded",
    file: "Written after each round to",
    log: "queue-decisions.md",
    more: "All about maieutic",
    shape: "No plan yet? solution-shaping works one out, from the objectives down",
  },
  relay: {
    title: "Whoever goes on knows where it stopped",
    text: "Coming back after lunch is one thing, passing the work to a colleague another. pause keeps the same session; handoff writes the prompt for someone else, and first checks what they can reach.",
    who: "Who goes on?",
    takers: [
      { name: "You, after lunch", says: "same session" },
      { name: "Another session", says: "same machine" },
      { name: "A colleague", says: "another computer" },
      { name: "A cloud agent", says: "only pasted text" },
    ],
    unpushed: "Some changes were never pushed",
    panels: {
      "self-pushed": { name: "pause-checkpoint.md", load: "stop", body: `paused at: 2026-12-24 12:40\ngoal: bug 22, day-first dates\nnext: the test for two-digit years\nstopped: the test watcher\ngit: ${BRANCH} · 6ca41db · clean`, says: "Nothing runs in the meantime. On “resume” the skill compares the repository with these notes, says what changed and goes on from the next step." },
      "self-loose": { name: "pause-checkpoint.md", load: "stop", body: `paused at: 2026-12-24 12:40\ngoal: bug 22, day-first dates\nnext: the test for two-digit years\nstopped: the test watcher\ngit: ${BRANCH} · 6ca41db\n     M invoice_parser/dates.py`, says: "The changes stay where they are: no commit, no stash. The checkpoint only notes that they exist." },
      "session-pushed": { name: "a prompt, in the clipboard", load: "prompt", body: "# Handoff: fix bug 22, day-first dates\n\n## References\n/Users/ada/invoice-parser/invoice_parser/dates.py", says: "On the same machine absolute paths are enough: the new session opens the files where they are." },
      "session-loose": { name: "a prompt, in the clipboard", load: "prompt", body: "# Handoff: fix bug 22, day-first dates\n\n## State\nIn progress, not committed:\n/Users/ada/invoice-parser/invoice_parser/dates.py", says: "Nothing has to travel, not even the unpushed changes: the new session finds them in the same folder." },
      "colleague-pushed": { name: "a prompt, in the clipboard", load: "prompt", body: `# Handoff: fix bug 22, day-first dates\n${RELAY_HEAD}\nbranch ${BRANCH} · base 6ca41db\n\n## References\ninvoice_parser/dates.py`, says: "Everything is on the remote, so its address, the branch and the commit are enough. No path of this computer is in there." },
      "colleague-loose": { name: "bug22-date-format-handoff.zip", load: "full", body: `HANDOFF.md\nchanges.patch\n\n# from HANDOFF.md\ngit fetch origin\ngit switch -c ${BRANCH} 6ca41db\ngit apply changes.patch`, says: "The colleague cannot reach those changes, so they go along as a patch, with the commands that apply it." },
      "cloud-pushed": { name: "a prompt, in the clipboard", load: "prompt", body: `# Handoff: fix bug 22, day-first dates\n${RELAY_HEAD}\nbranch ${BRANCH} · base 6ca41db\n\n## First step\nWrite the two-digit-year test.`, says: "The agent clones the repository: address, branch and commit tell it where to start." },
      "cloud-loose": { name: "a prompt, in the clipboard", load: "full", body: "## State\nApply this diff on 6ca41db:\n\n--- a/invoice_parser/dates.py\n+++ b/invoice_parser/dates.py\n-    \"%m/%d/%Y\",\n+    \"%d/%m/%Y\",", says: "There is no way to attach a file, so the diff goes inside the prompt." },
    },
    facts: [
      { name: "Secrets are caught first", says: "Before anything leaves the machine handoff looks for keys, personal data and confidential documents, and asks what to do with each." },
      { name: "The repository is left alone", says: "No commit and no stash. handoff offers to push the commits that are missing, and does it only after a yes." },
      { name: "One topic, not the whole chat", says: "The prompt carries what serves the topic, every fact checked against the files and git." },
    ],
    pause: "All about pause",
    handoff: "All about handoff",
  },
  verdict: {
    title: "“Done”, with the evidence beside it",
    text: "done checks the session against the repository’s DoD.md or the project’s instructions, or against generic criteria when there are none. Then it tidies up, as far as the verdict allows, and offers to archive the folder of a finished piece of work.",
    finds: "What it finds",
    report: "What it answers, in short",
    facts: {
      question: { name: "Question for you", values: { none: "None", open: "One open" } },
      tests: { name: "Tests", values: { pass: "Pass", fail: "Fail" } },
      pr: { name: "Pull request", values: { draft: "Draft", review: "In review", merged: "Merged" } },
      scratch: { name: "Temporary file", values: { none: "None", left: "debug.log" } },
    },
    outcomes: {
      blocked: "Something is in the way. Nothing is cleaned up, and every ❌ says what to do next.",
      done: "The work is finished, but the review can still send it back.",
      closable: "Nothing can come back. The branch is gone, and the session can be closed.",
    },
    conditions: "Conditions",
    actions: "Actions",
    lines: {
      goal: { met: "✅ Goal: fix the login redirect (session) — src/auth/redirect.ts" },
      question: { none: "✅ No question waiting (session) — none", open: "❌ No question waiting (session) — “keep the old /login alias?” → answer it" },
      tests: { pass: "✅ Tests pass (DoD.md) — `npm test` exit 0", fail: "❌ Tests pass (DoD.md) — `npm test` exit 1 → fix the failing test" },
      pr: { draft: "❌ Pull request ready or merged (DoD.md) — #23 is a draft → mark it ready", review: "✅ Pull request ready or merged (DoD.md) — #23 open, pr_ready: yes", merged: "✅ Pull request ready or merged (DoD.md) — #23 MERGED" },
      scratch: { none: "✅ No temporary file left (default) — untracked: 0", deleted: "✅ No temporary file left (default) — debug.log, deleted below", kept: "❌ No temporary file left (default) — debug.log → no blocker, deleted once the rest passes" },
      stopped: { 1: "None: the gate stopped the treatments (1 failed)", 2: "None: the gate stopped the treatments (2 failed)", 3: "None: the gate stopped the treatments (3 failed)", 4: "None: the gate stopped the treatments (4 failed)" },
      files: { none: "Temporary files: SKIPPED — none", left: "Temporary files: OK — debug.log deleted" },
      merge: { review: "Merge pull request: SKIPPED — awaiting review", merged: "Merge pull request: SKIPPED — already merged" },
      branch: { review: "Close branch fix/login: SKIPPED — not merged yet", merged: "Close branch fix/login: OK — main pulled, local and remote deleted" },
      banner: { 1: "⛔ WORK NOT FINISHED — 1 blocker", 2: "⛔ WORK NOT FINISHED — 2 blockers", 3: "⛔ WORK NOT FINISHED — 3 blockers", done: "🟡 WORK FINISHED — pending: review of #23", closable: "✅ WORK FINISHED" },
    },
    more: "All about done",
  },
  sequences: {
    title: "One skill leads to the next",
    text: "A solution to build, an article to publish, a session to close: some jobs call for several skills in a row. Every step is optional.",
    pick: "What is there to do?",
    alone: "And some for any moment",
    all: "All of bogoskills",
  },
  gate: {
    title: "What the agent already does well needs no skill",
    text: "A new skill starts from a trial. Its task goes to fresh agents without it: if they manage, the idea is dropped. If they fail, the way they fail says what the skill has to fix. The author’s own procedures, such as work-plan and work-execution, come from practice instead.",
    idea: "an idea",
    trial: "the trial, without the skill",
    dropped: "the agent manages: dropped",
    written: "it fails: the skill is written",
    proofs: [
      { figure: "6 of 6", says: "runs without the skill wrote an article or a story straight away, choosing readers and length by themselves. These are settled first with", skill: "ghost-writer", plugin: "bogostudio" },
      { figure: "16 of 18", says: "design sessions kept every round of questions to one level, without mixing the big picture and the details; it was 4 of 6 with a short instruction instead. They used", skill: "solution-shaping" },
    ],
    facts: [
      { name: "Changes wait for a yes", says: "Skills that touch instruction files or other skills show each change first, and apply only the approved ones." },
      { name: "Checks are scripts", says: "A quote is looked for in the page it comes from. Code, links and placeholders are compared before and after a translation." },
      { name: "Nobody’s setup is assumed", says: "A skill is a folder of Markdown and small scripts, to read before installing. What it needs, it looks for when it runs." },
    ],
    record: "The outcome recorded for each skill, trials still to run included",
  },
  start: {
    title: "Two lines, and the next session knows the way",
    text: "In Claude Code, install the plugin. In another agent the skills come one by one, or all together, without what only a plugin can add.",
    any: "In another agent, or one skill at a time",
    anySays: "The first command lets you choose skills and agents from a list, the second installs done alone. What stays out: the guide at the start of a session, the reviewers, and the four skills that create and check skills.",
    claude: "In Claude Code, the plugin",
    claudeSays: "The first line adds the marketplace, once for all the plugins. The second installs bogoskills whole: skills, guide and reviewers.",
    plugins: "Three more plugins, for Claude Code",
    pluginSays: {
      "bogostudio": "Writes a piece with you, has it revised and translated, researches the web and draws, mostly through other models.",
      "kaizen": "Goes back over a session, finds the instruction behind each mistake and corrects only what you name.",
      "personal-voice": "Learns from your corrections how you write, then drafts messages and documents that way.",
    },
    guide: "Installation guide",
    all: "Browse bogoskills",
    needs: "MIT licence. The skills command needs Node.js 22.20 or later.",
  },
};

const it: HomeText = {
  opening: {
    title: "Dall’idea al «fatto», senza giri a vuoto",
    lead: "bogoskills dà all’agente un metodo di lavoro: progetto, piano, esecuzione, chiusura, con un sì di chi decide nei punti che contano. Un secondo plugin, bogostudio, si occupa di testi, ricerche e immagini.",
    install: "Installa",
    claude: "In Claude Code, due righe:",
    others: "Un altro agente, o una skill alla volta",
    places: [
      { id: "design", name: "Il progetto", skill: "solution-shaping", astray: "L’agente costruisce quello che ha capito. L’errore viene fuori a metà strada, e un pezzo di lavoro è da rifare.", straight: "La soluzione si definisce insieme, a partire dagli obiettivi. Si confrontano più strade, e nessuna scelta passa senza una risposta.", leaves: "overview.md" },
      { id: "plan", name: "Il piano", skill: "work-plan", astray: "Ogni pagina è piena di dettagli, e il dubbio che può far saltare tutto viene fuori per ultimo. E si ricomincia il giro.", straight: "Circa una pagina: prima la parte incerta, poi incrementi utilizzabili uno per uno, ogni attività con la sua prova. Per partire aspetta un sì.", leaves: "plan.md" },
      { id: "work", name: "L’esecuzione", skill: "work-execution", astray: "La sessione si interrompe. Quella dopo non sa che cosa era finito e riparte da più indietro.", straight: "Ogni attività si chiude con un commit e una prova, ogni incremento con una revisione indipendente. Una nuova sessione riprende dal registro.", leaves: "progress.md" },
      { id: "done", name: "Il «fatto»", skill: "done", astray: "L’agente dice di aver finito, ma la pull request è ancora una bozza.", straight: "Ogni criterio si verifica con un comando o un file. Il report dice che cosa manca. Ciò che resta valido va nella documentazione, il lavoro finito in archivio.", leaves: "DONE, closable" },
    ],
    allOn: "Attiva tutte",
    allOff: "Disattiva tutte",
    hint: "Il punto rappresenta la sessione. Attivando una skill, prende la strada più corta.",
    pause: "Ferma la scena",
    play: "Riprendi la scena",
  },
  method: {
    title: "Una cartella, due approvazioni",
    text: "Un lavoro piccolo e chiaro si fa e basta. Gli altri hanno una cartella da cui qualsiasi sessione può ripartire. Si approvano il progetto e il piano; da lì l’agente va avanti fino in fondo e si ferma soprattutto per ciò che non si può annullare, ha effetti all’esterno o cambia una decisione già approvata.",
    folder: "La cartella di lavoro",
    files: "changes/etichette-sacchetti/\n  status.md           a che punto è\n  overview.md         il progetto\n  decisions.md        deciso, scartato\n  research-bilance.md i fatti, con le fonti\n  trial-stampante.md  un dubbio, provato\n  plan.md             gli incrementi\n  progress.md         fatto, con la prova\n\nalla chiusura\n  ciò che resta  ->   docs/\n  la cartella    ->   changes/archive/",
    facts: [
      { name: "Quello che ancora non si sa", skill: "domain-research", says: "risponde alle domande che nascono dal progetto, partendo dalle fonti originali. Di ogni fatto riporta la provenienza." },
      { name: "Un dubbio che può far saltare tutto", skill: "feasibility-trial", says: "lo mette alla prova con codice usa e getta e una soglia scritta prima di cominciare." },
      { name: "Qualcosa non funziona", skill: "root-cause", says: "trova la causa prima di correggere, poi cerca la stessa causa altrove." },
      { name: "Il lavoro è finito", skill: "done", says: "porta ciò che resta valido da changes/ a docs/, poi archivia la cartella, dopo un sì." },
      { name: "Una nuova sessione", skill: "method-guide", says: "apre ogni sessione con i lavori aperti e la skill da cui partire, dove è installato il plugin." },
      { name: "Il repository ha già un suo metodo", says: "Con OpenSpec, Spec Kit o un altro metodo già in uso, comanda quello." },
    ],
    guide: "Tutto su method-guide",
  },
  pair: {
    title: "Due plugin, due mestieri",
    text: "Uno serve a costruire insieme all’agente, l’altro a preparare ciò che altri leggeranno e guarderanno. Si installano separatamente, e nessuno dei due ha bisogno dell’altro.",
    plugins: {
      bogoskills: {
        trade: "Il lavoro",
        says: "Come si porta un lavoro dall’idea all’archivio e che cosa tiene in ordine una sessione.",
        groups: [
          { name: "Il metodo", skills: ["domain-research", "solution-shaping", "feasibility-trial", "work-plan", "work-execution", "root-cause", "done", "method-guide"] },
          { name: "Sessioni e decisioni", skills: ["maieutic", "pause", "handoff", "pr-status", "tldr"] },
          { name: "Istruzioni e skill", skills: ["optimize-agents-md", "skill-new", "skill-check", "skill-audit", "skill-readme"] },
        ],
        besides: "A lavorare è l’agente di sempre. Il plugin aggiunge una guida all’inizio di ogni sessione e quattro revisori in sola lettura.",
        more: "Tutto bogoskills",
      },
      bogostudio: {
        trade: "Testi, ricerche, immagini",
        says: "Un testo scritto insieme all’autore, poi rivisto, tradotto e illustrato, e ricerche sul web con ogni fatto verificato sulla pagina di origine.",
        groups: [
          { name: "Testi", skills: ["ghost-writer", "editorial-review", "gemini-translate"] },
          { name: "Ricerche", skills: ["gemini-web-research"] },
          { name: "Immagini", skills: ["image-gen"] },
        ],
        besides: "A lavorare sono per lo più altri modelli, tramite la CLI di un agente già installata o l’API di Gemini.",
        more: "Tutto bogostudio",
      },
    },
  },
  round: {
    title: "Le domande scomode, prima del codice",
    text: "maieutic legge il piano e le decisioni già prese, cerca da sé ciò che può verificare e chiede solo il resto: al massimo cinque domande per volta, a partire da quelle in cui un errore costa di più.",
    hint: "A ogni risposta la linea cambia strada. In modalità hard ogni consiglio è seguito dall’argomento più forte contro quella scelta.",
    recommended: "Consigliata",
    hard: "Modalità hard",
    against: "Contro",
    questions: [
      {
        name: "Q1. Tecnologia della coda", asks: "Il piano introduce RabbitMQ. Dove vanno i job?", why: "non aggiunge servizi da gestire", against: "Sotto carico i worker interrogherebbero lo stesso database che riceve gli ordini.",
        answers: [
          { text: "In una tabella del PostgreSQL già in uso", decided: "**Q1 Coda**: una tabella dei job in PostgreSQL. Nessun nuovo servizio da gestire, per un team di tre persone.", discarded: "**Q1 RabbitMQ**: un altro sistema di cui gestire backup e monitoraggio, per un carico che PostgreSQL regge." },
          { text: "In RabbitMQ, come da piano", decided: "**Q1 Coda**: RabbitMQ, come da piano. Il team lo usa già per il magazzino.", discarded: "**Q1 Tabella dei job**: il polling peserebbe sul database degli ordini." },
        ],
      },
      {
        name: "Q2. Rilascio", asks: "Come vanno in produzione le nuove notifiche?", why: "un guasto colpisce un cliente, non tutti", against: "Due comportamenti in produzione nello stesso momento, e un flag che nessuno si ricorda di togliere.",
        answers: [
          { text: "Dietro un flag, un cliente per volta", decided: "**Q2 Rilascio**: dietro un flag, un cliente per volta. Un guasto ne colpisce uno, non tutti.", discarded: "**Q2 Rilascio unico**: niente da spegnere se qualcosa va storto." },
          { text: "Per tutti, in un solo rilascio", decided: "**Q2 Rilascio**: in una volta sola. I clienti sono quattro, tutti in contatto con il team.", discarded: "**Q2 Flag**: un percorso in più da testare e poi togliere." },
        ],
      },
      {
        name: "Q3. Percorso sincrono", asks: "Quando si toglie il vecchio percorso?", why: "è il fallback se il worker si blocca", against: "Per un mese ogni correzione va fatta due volte, e nessuno ha fretta di finire.",
        answers: [
          { text: "Dopo un mese senza guasti", decided: "**Q3 Percorso sincrono**: resta per un mese. È il fallback se il worker si blocca.", discarded: "**Q3 Rimozione immediata**: nessun fallback se il worker si blocca." },
          { text: "Subito, con il rilascio", decided: "**Q3 Percorso sincrono**: rimosso subito. Con due percorsi ogni correzione va fatta due volte.", discarded: "**Q3 Un mese di convivenza**: vecchio codice da mantenere mentre il nuovo si assesta." },
        ],
      },
    ],
    decided: "Deciso",
    discarded: "Scartato",
    file: "Scritto dopo ogni giro di domande in",
    log: "coda-decisions.md",
    more: "Tutto su maieutic",
    shape: "Il piano ancora non c’è? solution-shaping lo costruisce partendo dagli obiettivi",
  },
  relay: {
    title: "Chi continua sa dove si era rimasti",
    text: "Riprendere dopo pranzo è una cosa, passare il lavoro a un collega un’altra. pause conserva la stessa sessione; handoff prepara il prompt per qualcun altro, dopo aver controllato a che cosa può accedere.",
    who: "Chi continua?",
    takers: [
      { name: "La stessa persona", says: "stessa sessione" },
      { name: "Un’altra sessione", says: "stesso computer" },
      { name: "Un collega", says: "un altro computer" },
      { name: "Un agente in cloud", says: "solo testo incollato" },
    ],
    unpushed: "Ci sono modifiche non ancora sul remoto",
    panels: {
      "self-pushed": { name: "pause-checkpoint.md", load: "stop", body: `in pausa dal: 24/12/2026 12:40\nobiettivo: bug 22, date con il giorno per primo\nprossimo passo: test sugli anni a due cifre\nfermato: il watcher dei test\ngit: ${BRANCH} · 6ca41db · pulito`, says: "Nel frattempo non gira niente. Al «riprendi» la skill confronta il repository con il checkpoint, segnala che cosa è cambiato e prosegue dal passo successivo." },
      "self-loose": { name: "pause-checkpoint.md", load: "stop", body: `in pausa dal: 24/12/2026 12:40\nobiettivo: bug 22, date con il giorno per primo\nprossimo passo: test sugli anni a due cifre\nfermato: il watcher dei test\ngit: ${BRANCH} · 6ca41db\n     M invoice_parser/dates.py`, says: "Le modifiche restano dove sono, senza commit né stash. Il checkpoint annota soltanto che esistono." },
      "session-pushed": { name: "un prompt, negli appunti", load: "prompt", body: "# Handoff: bug 22, date con il giorno per primo\n\n## Riferimenti\n/Users/ada/invoice-parser/invoice_parser/dates.py", says: "Sullo stesso computer bastano i percorsi assoluti: la nuova sessione apre i file dove si trovano." },
      "session-loose": { name: "un prompt, negli appunti", load: "prompt", body: "# Handoff: bug 22, date con il giorno per primo\n\n## Stato\nIn corso, senza commit:\n/Users/ada/invoice-parser/invoice_parser/dates.py", says: "Non deve viaggiare niente, nemmeno le modifiche in sospeso: la nuova sessione le trova nella stessa cartella." },
      "colleague-pushed": { name: "un prompt, negli appunti", load: "prompt", body: `# Handoff: bug 22, date con il giorno per primo\n${RELAY_HEAD}\nbranch ${BRANCH} · base 6ca41db\n\n## Riferimenti\ninvoice_parser/dates.py`, says: "È già tutto sul remoto: bastano l’indirizzo, il branch e il commit. Nel prompt non compare nessun percorso di questo computer." },
      "colleague-loose": { name: "bug22-date-format-handoff.zip", load: "full", body: `HANDOFF.md\nchanges.patch\n\n# da HANDOFF.md\ngit fetch origin\ngit switch -c ${BRANCH} 6ca41db\ngit apply changes.patch`, says: "Il collega non può vedere quelle modifiche, quindi partono insieme al prompt: una patch, con i comandi per applicarla." },
      "cloud-pushed": { name: "un prompt, negli appunti", load: "prompt", body: `# Handoff: bug 22, date con il giorno per primo\n${RELAY_HEAD}\nbranch ${BRANCH} · base 6ca41db\n\n## Primo passo\nScrivere il test sugli anni a due cifre.`, says: "L’agente clona il repository: indirizzo, branch e commit gli dicono da dove partire." },
      "cloud-loose": { name: "un prompt, negli appunti", load: "full", body: "## Stato\nApplicare questo diff su 6ca41db:\n\n--- a/invoice_parser/dates.py\n+++ b/invoice_parser/dates.py\n-    \"%m/%d/%Y\",\n+    \"%d/%m/%Y\",", says: "Qui non si possono allegare file, perciò il diff finisce dentro il prompt." },
    },
    facts: [
      { name: "Prima si cercano i segreti", says: "Se qualcosa deve lasciare il computer, handoff cerca chiavi, dati personali e documenti riservati, e chiede che cosa farne caso per caso." },
      { name: "Il repository non si tocca", says: "Né commit né stash. Per i commit ancora locali handoff propone il push, e lo esegue solo dopo un sì." },
      { name: "Un argomento, non tutta la chat", says: "Nel prompt entra ciò che serve a quell’argomento, e ogni dettaglio è verificato sui file e su git." },
    ],
    pause: "Tutto su pause",
    handoff: "Tutto su handoff",
  },
  verdict: {
    title: "«Fatto», prove alla mano",
    text: "done confronta la sessione con il DoD.md del repository o le istruzioni del progetto, oppure con criteri generici se mancano. Poi mette in ordine nei limiti del verdetto e propone di archiviare la cartella di un lavoro finito.",
    finds: "Che cosa trova",
    report: "Che cosa risponde, in breve",
    facts: {
      question: { name: "Domande in sospeso", values: { none: "Nessuna", open: "Una" } },
      tests: { name: "Test", values: { pass: "Superati", fail: "Falliti" } },
      pr: { name: "Pull request", values: { draft: "Bozza", review: "In revisione", merged: "Unita" } },
      scratch: { name: "File temporanei", values: { none: "Nessuno", left: "debug.log" } },
    },
    outcomes: {
      blocked: "C’è un ostacolo. La pulizia non parte, e accanto a ogni ❌ è scritto che cosa fare.",
      done: "Il lavoro è finito, ma la revisione può ancora rimandarlo indietro.",
      closable: "Non può più tornare indietro niente. Il branch è stato eliminato e la sessione si può chiudere.",
    },
    conditions: "Condizioni",
    actions: "Azioni",
    lines: {
      goal: { met: "✅ Obiettivo: correggere il redirect del login (session) — src/auth/redirect.ts" },
      question: { none: "✅ Nessuna domanda in sospeso (session) — nessuna", open: "❌ Nessuna domanda in sospeso (session) — «teniamo il vecchio alias /login?» → rispondere" },
      tests: { pass: "✅ Test superati (DoD.md) — `npm test` exit 0", fail: "❌ Test superati (DoD.md) — `npm test` exit 1 → correggere il test fallito" },
      pr: { draft: "❌ Pull request pronta o unita (DoD.md) — la #23 è una bozza → segnarla come pronta", review: "✅ Pull request pronta o unita (DoD.md) — #23 aperta, pr_ready: yes", merged: "✅ Pull request pronta o unita (DoD.md) — #23 MERGED" },
      scratch: { none: "✅ Nessun file temporaneo (default) — untracked: 0", deleted: "✅ Nessun file temporaneo (default) — debug.log, eliminato qui sotto", kept: "❌ Nessun file temporaneo (default) — debug.log → non blocca, si elimina quando il resto è a posto" },
      stopped: { 1: "Nessuna: 1 controllo fallito, azioni bloccate", 2: "Nessuna: 2 controlli falliti, azioni bloccate", 3: "Nessuna: 3 controlli falliti, azioni bloccate", 4: "Nessuna: 4 controlli falliti, azioni bloccate" },
      files: { none: "File temporanei: SKIPPED — nessuno", left: "File temporanei: OK — debug.log eliminato" },
      merge: { review: "Merge della pull request: SKIPPED — in attesa di revisione", merged: "Merge della pull request: SKIPPED — già unita" },
      branch: { review: "Chiusura del branch fix/login: SKIPPED — non ancora unito", merged: "Chiusura del branch fix/login: OK — main aggiornato, branch locale e remoto eliminati" },
      banner: { 1: "⛔ LAVORO NON FINITO — 1 blocco", 2: "⛔ LAVORO NON FINITO — 2 blocchi", 3: "⛔ LAVORO NON FINITO — 3 blocchi", done: "🟡 LAVORO FINITO — in attesa: revisione della #23", closable: "✅ LAVORO FINITO" },
    },
    more: "Tutto su done",
  },
  sequences: {
    title: "Una skill tira l’altra",
    text: "Una soluzione da realizzare, un articolo da pubblicare, una sessione da chiudere: certi lavori richiedono più skill, una dopo l’altra. Nessun passaggio è obbligatorio.",
    pick: "Che cosa c’è da fare?",
    alone: "E alcune utili in ogni momento",
    all: "Tutto bogoskills",
  },
  gate: {
    title: "Se l’agente ci riesce già da solo, la skill non serve",
    text: "Una nuova skill parte da una prova. Il compito viene dato ad agenti nuovi, senza la skill: se se la cavano, l’idea si scarta. Se sbagliano, il modo in cui sbagliano dice che cosa deve correggere la skill. Le procedure proprie dell’autore, come work-plan e work-execution, nascono invece dalla pratica.",
    idea: "un’idea",
    trial: "la prova, senza la skill",
    dropped: "l’agente ci riesce: scartata",
    written: "sbaglia: la skill si scrive",
    proofs: [
      { figure: "6 su 6", says: "prove senza la skill hanno prodotto subito l’articolo o il racconto, scegliendo da sole lettori e lunghezza. Sono le cose da concordare per prime, con", skill: "ghost-writer", plugin: "bogostudio" },
      { figure: "16 su 18", says: "sessioni di progettazione hanno mantenuto ogni giro di domande su un solo livello, senza mescolare quadro generale e dettagli; con una breve istruzione al suo posto erano 4 su 6. È il lavoro di", skill: "solution-shaping" },
    ],
    facts: [
      { name: "Prima di cambiare, chiedono", says: "Le skill che intervengono su file di istruzioni o su altre skill mostrano ogni modifica e applicano solo quelle approvate." },
      { name: "I controlli li fanno gli script", says: "Una citazione viene cercata nella pagina da cui proviene. Codice, link e segnaposto si confrontano prima e dopo la traduzione." },
      { name: "Nessuna configurazione data per scontata", says: "Una skill è una cartella con file Markdown e piccoli script, da leggere prima di installarla. Quello che le serve lo cerca al momento dell’uso." },
    ],
    record: "L’esito registrato per ogni skill, comprese le prove ancora da fare",
  },
  start: {
    title: "Due righe, e la prossima sessione sa già la strada",
    text: "In Claude Code si installa il plugin. Con un altro agente le skill si prendono una per una, o tutte insieme, senza quello che solo un plugin può aggiungere.",
    any: "Con un altro agente, o una skill alla volta",
    anySays: "Il primo comando fa scegliere skill e agenti da un elenco, il secondo installa soltanto done. Restano fuori la guida all’inizio della sessione, i revisori e le quattro skill che creano e controllano skill.",
    claude: "In Claude Code, il plugin",
    claudeSays: "La prima riga aggiunge il marketplace, una volta sola per tutti i plugin. La seconda installa bogoskills per intero: skill, guida e revisori.",
    plugins: "Altri tre plugin, per Claude Code",
    pluginSays: {
      "bogostudio": "Scrive un testo insieme al suo autore, lo fa rivedere e tradurre, cerca sul web e disegna, per lo più con altri modelli.",
      "kaizen": "Ripercorre la sessione, risale all’istruzione dietro ogni errore e corregge solo ciò che viene indicato.",
      "personal-voice": "Impara dalle correzioni come scrive una persona, poi prepara messaggi e documenti con lo stesso stile.",
    },
    guide: "Guida all’installazione",
    all: "Sfoglia bogoskills",
    needs: "Licenza MIT. Il comando skills richiede Node.js 22.20 o successivo.",
  },
};

export const HOME: Record<Lang, HomeText> = { en, it };
