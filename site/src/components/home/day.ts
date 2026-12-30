// The line of a session, in four stretches of 320 units. Each has two shapes: the one it takes when nobody looks after that
// moment, and the one it takes with the skill. A line keeps the same number of points in both, so that it can be pulled from
// one to the other. Two points on one upright stay on one upright: a run may shorten to nothing, never lean. The build draws the first shape, and the page goes on from there with the same functions.
import { box, GHOST, path, route, run, stop, type Point } from "@mrbogomips/components/line/drawing";

export const WIDTH = 320;
export const HEIGHT = 200;
/** Where the line enters and leaves every stretch. */
export const LEVEL = 104;
export const DOT = 13;
const RADIUS = 20;
/** The marks around the line: the ways not taken, the checks. */
const SMALL = 9;

export type PlaceId = "design" | "plan" | "work" | "done";

export interface Stretch {
  readonly id: PlaceId;
  /** The lines astray and in order, point by point. */
  readonly astray: readonly (readonly Point[])[];
  readonly straight: readonly (readonly Point[])[];
  /** What the dot crosses between the first line and the second, where there is a hole. */
  readonly gap?: { readonly astray: readonly Point[]; readonly straight: readonly Point[] };
  /** Drawn only in one of the two shapes. */
  readonly only: { readonly astray: string; readonly straight: string };
}

/** Points on the level, from left to right. */
const level = (...xs: readonly number[]): Point[] => xs.map((x) => [x, LEVEL]);
const [TOP, HIGH, LOW] = [18, 34, 156];
/** Where the first turn round ends: with the plan, the line runs through. */
const TURN = 150;
/** The steps of a plan: the uncertain one first, and larger. */
const [FIRST_STEP, STEPS] = [84, [172, 242]];
/** The record of the work, which joins one session to the next. */
const PARCEL = { x: 138, side: 44 };
/** Where the answers part. */
const FORK = 110;
/** Where the day ends. */
export const END = 268;
const SHORT = 132;

export const STRETCHES: readonly Stretch[] = [
  {
    // The same road twice: on, back, and on again. With the skill, the other ways are seen before the first step.
    id: "design",
    astray: [[[0, LEVEL], [244, LEVEL], [244, 61], [64, 61], [64, TOP], [288, TOP], [288, LEVEL], [WIDTH, LEVEL]]],
    straight: [level(0, 80, 80, 160, 160, 240, 240, WIDTH)],
    only: {
      astray: "",
      straight: run([[FORK, LEVEL - 22], [FORK, 46], [178, 46]], RADIUS, GHOST) + stop(194, 46, SMALL, "st st--ghost")
        + run([[FORK, LEVEL + 22], [FORK, 162], [178, 162]], RADIUS, GHOST) + stop(194, 162, SMALL, "st st--ghost") + stop(FORK, LEVEL, SMALL),
    },
  },
  {
    // Round and round, until the doubt that was left for last; with the skill, one step after the other.
    id: "plan",
    astray: [
      [[0, LEVEL], [96, LEVEL], [96, HIGH], [52, HIGH], [52, LOW], [174, LOW], [174, HIGH], [130, HIGH], [130, LEVEL], [TURN, LEVEL]],
      [[TURN, LEVEL], [252, LEVEL], [252, HIGH], [208, HIGH], [208, LOW], [290, LOW], [290, LEVEL], [WIDTH, LEVEL]],
    ],
    straight: [level(0, 26, 26, 52, 52, 78, 78, 104, 104, TURN), level(TURN, 192, 192, 234, 234, 276, 276, WIDTH)],
    gap: { astray: [[TURN, LEVEL], [TURN, LEVEL]], straight: [[TURN, LEVEL], [TURN, LEVEL]] },
    only: { astray: "", straight: stop(FIRST_STEP, LEVEL, 16) + STEPS.map((x) => stop(x, LEVEL, SMALL)).join("") },
  },
  {
    // The line breaks off, and another starts further back; with the skill, the record of the work joins them.
    id: "work",
    astray: [level(0, 192), [[66, 180], [276, 180], [276, LEVEL], [WIDTH, LEVEL]]],
    straight: [level(0, PARCEL.x), level(PARCEL.x + PARCEL.side, 276, 276, WIDTH)],
    gap: {
      astray: [[192, LEVEL], [236, LEVEL], [236, 142], [30, 142], [30, 180], [66, 180]],
      straight: [[PARCEL.x, LEVEL], [PARCEL.x + PARCEL.side, LEVEL]],
    },
    only: {
      astray: run([[210, LEVEL], [236, LEVEL], [236, 142], [30, 142], [30, 180], [50, 180]], 18, GHOST),
      straight: box(PARCEL.x, LEVEL - PARCEL.side / 2, PARCEL.side, PARCEL.side)
        + path(`M${PARCEL.x + 12} ${LEVEL - 7}h20M${PARCEL.x + 12} ${LEVEL + 7}h12`, "ln ln--thin"),
    },
  },
  {
    // It stops short of the end; with the skill it goes through the checks and gets there.
    id: "done",
    astray: [level(0, SHORT)],
    straight: [level(0, END - 20)],
    only: {
      astray: run([[SHORT + 18, LEVEL], [END - 30, LEVEL]], RADIUS, GHOST) + stop(END, LEVEL, 20, "st st--ghost"),
      straight: [64, 124, 184].map((x) => stop(x, LEVEL, SMALL)).join("") + stop(END, LEVEL, 20),
    },
  },
];

const mix = (from: readonly Point[], to: readonly Point[], share: number): Point[] =>
  from.map(([x, y], i) => [x + (to[i]![0] - x) * share, y + (to[i]![1] - y) * share]);

/** The lines of a stretch on their way from astray (0) to straight (1). */
export const linesAt = (stretch: Stretch, share: number): string[] =>
  stretch.astray.map((points, i) => route(mix(points, stretch.straight[i]!, share), RADIUS));

/** The way of the dot through a stretch, holes included. */
export function wayThrough(stretch: Stretch, straight: boolean): string {
  const [first, second] = linesAt(stretch, straight ? 1 : 0);
  if (stretch.id === "done") return straight ? `${first} H${END}` : first!;
  if (!second) return first!;
  return `${first} ${route(stretch.gap![straight ? "straight" : "astray"], 18)} ${second}`;
}
