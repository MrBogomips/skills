// Two ideas come to the trial: the one the agent manages by itself leaves the line, the other goes on. They pass each time
// the drawing comes into view, and the scene is over within five seconds.
import { one } from "@mrbogomips/components/line/dom";
import { travel } from "@mrbogomips/components/line/travel";

const TRAVEL_MS = 2100;
const REST_MS = 600;
const TURNS = ["out", "on"] as const;

export function initGate(host: HTMLElement): void {
  const dot = one("[data-dot]", host)!;
  const start = { x: dot.getAttribute("cx")!, y: dot.getAttribute("cy")! };
  let going = false;
  const pass = (turn: number): void => {
    going = turn < TURNS.length;
    dot.setAttribute("opacity", "1");
    if (!going) {
      dot.setAttribute("cx", start.x);
      dot.setAttribute("cy", start.y);
      return;
    }
    const way = one<SVGPathElement>(`[data-way="${TURNS[turn]}"]`, host)!;
    travel(dot, way, 0, way.getTotalLength(), TRAVEL_MS, () => {
      dot.setAttribute("opacity", "0");
      setTimeout(() => pass(turn + 1), REST_MS);
    });
  };
  new IntersectionObserver((entries) => {
    if (entries.at(-1)!.isIntersecting && !going) pass(0);
  }, { threshold: 0.4 }).observe(host);
}
