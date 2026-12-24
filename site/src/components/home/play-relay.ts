// The line goes to whoever goes on, with what they need on it.
import { all, one } from "@mrbogomips/components/line/dom";
import { animate, travel } from "@mrbogomips/components/line/travel";
import { FANS, lastWay, rowOf, TAKERS, wayTo, type FanShape } from "./fan";

const PULL_MS = 420;
const TRAVEL_MS = 900;

export function initRelay(host: HTMLElement): void {
  const drawings = all<SVGSVGElement>("svg[data-fan]", host).map((svg) => ({
    fan: FANS[svg.dataset.fan as FanShape],
    line: one<SVGPathElement>("[data-line]", svg)!,
    way: one<SVGPathElement>("[data-way]", svg)!,
    load: one<SVGGElement>("[data-load]", svg)!,
    dot: one("[data-dot]", svg)!,
  }));
  const takers = all<HTMLButtonElement>("[data-taker]", host);
  const unpushed = one<HTMLButtonElement>("[data-unpushed]", host)!;
  const panels = all("[data-panel]", host);
  let chosen = takers.findIndex((button) => button.getAttribute("aria-pressed") === "true");
  let y = rowOf(chosen);
  let halt = (): void => {};

  const show = (): void => {
    const loose = unpushed.getAttribute("aria-checked") === "true";
    const key = `${TAKERS[chosen]}-${loose ? "loose" : "pushed"}`;
    panels.forEach((panel) => panel.classList.toggle("is-on", panel.dataset.panel === key));
    host.dataset.carries = one(`[data-panel="${key}"]`, host)!.dataset.load;
  };
  const go = (): void => {
    const from = y;
    halt();
    halt = animate(from === rowOf(chosen) ? 1 : PULL_MS, (share) => {
      y = from + (rowOf(chosen) - from) * share;
      for (const { fan, line, load } of drawings) {
        line.setAttribute("d", wayTo(fan, y));
        load.setAttribute("transform", `translate(${fan.parcel} ${y})`);
      }
    }, () => {
      for (const { fan, way, dot } of drawings) {
        way.setAttribute("d", lastWay(fan, y));
        travel(dot, way, 0, way.getTotalLength(), TRAVEL_MS);
      }
    });
  };

  takers.forEach((button, i) => button.addEventListener("click", () => {
    chosen = i;
    takers.forEach((other, o) => other.setAttribute("aria-pressed", String(o === i)));
    show();
    go();
  }));
  unpushed.addEventListener("click", () => {
    unpushed.setAttribute("aria-checked", String(unpushed.getAttribute("aria-checked") !== "true"));
    show();
    go();
  });
}
