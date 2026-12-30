// The words of the pages of the method, by language. The Italian file is the source; the English one has the same shape.
import type { Lang } from "../home/text";
import { DAY as dayEn } from "./day.en";
import { DAY as dayIt } from "./day.it";
import { TEXT as en } from "./text.en";
import { TEXT as it, type MethodText } from "./text.it";
export const METHOD: Record<Lang, MethodText> = { en, it };
export const DAY = { en: dayEn, it: dayIt };
