// personal-voice at work: how the author writes is a profile, dotted; the draft runs flat under it until the rules are approved.
import { dot, GHOST, path, route, run, stop, type Point } from "@mrbogomips/components/line/drawing";

export type VoiceShape = "wide" | "narrow";
interface Shape { readonly width: number; readonly height: number; readonly level: number; readonly top: number; readonly traits: readonly (readonly [number, number])[]; readonly weight: number; readonly radius: number }
export const SHAPES: Record<VoiceShape, Shape> = {
  wide: { width: 1280, height: 120, level: 100, top: 30, traits: [[250, 560], [760, 1070]], weight: 10, radius: 22 },
  narrow: { width: 350, height: 104, level: 88, top: 32, traits: [[36, 150], [196, 310]], weight: 8, radius: 16 },
};
const FAR = 2400;

/** The line of the draft, from flat (0) to the author's own profile (1). */
export const draftAt = (shape: VoiceShape, share: number): string => {
  const { level, top, traits, radius } = SHAPES[shape];
  const up = level + (top - level) * share;
  const points: Point[] = [[-FAR, level], ...traits.flatMap(([from, to]): Point[] => [[from, level], [from, up], [to, up], [to, level]]), [FAR, level]];
  return share === 0 ? `M${-FAR} ${level}H${FAR}` : route(points, Math.min(radius, Math.abs(level - up) / 2));
};
export const drawVoice = (shape: VoiceShape, marks: readonly string[]): string => {
  const { level, top, traits, radius, width, weight } = SHAPES[shape];
  return traits.map(([from, to]) => run([[from, level - 12], [from, top], [to, top], [to, level - 12]], radius, GHOST)).join("")
    + path(draftAt(shape, 0), "ln", "data-line")
    + traits.map(([from, to], i) => `<g class="trait-stop">${stop((from + to) / 2, top, weight)}</g><text class="fig__t fig__t--strong" x="${(from + to) / 2}" y="${top - 16}" text-anchor="middle">${marks[i]}</text>`).join("")
    + dot(shape === "wide" ? 120 : 12, level, weight * 1.25).replace("/>", " data-dot/>");
};
