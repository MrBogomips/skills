// The reader's hand on the moments of the day. What the page says without scripts is the state each part starts from.
import { one } from "@mrbogomips/components/line/dom";
import { initGate } from "./play-gate";
import { initRelay } from "./play-relay";
import { initRound } from "./play-round";
import { initVerdict } from "./play-verdict";

export function initHome(): void {
  const parts = [
    ["[data-round]", initRound], ["[data-relay]", initRelay],
    ["[data-done]", initVerdict], ["[data-gate]", initGate],
  ] as const;
  for (const [selector, init] of parts) {
    const host = one(selector);
    if (host) init(host);
  }
}
