// The reader's hand on the four modules. What the page says without scripts is the state each part starts from.
import { all, one } from "@mrbogomips/components/line/dom";
import { initDay } from "../home/play-day";
import { FIRST_STATION, wayOf } from "./desk";
import { animate, travel } from "@mrbogomips/components/line/travel";
import { beatAt, FIRST_ANSWER, FIXES, type Answer } from "./retro";
import { draftAt, SHAPES, type VoiceShape } from "./voice";

const press = (buttons: readonly HTMLElement[], chosen: HTMLElement): void => buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === chosen)));
/** Once, when enough of a part is on the screen. */
const onArrival = (host: Element, act: () => void): void => {
  const watch = new IntersectionObserver((entries) => {
    if (!entries.at(-1)!.isIntersecting) return;
    watch.disconnect();
    act();
  }, { threshold: 0.35 });
  watch.observe(host);
};

/** The dot runs once along the line of the plugin that is chosen: when the opening is on the screen, and at every choice. */
function initChoose(host: HTMLElement): void {
  const rows = all("[data-way-row]", host).map((row) => ({ row, id: row.dataset.wayRow!, button: one("[data-choice]", row)!, dot: one("[data-dot]", row)!, way: one<SVGPathElement>("[data-path]", row)! }));
  const buttons = rows.map(({ button }) => button);
  const SPEED = 260;
  const run = (): void => {
    rows.forEach(({ dot }) => dot.setAttribute("opacity", "0"));
    const { dot, way } = rows.find(({ row }) => row.classList.contains("is-on"))!;
    dot.setAttribute("opacity", "1");
    // The line comes from the edge of the page: the dot starts just before the drawing.
    const from = 2400 - 60;
    const to = Math.min(way.getTotalLength(), from + 60 + Math.max(620, way.getTotalLength() - 4800 + 640));
    travel(dot, way, from, to, ((to - from) / SPEED) * 1000);
  };
  rows.forEach(({ row, id, button }) => button.addEventListener("click", () => {
    press(buttons, button);
    rows.forEach((other) => other.row.classList.toggle("is-on", other.row === row));
    all("[data-chosen]", host).forEach((panel) => panel.classList.toggle("is-on", panel.dataset.chosen === id));
    run();
  }));
  onArrival(host, run);
}

/** The text goes to a station: the dot takes it there, through the ones in between. */
function initDesk(host: HTMLElement): void {
  const cells = all("[data-station]", host).map((item, i) => {
    const way = one<SVGPathElement>("[data-path]", item)!;
    way.setAttribute("d", wayOf(i));
    const total = way.getTotalLength();
    return { item, way, total, button: one("button", item)!, dot: one("[data-dot]", item)!, middle: total / 2 };
  });
  const sheets = all("[data-sheet]", host);
  const buttons = cells.map(({ button }) => button);
  const MS = 3.2;
  let turn = 0;
  const show = (index: number): void => {
    cells.forEach(({ item }, i) => item.classList.toggle("is-on", i === index));
    sheets.forEach((sheet, i) => { sheet.classList.toggle("is-on", i === index); sheet.inert = i !== index; });
    press(buttons, buttons[index]!);
  };
  const place = (index: number): void => cells.forEach(({ dot }, i) => dot.setAttribute("opacity", i === index ? "1" : "0"));
  const go = (from: number, to: number, start = 0): void => {
    const mine = ++turn;
    const pass = (i: number, at: number): void => {
      if (mine !== turn) return;
      place(i);
      const { dot, way, total, middle } = cells[i]!;
      const end = i === to ? middle : total;
      travel(dot, way, at, end, Math.max(200, (end - at) * MS), () => { if (i !== to) pass(i + 1, 0); });
    };
    pass(from, start);
  };
  let now = FIRST_STATION;
  show(now);
  buttons.forEach((button, i) => button.addEventListener("click", () => {
    if (i > now) go(now, i, cells[now]!.middle);
    else go(i, i);
    now = i;
    show(i);
  }));
  onArrival(host, () => { if (turn === 0) go(matchMedia("(min-width: 64rem)").matches ? 0 : FIRST_STATION, FIRST_STATION); });
}

