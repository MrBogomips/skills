// One sequence at a time, and the dot runs along its stops. Without scripts the names are links to the sequences.
import { all, one } from "@mrbogomips/components/line/dom";
import { animate } from "@mrbogomips/components/line/travel";

const STOP_MS = 420;

export function initSequences(host: HTMLElement): void {
  const picks = all<HTMLAnchorElement>("[data-pick]", host);
  const panels = all("[data-sequence]", host);
  let halt = (): void => {};
  picks.forEach((pick, i) => pick.addEventListener("click", (event) => {
    event.preventDefault();
    picks.forEach((other) => other.removeAttribute("aria-current"));
    pick.setAttribute("aria-current", "true");
    panels.forEach((panel, p) => panel.classList.toggle("is-on", p === i));
    const dot = one("[data-run]", panels[i]!)!;
    const stops = all("[data-stop]", panels[i]!);
    const last = stops.at(-1)!.offsetTop - stops[0]!.offsetTop;
    halt();
    halt = animate(STOP_MS * stops.length, (share) => { dot.style.transform = `translateY(${(last * share).toFixed(1)}px)`; });
  }));
}
