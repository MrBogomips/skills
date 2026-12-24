// The line of the verdict: down through the four facts, broken at the first that blocks. In pixels of a 16-pixel rem, like
// verdict.css.
import { GHOST, path, route, stop } from "@mrbogomips/components/line/drawing";
import { blockers, FACT_NAMES, verdictOf, type State } from "./verdict";

export const AXIS = 24;
export const STOPS_WIDTH = 64;
const ROW = 88;
const LAST = 100;
export const STOPS_HEIGHT = ROW * FACT_NAMES.length + LAST;
const FAR = -2400;
const [RING, END_RING] = [11, 17];

export const heightOf = (index: number): number => (index < FACT_NAMES.length ? ROW * (index + 0.5) : ROW * FACT_NAMES.length + LAST / 2);
/** Where the session has got to: the first fact that blocks, or the end. */
export const reached = (state: State): number => {
  const [first] = blockers(state);
  return first ? FACT_NAMES.indexOf(first) : FACT_NAMES.length;
};

export function drawStops(state: State): string {
  const at = reached(state);
  const end = FACT_NAMES.length;
  const blocking = new Set(blockers(state));
  const solid = path(route([[FAR, heightOf(0)], [AXIS, heightOf(0)], [AXIS, heightOf(at) - (at === end ? END_RING : 0)]].filter((_, i) => at > 0 || i < 2) as [number, number][], 22), "ln");
  const dotted = at < end ? path(`M${AXIS} ${heightOf(at) + 24}V${heightOf(end) - END_RING - 6}`, GHOST) : "";
  const rings = FACT_NAMES.map((fact, i) => stop(AXIS, heightOf(i), RING, blocking.has(fact) || i > at ? "st st--ghost" : "st"));
  return dotted + solid + rings.join("") + stop(AXIS, heightOf(end), END_RING, verdictOf(state) === "closable" ? "st" : "st st--ghost");
}
