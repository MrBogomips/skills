// The line through a round of questions: it runs under the answer that was given, and changes lane between one question and
// the next. In pixels of a 16-pixel rem, like round.css.
import { route } from "@mrbogomips/components/line/drawing";

/** Between two columns. */
export const GAP = 64;
/** An answer is as high as this, with its lane at the foot. */
const ANSWER = 112;
const LANE = 10;
export const JOINT_HEIGHT = 2 * ANSWER;

export const laneOf = (answer: number): number => ANSWER * (answer + 1) - LANE / 2;

/** From one lane to another, at heights that may lie between the two. */
export const joint = (from: number, to: number): string => {
  const middle = GAP / 2;
  return Math.abs(to - from) < 1 ? `M0 ${from}H${GAP}` : route([[0, from], [middle, from], [middle, to], [GAP, to]], 20);
};
