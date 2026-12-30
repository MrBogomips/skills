// The home, in English: written from the Italian text. Commands, file names and answers stay as the skills write them.
import type { Answer } from "./retro";
import type { ModsText, Piece, Plugin, PluginId } from "./text.it";

export const TEXT = {
  opening: {
    title: "A method for every job",
    lead: "Four plugins for Claude Code. Each solves a different problem, installs on its own and needs none of the others.",
    ask: "Where to start",
    see: "See how it works",
    others: "With another agent, or one skill at a time",
  },
  module: { method: "The method", begin: "Getting started", install: "Install the plugin in Claude Code", write: "Write the first sentence" },
  plugins: [
    {
      id: "bogoskills", job: "Getting a piece of work finished",
      title: "From idea to “done”, without going in circles",
      problem: "An agent goes straight to the code. What it did not ask, or what the previous session left unwritten, comes back as work to redo.",
      method: [
        { name: "Doubts first", says: "`domain-research` looks for the facts at the source. `feasibility-trial` tests whatever could sink the whole thing." },
        { name: "Approve, then go", says: "You approve the design and the plan, together if the design fits on a page. From there the agent goes on, and stops mainly for what cannot be undone or has outside effects." },
        { name: "The cause, then the fix", says: "When something does not work, `root-cause` finds out why, fixes it there and looks for the same cause elsewhere." },
        { name: "Pick up the open work", says: "The guide from `method-guide` opens every new session with the work under way and the skill to start from. If it recognizes another active plugin that shows a guide of its own, it steps aside." },
      ],
      first: "/bogoskills:solution-shaping a booking app for the workshop",
      then: "It starts from the objectives, a few questions at a time.",
      needs: "A small, clear piece of work is simply done, with no folder and no plan.",
      docs: [{ name: "The method, drawn", path: "method/" }, { name: "All about bogoskills", path: "plugins/bogoskills/" }],
    },
    {
      id: "bogostudio", job: "Writing, researching, illustrating",
      title: "Every text comes back checked",
      problem: "Whoever writes a text does not see its flaws. The same goes for a model: when it rereads its own work, its habits stay where it put them.",
      method: [
        { name: "Agree first", says: "Readers, purpose, length and what to leave out: `ghost-writer` asks before it writes a line." },
        { name: "The work goes to another model", says: "Review, translation, research and images leave the session, with fixed instructions." },
        { name: "What comes back is checked", says: "For research, reviews and translations, a script does the comparing. What does not match is kept apart and flagged." },
        { name: "The last reading belongs to whoever signs", says: "So does the final check of facts and links, before publishing." },
      ],
      first: "/bogostudio:ghost-writer an article about grinding coffee, for the blog",
      then: "It gathers the material first, then proposes what to keep and what to cut.",
      needs: "`ghost-writer` needs nothing else. The other skills need a CLI that is already signed in (`agy`, Claude Code or `codex`) or a Gemini key.",
      docs: [{ name: "All about bogostudio", path: "plugins/bogostudio/" }],
    },
    {
      id: "kaizen", job: "Learning from mistakes",
      title: "From the mistake to the line behind it",
      problem: "A wrong command in `CLAUDE.md`, a skill that points to the wrong folder: as long as the line stays there, every session trips at the same spot.",
      method: [
        { name: "It starts only on request", says: "After a hard session the plugin offers the retrospective, in one line, at most once. Without a yes it does not start." },
        { name: "Every proposal has its evidence", says: "It cites an incident from the session and the text that caused it. If it finds nothing, it says so." },
        { name: "A second pair of eyes", says: "A read-only reviewer checks the changes to the instructions before they are shown." },
        { name: "What you name gets applied", says: "You answer with the ID of the proposal and the letter of the fix you choose. Outside the project, the plugin only gives advice." },
      ],
      first: "/kaizen",
      then: "At the end of the work, in the same session. It answers with the list of proposals, and no file changes.",
      needs: "To switch off the offer at the end of the session, set `KAIZEN_STOP_HOOK=0`.",
      docs: [{ name: "All about kaizen", path: "plugins/kaizen/" }],
    },
    {
      id: "personal-voice", job: "Writing in your own voice",
      title: "Drafts that sound like their author",
      problem: "An assistant’s drafts carry its habits. You correct them by hand every time, always the same way, and none of those corrections is kept.",
      method: [
        { name: "Corrections are recorded", says: "During the work, with no questions: a one-line notice is all you see. Tone and words count, never the facts." },
        { name: "Two texts, then a proposal", says: "A habit seen in two different texts becomes a proposed rule. You can also ask for it earlier." },
        { name: "The writer decides", says: "No rule changes without approval, entry by entry." },
        { name: "Every project has its own words", says: "A client’s terms stay in that client’s project, apart from the personal profile." },
      ],
      first: "Here are three emails I wrote myself, without AI. Learn my style from them.",
      then: "This is the quickest way to begin: the profile starts empty.",
      needs: "When you enable the plugin, it asks which folder to keep the profile in. The profile is made of Markdown files, and they stay there.",
      docs: [{ name: "All about personal-voice", path: "plugins/personal-voice/" }],
    },
  ] as readonly Plugin[],
  trip: {
    read: "Read about",
    /** What each stretch of the way leaves, and what it is. */
    files: {
      design: [["overview.md", "the design"], ["component-<name>.md", "a component"], ["status.md", "where it stands"]],
      plan: [["plan.md", "the increments"]],
      work: [["progress.md", "done, with the proof"]],
      done: [["docs/", "what lasts"], ["changes/archive/", "the rest"]],
    } as Record<string, readonly (readonly [string, string])[]>,
    note: "The dot is the session. With a skill switched on it takes the shortest road, and leaves its files in `changes/bag-labels/`: anyone can pick up from there.",
  },
  doors: {
    title: "On the same day",
    names: { questions: "The hard questions come before the code", relay: "Whoever goes on knows where it stopped", done: "“Done”, with the evidence beside it" },
    day: "A day with bogoskills",
  },
  desk: {
    session: "The session",
    other: "Another model",
    label: "An article’s stops",
    who: "Who does the work",
    check: "What is checked",
    else: "If something does not match",
    stations: {
      research: { name: "Research", who: "Gemini, with several searches in parallel through the `agy` CLI", check: "Every quote is looked for in the pages the research actually read.", else: "The claim stays a lead, and the answer says so." },
      draft: { name: "Draft", who: "The usual agent, together with the author", check: "A fresh reader gets only the text and says what is not clear.", else: "It is fixed and tried again, at most three times." },
      cover: { name: "Cover", who: "The `codex` CLI, or Gemini on request", check: "The image is at the path given.", else: "The reason comes back, never a paid fallback nobody asked for." },
      review: { name: "Review", who: "Another model, started as an editor with `agy`, Claude Code or `codex`", check: "Code, links and placeholders are the same as before.", else: "The review stays in a separate file, for you to look at." },
      translation: { name: "Translation", who: "Gemini, with your own API key", check: "Code, addresses, placeholders, headings and tables match the original.", else: "The translation stays in a separate file, with the list of differences." },
    } as ModsText["desk"]["stations"],
    research: {
      name: "the answer, with its sources",
      found: ["Found.", "Ground coffee loses its aroma faster than whole beans."],
      quote: "“the surface exposed to the air increases”",
      source: "roasters.example/oxidation",
      lead: ["Only a lead.", "Half the aroma is gone in a quarter of an hour."],
      leadWhy: "The quote is not in the pages read.",
      open: ["Still open.", "How much the room temperature matters."],
    },
    draft: {
      name: "brief, approved",
      brief: [["Readers", "people who buy whole beans and already own a grinder"], ["Purpose", "grinding just before brewing, for a week at least"], ["Length", "600 words"], ["Left out", "the story of the roaster: it interests only us"]],
      text: "Grinding coffee just before you brew it is no connoisseur’s whim. It’s important to note that air plays a crucial role.",
    },
    cover: { name: "articles/cover.png", alt: "A cup of coffee and a grinder, drawn with a single line" },
    review: {
      name: "articles/grinding.reviewed.md",
      lines: [
        ["Grinding coffee just before you brew it is no connoisseur’s whim. ", { out: "It’s important to note that air plays a crucial role." }, " ", { in: "Air starts carrying the aroma away the moment the bean breaks open." }],
        [{ out: "In conclusion, the" }, " ", { in: "The" }, " right grinder costs ", { code: "{{price}}" }, ": ", { out: "dive deeper in the" }, " ", { in: "how to choose one is in the" }, " ", { code: "[guide](/guides/grinders)" }, "."],
      ] as readonly (readonly Piece[])[],
    },
    /** The translation of the sample: into Italian here, into English on the Italian page. */
    translation: {
      name: "articles/grinding.it.md",
      lang: "it",
      lines: [
        ["Macinare il caffè al momento non è un vezzo da intenditori. L’aria comincia a portarsi via l’aroma appena il chicco si apre."],
        ["Il macinino giusto costa ", { code: "{{price}}" }, ": come sceglierlo è nella ", { code: "[guida](/guides/grinders)" }, "."],
      ] as readonly (readonly Piece[])[],
    },
  },
  retro: {
    session: "This session",
    straight: "The next session goes straight through.",
    stumbles: "The next session still trips here.",
    reply: "The answer",
    incidents: [
      { id: "A1", what: "It runs the tests with npm three times: the project uses pnpm.", file: "CLAUDE.md:14", before: "Run the tests with `npm test`.", after: "Run the tests with `pnpm test`." },
      { id: "A2", what: "It creates the component in the wrong folder, then moves it.", file: ".claude/skills/ui/SKILL.md:9", before: "Create the file in `src/ui/`.", after: "Create the file in `src/components/`." },
      { id: "B1", what: "Two rules about commits contradict each other: it stops to ask which one holds.", file: "~/.claude/CLAUDE.md:31", advice: "This is a personal file, outside the project: `kaizen` advises what to change, but does not touch it." },
    ] as ModsText["retro"]["incidents"],
    answers: {
      ok: "Not enough. No file changes, and `kaizen` asks which IDs to apply.",
      one: "One line fixed in `CLAUDE.md`. A2 stays as it was, and there is no commit.",
      both: "Two lines fixed, nothing else. No commit: you look at the diff and decide.",
    } as Record<Answer, string>,
  },
  voice: {
    label: "The steps",
    steps: ["First email", "Second email", "The approval", "The next draft"],
    author: "How the author writes",
    draft: "The draft",
    /** On the drawing: the two habits. */
    marks: ["Opening", "Closing"] as readonly string[],
    profile: "languages/en.md",
    traits: ["No pleasantries at the start", "At the close, what to do and by when"],
    states: ["seen in 1 text", "seen in 2 texts", "rule", "rule"],
    notices: [
      "Voice profile: recorded 2 observations — global › languages/en.md (new).",
      "Voice profile: recorded 2 observations — global › languages/en.md (+1 evidence each).",
      "Applying 1 and 2: from now on they are rules of the profile.",
      "No corrections, nothing to record.",
    ],
    mails: [
      { name: "To Marta · the delivery", lines: [["Hi Marta,"], [{ out: "I hope this email finds you well. I’m reaching out to let you know that" }, " Tuesday is the new delivery day."], [{ out: "Please don’t hesitate to reach out if you have any questions." }, " ", { in: "If Tuesday doesn’t work, tell me by Friday." }]] },
      { name: "To Paolo · the invoice", lines: [["Hi Paolo,"], [{ out: "I hope your week is off to a great start. I wanted to flag that the" }, " ", { in: "The" }, " November invoice ", { in: "is missing" }, " ", { out: "appears to be lacking" }, " the order number."], [{ out: "Thank you in advance for your cooperation." }, " ", { in: "Can you send it back by Thursday?" }]] },
      { name: "Profile maintenance · 2 proposals", lines: [["1. Get straight to the point, with no pleasantries. Seen in 2 texts: to Marta, to Paolo."], ["2. Close with what to do and by when. Seen in 2 texts: to Marta, to Paolo."]], reply: "1, 2" },
      { name: "To Anna · the class", lines: [["Hi Anna,"], ["Saturday’s class starts at 10, not at 9."], ["If you can’t make it, let me know by Thursday."]] },
    ] as ModsText["voice"]["mails"],
  },
  elsewhere: {
    title: "With another agent, one skill at a time",
    lead: "A skill is a folder of Markdown files and small scripts: read them before you install it. Most skills also work outside Claude Code.",
    /** {alone} and {all} are counted from the repository. */
    says: {
      bogoskills: "{alone} skills out of {all}, to pick from a list. Left out: the guide at the start of the session, the reviewers and the four skills that create and check skills.",
      bogostudio: "All five skills, with nothing lost.",
      kaizen: "The skill. Left out: the offer at the end of the session and the reviewer.",
      "personal-voice": "Only as a Claude Code plugin: the skills share the profile and the settings.",
    } as Record<PluginId, string>,
    install: "Installation guide",
    workflows: "Several skills for one piece of work",
    needs: "MIT license. The `skills` command requires Node.js 22.20 or later.",
  },
};
