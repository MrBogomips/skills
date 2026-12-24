// The opening at work. The session, a dot, goes along the line as it stands. The page first lets it go astray everywhere, then
// switches the skills on one after the other, as the session gets to each. From the first switch the reader touches, the
// switches are the reader's.
import { all, one } from "@mrbogomips/components/line/dom";
import { ease } from "@mrbogomips/components/line/travel";
import { linesAt, STRETCHES, wayThrough, type Stretch } from "./day";

/** Units a second. */
const SPEED = 270;
/** How long a stretch takes to be pulled from one shape to the other. */
const PULL_MS = 750;
/** At the end of the line, reached or not. */
const REST_MS = 2600;
/** A long frame, after the page was hidden, counts for this much at most. */
const FRAME_MS = 60;

interface Part {
  readonly stretch: Stretch;
  readonly item: HTMLElement;
  readonly button: HTMLButtonElement;
  readonly lines: SVGPathElement[];
  readonly dot: SVGCircleElement;
  readonly way: SVGPathElement;
  length: number;
  on: boolean;
  /** Where the line stands between astray (0) and straight (1). */
  share: number;
  pull?: { readonly from: number; readonly since: number } | undefined;
}

export function initDay(host: HTMLElement): void {
  const parts: Part[] = all("[data-stretch]", host).map((item, i) => {
    const way = document.createElementNS("http://www.w3.org/2000/svg", "path");
    way.setAttribute("d", wayThrough(STRETCHES[i]!, false));
    return {
      stretch: STRETCHES[i]!, item, way, length: way.getTotalLength(), on: false, share: 0,
      button: one<HTMLButtonElement>("[data-switch]", item)!,
      lines: all<SVGPathElement>("[data-line]", item),
      dot: one<SVGCircleElement>("[data-dot]", item)!,
    };
  });
  const everything = one<HTMLButtonElement>("[data-all]", host)!;
  const pause = one<HTMLButtonElement>("[data-pause]", host)!;

  let clock = 0;
  let at = 0;
  let gone = 0;
  /** The dot waits until then: for the line to settle, or at the end. */
  let waits = 700;
  let ended = false;
  let guided = true;
  let lap = 0;
  let paused = false;
  let seen = false;
  let frame = 0;
  let last = 0;

  const turn = (part: Part, on: boolean): void => {
    if (part.on === on) return;
    part.on = on;
    part.pull = { from: part.share, since: clock };
    part.button.setAttribute("aria-checked", String(on));
    part.item.classList.toggle("is-on", on);
    sayFor(part);
    part.way.setAttribute("d", wayThrough(part.stretch, on));
    part.length = part.way.getTotalLength();
    everything.textContent = parts.every((other) => other.on) ? everything.dataset.off! : everything.dataset.on!;
  };
  const sayFor = (part: Part): void => {
    one("[data-astray]", part.item)!.setAttribute("aria-hidden", String(part.on));
    one("[data-straight]", part.item)!.setAttribute("aria-hidden", String(!part.on));
  };

  const enter = (next: number): void => {
    at = next;
    gone = 0;
    ended = false;
    if (guided && lap % 2 === 1 && !parts[at]!.on) {
      turn(parts[at]!, true);
      waits = clock + PULL_MS;
    }
  };
  const leave = (): void => {
    if (at < parts.length - 1) return enter(at + 1);
    if (!ended) {
      ended = true;
      waits = clock + REST_MS;
      return;
    }
    lap += 1;
    if (guided && lap % 2 === 0) parts.forEach((part) => turn(part, false));
    enter(0);
    waits = Math.max(waits, clock + (guided ? PULL_MS : 200));
  };

  const draw = (): void => {
    parts.forEach((part, i) => {
      if (part.pull) {
        const passed = Math.min(1, (clock - part.pull.since) / PULL_MS);
        part.share = part.pull.from + ((part.on ? 1 : 0) - part.pull.from) * ease(passed);
        linesAt(part.stretch, part.share).forEach((d, line) => part.lines[line]!.setAttribute("d", d));
        if (passed === 1) part.pull = undefined;
      }
      part.dot.setAttribute("opacity", i === at ? "1" : "0");
      part.item.classList.toggle("has-dot", i === at);
      if (i !== at) return;
      const { x, y } = part.way.getPointAtLength(gone);
      part.dot.setAttribute("cx", x.toFixed(1));
      part.dot.setAttribute("cy", y.toFixed(1));
    });
  };

  const tick = (time: number): void => {
    const passed = Math.min(FRAME_MS, time - last);
    last = time;
    clock += passed;
    if (!paused && clock >= waits) {
      gone = Math.min(parts[at]!.length, gone + (SPEED * passed) / 1000);
      if (gone >= parts[at]!.length) leave();
    }
    draw();
    frame = seen && (!paused || parts.some((part) => part.pull)) ? requestAnimationFrame(tick) : 0;
  };
  const wake = (): void => {
    if (frame || !seen) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  /** The reader's hand: the session goes back to where the line changed, to take it as it is now. */
  const hand = (from: number): void => {
    guided = false;
    at = from;
    gone = 0;
    ended = false;
    waits = clock + PULL_MS;
    wake();
  };
  parts.forEach((part, i) => {
    sayFor(part);
    part.button.addEventListener("click", () => {
      turn(part, !part.on);
      hand(i);
    });
  });
  everything.addEventListener("click", () => {
    const on = !parts.every((part) => part.on);
    parts.forEach((part) => turn(part, on));
    hand(0);
  });
  pause.addEventListener("click", () => {
    paused = !paused;
    pause.classList.toggle("is-paused", paused);
    pause.setAttribute("aria-label", paused ? pause.dataset.playLabel! : pause.dataset.pauseLabel!);
    wake();
  });
  new IntersectionObserver((entries) => {
    seen = entries.at(-1)!.isIntersecting;
    wake();
  }, { threshold: 0.05 }).observe(host);
}
