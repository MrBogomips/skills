// work-execution as a railway: the loop of a task, inside the loop of an increment. The dot takes the way of the case the reader picks.
import { dot, GHOST, path, route, stop, type Point } from "@mrbogomips/components/line/drawing";
export const [W, H] = [1060, 580];
const [T, B, R] = [196, 376, 520];
const [L, X, OUT, BACK] = [190, 560, 960, 22];
const r = (points: readonly Point[]): string => route(points, 24);
const enter: Point[] = [[-20, B], [L, B], [L, T]];
const FORK = 306;
const taskLoop: Point[] = [[X, T], [X, B], [L, B], [L, T]];
const fail: Point[] = [[500, T], [500, 62], [250, 62], [250, T]];
const review: Point[] = [[820, B], [820, 272], [740, 272], [740, B]];
export type Case = "ok" | "fail" | "halt" | "ask" | "review";
export const CASES: Record<Case, string> = {
  ok: r([...enter, ...taskLoop, [X, T], [X, B], [OUT, B], [OUT, R], [BACK, R], [BACK, B], [L, B], [L, T], [X, T], [X, B], [1080, B]]),
  fail: r([...enter, ...fail, [X, T], [X, B], [700, B]]),
  halt: r([...enter, [375, T], [375, FORK], [300, FORK]]),
  ask: r([...enter, [375, T], [375, FORK], [450, FORK]]),
  review: r([...enter, [X, T], [X, B], ...review, [820, B], [820, 272], [740, 272], [740, B], [1080, B]]),
};
const line = (d: string): string => path(d);
export const body = path(r(fail), GHOST, 'data-on="fail"') + path(r([[375, T], [375, FORK], [300, FORK]]), GHOST, 'data-on="halt"') + path(r([[375, T], [375, FORK], [450, FORK]]), GHOST, 'data-on="ask"')
  + line(r([[-20, B], [L, B], [L, FORK]])) + line(r([[375, B], [L, B], [L, T], [X, T], [X, B], [375, B]])) + line(`M${X} ${B}H1080`) + line(r([[OUT, B], [OUT, R], [BACK, R], [BACK, B]])) + path(r(review), "ln ln--thin", 'data-on="review"')
  + [[70, B], [250, T], [375, T], [500, T], [X, 282], [780, B], [893, B]].map(([x, y]) => stop(x!, y!, 11)).join("") + stop(1015, B, 17)
  + `<g data-on="fail">${stop(375, 62, 11)}</g><g data-on="halt">${stop(300, FORK, 9)}</g><g data-on="ask">${stop(450, FORK, 9)}</g>`
  + '<path data-route fill="none"/>' + dot(70, B, 13).replace("/>", " data-dot/>");
