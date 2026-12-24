// The verdict of the skill "done", as its SKILL.md gives it, on the four facts the reader can change. A question left open,
// failing tests or a pull request that is not ready block; a pull request that waits for its review does not, but it can
// still come back; a temporary file is deleted, once nothing blocks.
export const FACTS = {
  question: ["none", "open"],
  tests: ["pass", "fail"],
  pr: ["draft", "review", "merged"],
  scratch: ["none", "left"],
} as const;
export type Fact = keyof typeof FACTS;
export type State = { [F in Fact]: (typeof FACTS)[F][number] };
export type Verdict = "blocked" | "done" | "closable";

export const FACT_NAMES = Object.keys(FACTS) as Fact[];
/** The session of the opening, just called done: a draft pull request and a file left behind. */
export const START: State = { question: "none", tests: "pass", pr: "draft", scratch: "left" };
export const NAMES: Record<Verdict, string> = { blocked: "NOT DONE", done: "DONE", closable: "DONE, closable" };

const BLOCKS: Partial<Record<Fact, string>> = { question: "open", tests: "fail", pr: "draft" };
export const blockers = (state: State): Fact[] => FACT_NAMES.filter((fact) => state[fact] === BLOCKS[fact]);

export function verdictOf(state: State): Verdict {
  if (blockers(state).length > 0) return "blocked";
  return state.pr === "merged" ? "closable" : "done";
}

/** Which of its wordings each line of the report has. An empty one leaves the line out. */
export function reportOf(state: State): Record<string, string> {
  const verdict = verdictOf(state);
  const blocked = verdict === "blocked";
  const count = blockers(state).length;
  /** The file left behind fails its criterion too, without blocking. */
  const failed = count + (state.scratch === "left" ? 1 : 0);
  return {
    verdict,
    question: state.question,
    tests: state.tests,
    pr: state.pr,
    scratch: state.scratch === "none" ? "none" : blocked ? "kept" : "deleted",
    stopped: blocked ? String(failed) : "",
    files: blocked ? "" : state.scratch,
    merge: blocked ? "" : state.pr,
    branch: blocked ? "" : state.pr,
    banner: blocked ? String(count) : verdict,
  };
}
