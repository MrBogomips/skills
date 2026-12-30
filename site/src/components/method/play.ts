// The reader's choices on the pages of the method: the size of a work, what happens while it is carried out.
import { all, one } from "@mrbogomips/components/line/dom";
import { travel } from "@mrbogomips/components/line/travel";
import { CASES, type Case } from "./cycle";
const SPEED = 330;
const press = (buttons: readonly HTMLElement[], chosen: HTMLElement): void => buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === chosen)));
function pick(host: HTMLElement, name: string, then: (value: string) => void = () => {}): void {
  const buttons = all<HTMLButtonElement>("[data-pick]", host);
  buttons.forEach((button) => button.addEventListener("click", () => { press(buttons, button); host.dataset[name] = button.dataset.pick!; then(button.dataset.pick!); }));
}
function initPlan(host: HTMLElement): void {
  pick(host, "size");
  const button = one<HTMLButtonElement>("[data-doubt-switch]", host)!;
  button.addEventListener("click", () => { const on = button.getAttribute("aria-checked") !== "true"; button.setAttribute("aria-checked", String(on)); host.dataset.doubt = on ? "on" : "off"; });
}
function initCycle(host: HTMLElement): void {
  const [route, dot] = [one<SVGPathElement>("[data-route]", host)!, one<SVGCircleElement>("[data-dot]", host)!];
  const go = (id: string): void => { route.setAttribute("d", CASES[id as Case]); const length = route.getTotalLength(); travel(dot, route, 90, length - (id === "ok" || id === "review" ? 66 : 0), (length / SPEED) * 1000); };
  pick(host, "case", go);
  new IntersectionObserver((entries, watch) => { if (entries.at(-1)!.isIntersecting) { watch.disconnect(); go(host.dataset.case!); } }, { threshold: 0.4 }).observe(host);
}
export function initMethod(): void {
  const [plan, cycle] = [one("[data-plan]"), one("[data-cycle]")];
  if (plan) initPlan(plan);
  if (cycle) initCycle(cycle);
}
