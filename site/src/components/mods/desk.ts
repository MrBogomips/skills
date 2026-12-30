// bogostudio at work: the text stays with the session on the upper rail, goes down to another model and comes back checked.
// One cell for each station, 240 by 140.
import { box, dot, path, route, stop, type Point } from "@mrbogomips/components/line/drawing";

export const CELL = { width: 240, height: 140, up: 30, down: 104 } as const;
const { width, up, down } = CELL;
const FAR = 2400;

export type StationId = "research" | "draft" | "cover" | "review" | "translation";
export const STATIONS: readonly { readonly id: StationId; readonly skill: string; readonly out: boolean }[] = [
  { id: "research", skill: "gemini-web-research", out: true },
  { id: "draft", skill: "ghost-writer", out: false },
  { id: "cover", skill: "image-gen", out: true },
  { id: "review", skill: "editorial-review", out: true },
  { id: "translation", skill: "gemini-translate", out: true },
];
export const FIRST_STATION = 3;

const points = (out: boolean): Point[] => (out ? [[0, up], [52, up], [52, down], [188, down], [188, up], [width, up]] : [[0, up], [width, up]]);
export const wayOf = (index: number): string => route(points(STATIONS[index]!.out), 18);

export const cell = (index: number): string => {
  const { out } = STATIONS[index]!;
  const mark = out
    ? box(98, down - 22, 44, 44) + path(`M110 ${down - 7}h20M110 ${down + 7}h12`, "ln ln--thin way__ink") + stop(214, up, 8)
    : stop(120, up, 17);
  return path(`M${-FAR} ${up}H0`, "ln cell__before") + path(`M${width} ${up}H${FAR}`, "ln cell__after")
    + path(wayOf(index)) + mark + `<path class="way" data-path d="${wayOf(index)}"/>` + dot(0, up, 12).replace("/>", ' data-dot opacity="0"/>');
};
