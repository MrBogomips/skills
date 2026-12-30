// The four lines of the opening: each one is, in small, what its plugin does. 640 by 80, never scaled; the line runs on to the
// edges of the page.
import { box, GHOST, path, route, run, stop, type Point } from "@mrbogomips/components/line/drawing";
import type { PluginId } from "./text.it";

export const WAY = { width: 640, height: 80, level: 60 } as const;
const [L, FAR, R] = [WAY.level, 2400, 14];
const END = 560;

const line = (points: readonly Point[]): string => route(points, R);
const studio: Point[] = [[-FAR, L], [120, L], [120, 18], [250, 18], [250, L], [340, L], [340, 18], [470, 18], [470, L], [FAR, L]];
const kaizen: Point[] = [[-FAR, L], [196, L], [196, 14], [112, 14], [112, L], [FAR, L]];
/** How the author writes, as a profile: twice the same one. */
const profile = (x: number): Point[] => [[x, L], [x, 34], [x + 62, 34], [x + 62, L], [x + 116, L], [x + 116, 18], [x + 186, 18], [x + 186, L]];
const voice: Point[] = [[-FAR, L], ...profile(340), [FAR, L]];

interface Way { readonly d: string; readonly body: string }
const sheet = (x: number, y: number): string => box(x - 15, y - 15, 30, 30) + path(`M${x - 7} ${y - 4}h14M${x - 7} ${y + 5}h8`, "ln ln--thin way__ink");

export const WAYS: Record<PluginId, Way> = {
  bogoskills: {
    d: `M${-FAR} ${L}H${END}`,
    body: run([[80, L - 12], [80, 20], [134, 20]], R, GHOST) + stop(148, 20, 8, "st st--ghost") + path(`M${-FAR} ${L}H${END - 17}`)
      + stop(80, L, 8) + stop(220, L, 13) + stop(276, L, 8) + stop(326, L, 8) + sheet(420, L) + stop(END, L, 17),
  },
  bogostudio: { d: line(studio), body: path(line(studio)) + sheet(185, 18) + sheet(405, 18) + stop(295, L, 9) + stop(520, L, 9) },
  kaizen: { d: line(kaizen), body: run([[448, L - 12], [448, 14], [364, 14], [364, L - 12]], R, GHOST) + path(line(kaizen)) + stop(280, L, 9) + stop(406, L, 9) },
  "personal-voice": { d: line(voice), body: run(profile(40).slice(0, 4).map(([x, y]) => [x, Math.min(y, L - 12)] as Point), R, GHOST) + run(profile(40).slice(4).map(([x, y]) => [x, Math.min(y, L - 12)] as Point), R, GHOST) + path(line(voice)) },
};
