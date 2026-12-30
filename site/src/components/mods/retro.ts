// kaizen at work: three places where a session stumbles, and the next session, which goes straight where the line behind was
// corrected. One cell for each, 400 by 84.
import { dot, path, route, stop, type Point } from "@mrbogomips/components/line/drawing";

export const BEAT = { width: 400, height: 84, level: 64 } as const;
const { width, level } = BEAT;
const FAR = 2400;
const LOOP: readonly Point[] = [[0, level], [236, level], [236, 16], [150, 16], [150, level], [width, level]];
const FLAT: readonly Point[] = [0, 130, 130, 260, 260, width].map((x) => [x, level] as Point);

/** From a stumble (0) to straight (1). */
export const beatAt = (share: number): string => route(LOOP.map(([x, y], i) => [x + (FLAT[i]![0] - x) * share, y + (FLAT[i]![1] - y) * share] as Point), 18);

const sides = path(`M${-FAR} ${level}H0`, "ln beat__before") + path(`M${width} ${level}H${FAR}`, "ln beat__after");
export const stumble = (): string => sides + path(beatAt(0)) + stop(193, 16, 9);
export const next = (share: number): string => sides + path(beatAt(share), "ln", "data-line") + dot(0, level, 12).replace("/>", ' data-dot opacity="0"/>');

export type Answer = "ok" | "one" | "both";
/** Which of the three incidents an answer corrects. The third is outside the project: no answer does. */
export const FIXES: Record<Answer, readonly boolean[]> = { ok: [false, false, false], one: [true, false, false], both: [true, true, false] };
export const FIRST_ANSWER: Answer = "both";
