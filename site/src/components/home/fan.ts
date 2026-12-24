// The line that goes from the session to whoever goes on: one way in, four ways out. In pixels of a 16-pixel rem, like
// relay.css.
import { route } from "@mrbogomips/components/line/drawing";

export type FanShape = "wide" | "narrow";
export interface Fan {
  readonly width: number;
  readonly spine: number;
  /** Where the parcel stands, by its centre. */
  readonly parcel: number;
  readonly weight: number;
  readonly radius: number;
}

export const FANS: Record<FanShape, Fan> = {
  wide: { width: 256, spine: 72, parcel: 160, weight: 10, radius: 24 },
  narrow: { width: 88, spine: 14, parcel: 52, weight: 7, radius: 12 },
};
const ROW = 76;
export const TAKERS = ["self", "session", "colleague", "cloud"] as const;
export type Taker = (typeof TAKERS)[number];
export const FAN_HEIGHT = ROW * TAKERS.length;
const MIDDLE = FAN_HEIGHT / 2;
const FAR = -2400;

export const rowOf = (index: number): number => ROW * (index + 0.5);

/** From the left edge of the page to a height, which may lie between two rows. */
export const wayTo = ({ width, spine, radius }: Fan, y: number): string =>
  route([[FAR, MIDDLE], [spine, MIDDLE], [spine, y], [width - 16, y]], radius);
/** The part of it that the dot runs along. */
export const lastWay = ({ width, spine, radius }: Fan, y: number): string =>
  route([[spine - radius, MIDDLE], [spine, MIDDLE], [spine, y], [width - 16, y]], radius);

/** What stands on the line: a stop where the work waits, a prompt, a prompt with the changes in it. */
export type FanLoad = "stop" | "prompt" | "full";
export type PanelId = `${Taker}-${"pushed" | "loose"}`;
/** The first one shown: what a colleague gets of a branch that was never pushed. */
export const FIRST: { readonly taker: Taker; readonly loose: boolean } = { taker: "colleague", loose: true };
