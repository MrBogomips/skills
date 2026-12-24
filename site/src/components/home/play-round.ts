// An answer moves the line to its lane, and the log says what was decided and what was discarded.
import { all, one } from "@mrbogomips/components/line/dom";
import { animate } from "@mrbogomips/components/line/travel";
import { joint, laneOf } from "./lanes";

const PULL_MS = 420;

export function initRound(host: HTMLElement): void {
  const questions = all("[data-question]", host);
  const joints = all<SVGPathElement>("[data-joint]", host);
  const given = questions.map(() => 0);
  /** Where the line stands, question by question. */
  let lanes = questions.map(() => laneOf(0));
  let halt = (): void => {};

  const pull = (): void => {
    const from = lanes;
    const to = given.map(laneOf);
    halt();
    halt = animate(PULL_MS, (share) => {
      lanes = from.map((y, i) => y + (to[i]! - y) * share);
      joints.forEach((path, i) => path.setAttribute("d", joint(lanes[i]!, lanes[i + 1]!)));
    });
  };

  const hard = one<HTMLButtonElement>("[data-hard]", host)!;
  hard.addEventListener("click", () => {
    const on = hard.getAttribute("aria-checked") !== "true";
    hard.setAttribute("aria-checked", String(on));
    host.classList.toggle("is-hard", on);
  });
  questions.forEach((question, q) => {
    const answers = all<HTMLButtonElement>("[data-answer]", question);
    const entries = all("[data-entry]", question);
    answers.forEach((button, a) => button.addEventListener("click", () => {
      given[q] = a;
      answers.forEach((other, i) => other.setAttribute("aria-pressed", String(i === a)));
      entries.forEach((entry, i) => entry.classList.toggle("is-on", i === a));
      for (const other of questions) other.classList.toggle("is-last", other === question);
      const dot = one(".lane-dot", button)!;
      dot.getAnimations().forEach((animation) => animation.cancel());
      dot.animate([{ left: "0%" }, { left: "100%" }], { duration: 900, easing: "cubic-bezier(.62, .02, .2, 1)" });
      pull();
    }));
  });
}