/** An answer straightens the next session where a line was corrected, and only there. */
function initRetro(host: HTMLElement): void {
  const beats = all("[data-beat]", host).map((item) => {
    const svg = one("[data-line]", item)!.closest("svg")!;
    const way = document.createElementNS("http://www.w3.org/2000/svg", "path");
    return { item, way, line: one("[data-line]", svg)!, dot: one("[data-dot]", svg)!, share: 0 };
  });
  const buttons = all("[data-answer]", host);
  const says = all("[data-says]", host);
  let halt = (): void => {};
  let turn = 0;
  const run = (mine: number, i = 0): void => {
    if (mine !== turn) return;
    beats.forEach(({ dot }, b) => dot.setAttribute("opacity", b === Math.min(i, beats.length - 1) ? "1" : "0"));
    if (i === beats.length) return;
    const { way, dot } = beats[i]!;
    const length = way.getTotalLength();
    travel(dot, way, 0, i === beats.length - 1 ? length - 40 : length, length * 2.2, () => run(mine, i + 1));
  };
  const answer = (id: Answer): void => {
    const from = beats.map(({ share }) => share);
    const mine = ++turn;
    halt();
    says.forEach((line) => line.classList.toggle("is-on", line.dataset.says === id));
    beats.forEach(({ item }, i) => item.classList.toggle("is-fixed", FIXES[id][i]!));
    beats.forEach(({ dot }) => dot.setAttribute("opacity", "0"));
    halt = animate(700, (share) => beats.forEach((beat, i) => {
      beat.share = from[i]! + ((FIXES[id][i] ? 1 : 0) - from[i]!) * share;
      beat.line.setAttribute("d", beatAt(beat.share));
    }), () => {
      beats.forEach(({ way, share }) => way.setAttribute("d", beatAt(share)));
      run(mine);
    });
  };
  beats.forEach(({ line, item }) => { line.setAttribute("d", beatAt(0)); item.classList.remove("is-fixed"); });
  buttons.forEach((button) => button.addEventListener("click", () => { press(buttons, button); answer(button.dataset.answer as Answer); }));
  onArrival(one(".reply", host)!, () => { if (turn === 0) answer(FIRST_ANSWER); });
}

/** Two revisions leave their mark, an approval moves the line, and the next draft runs along it. The scene plays once by itself. */
function initVoice(host: HTMLElement): void {
  const buttons = all("[data-go]", host);
  const drawings = all<SVGSVGElement>("svg[data-shape]", host).map((svg) => ({ shape: svg.dataset.shape as VoiceShape, line: one<SVGPathElement>("[data-line]", svg)!, dot: one("[data-dot]", svg)! }));
  const STEP_MS = 5200;
  let share = 0;
  let halt = (): void => {};
  let timer = 0;
  const go = (step: number): void => {
    const from = share;
    const to = step >= 2 ? 1 : 0;
    host.dataset.step = String(step);
    press(buttons, buttons[step]!);
    for (const name of ["mail", "notice", "state"]) all(`[data-${name}]`, host).forEach((part) => { const on = part.dataset[name] === String(step); part.classList.toggle("is-on", on); part.inert = !on; });
    halt();
    halt = animate(from === to ? 1 : 900, (part) => {
      share = from + (to - from) * part;
      drawings.forEach(({ shape, line }) => line.setAttribute("d", draftAt(shape, share)));
    });
    drawings.forEach(({ shape, line, dot }) => {
      const { width, level } = SHAPES[shape];
      const home = shape === "wide" ? 120 : 12;
      if (step < 3) { dot.setAttribute("cx", String(home)); dot.setAttribute("cy", String(level)); return; }
      travel(dot, line, 2400 + home, line.getTotalLength() - 2400 - (shape === "wide" ? 90 : 14), width * 1.7 + 600);
    });
  };
  const play = (step: number): void => {
    go(step);
    if (step < buttons.length - 1) timer = window.setTimeout(() => play(step + 1), STEP_MS);
  };
  buttons.forEach((button, i) => button.addEventListener("click", () => { clearTimeout(timer); timer = -1; go(i); }));
  all("[data-mail], [data-notice]", host).forEach((part) => { part.inert = !part.classList.contains("is-on"); });
  onArrival(host, () => { if (timer === 0) timer = window.setTimeout(() => play(1), STEP_MS); });
}

export function initMods(): void {
  for (const [selector, init] of [["[data-choose]", initChoose], ["[data-day]", initDay], ["[data-desk]", initDesk], ["[data-retro]", initRetro], ["[data-voice]", initVoice]] as const) {
    const host = one(selector);
    if (host) init(host);
  }
}
