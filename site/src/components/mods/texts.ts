// The words of the home, by language. The Italian file is the source; the English one has the same shape.
import type { Lang } from "../home/text";
import { TEXT as en } from "./text.en";
import { TEXT as it, type ModsText, type Piece, type Plugin, type PluginId } from "./text.it";
export const MODS: Record<Lang, ModsText> = { en, it };
export const pluginOf = (lang: Lang, id: PluginId): Plugin => MODS[lang].plugins.find((plugin) => plugin.id === id)!;

const escape = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
/** A line of a sample text as HTML: what was taken out, what was put in, code. */
export const pieces = (line: readonly Piece[]): string => line.map((piece) => typeof piece === "string" ? escape(piece)
  : "out" in piece ? `<del>${escape(piece.out)}</del>` : "in" in piece ? `<ins>${escape(piece.in)}</ins>` : `<code translate="no">${escape(piece.code)}</code>`).join("");
