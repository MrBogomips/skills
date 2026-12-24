// The reader changes what the skill finds; the line breaks at the first fact that blocks, and the report follows.
import { all, one } from "@mrbogomips/components/line/dom";
import { travel } from "@mrbogomips/components/line/travel";
import { AXIS, drawStops, heightOf, reached } from "./stops";
import { reportOf, START, verdictOf, type Fact, type State } from "./verdict";

const TRAVEL_MS = 800;

export function initVerdict(host: HTMLElement): void {
  let state: State = START;
  const stops = one("[data-stops]", host)!;
  const dot = one("[data-dot]", host)!;
  const way = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const rows = all("[data-row]", host);
  const outcomes = all("[data-outcome]", host);

  const show = (from: number): void => {
    stops.innerHTML = drawStops(state);
    const report = reportOf(state);
    for (const row of rows) row.classList.toggle("is-on", report[row.dataset.row!] === row.dataset.key);
    for (const outcome of outcomes) outcome.classList.toggle("is-on", outcome.dataset.outcome === verdictOf(state));
    way.setAttribute("d", `M${AXIS} ${heightOf(from)}V${heightOf(reached(state))}`);
    const length = way.getTotalLength();
    travel(dot, way, 0, length, length > 0 ? TRAVEL_MS : 1);
  };

  for (const button of all<HTMLButtonElement>("[data-fact]", host)) {
    button.addEventListener("click", () => {
      const fact = button.dataset.fact as Fact;
      const from = reached(state);
      state = { ...state, [fact]: button.dataset.value } as State;
      for (const other of all(`[data-fact="${fact}"]`, host)) other.setAttribute("aria-pressed", String(other === button));
      show(from);
    });
  }
}
