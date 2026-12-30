// The map: one node at a time, the one of the address.
import { all, one } from "@mrbogomips/components/line/dom";
const TRAIL = 6;
export function initGraph(): void {
  const host = one("[data-graph]");
  if (!host) return;
  const nodes = new Map(all("[data-node]", host).map((node) => [node.id, node]));
  const [list, trail] = [one<HTMLDetailsElement>("[data-all]", host)!, one("[data-trail]", host)!];
  let seen: string[] = [];
  const show = (focus: boolean): void => {
    const id = decodeURIComponent(location.hash.slice(1));
    const at = nodes.has(id) ? id : host.dataset.first!;
    nodes.forEach((node, key) => { node.hidden = key !== at; });
    list.open = false;
    seen = seen.includes(at) ? seen.slice(0, seen.indexOf(at) + 1) : [...seen, at].slice(-TRAIL);
    trail.replaceChildren(...seen.map((key) => {
      const [item, link] = [document.createElement("li"), document.createElement("a")];
      link.href = `#${key}`; link.textContent = nodes.get(key)!.dataset.name!; link.translate = false;
      if (key === at) link.setAttribute("aria-current", "true");
      item.append(link);
      return item;
    }));
    if (!focus) return;
    one(`#${CSS.escape(at)}-name`)!.focus({ preventScroll: true });
    if (host.getBoundingClientRect().top < 0 || host.getBoundingClientRect().top > innerHeight / 2) host.scrollIntoView({ block: "start" });
  };
  // An address that is not a node, such as the one of "skip to the text", leaves the map where it is.
  addEventListener("hashchange", () => { const id = decodeURIComponent(location.hash.slice(1)); if (!id || nodes.has(id)) show(true); });
  // The node already shown is a choice too: its address does not change, so the list closes by itself.
  list.addEventListener("click", (event) => { if ((event.target as Element).closest("a")) list.open = false; });
  host.addEventListener("keydown", (event) => {
    if (!/^Arrow/.test(event.key) || (event.target as Element).closest("details, nav")) return;
    const node = all("[data-node]", host).find((candidate) => !candidate.hidden)!;
    const columns = all("[data-column]", node).map((column) => all("a", column)).filter((links) => links.length > 0);
    if (columns.length === 0) return;
    const column = columns.findIndex((links) => links.includes(event.target as HTMLElement));
    const row = column < 0 ? -1 : columns[column]!.indexOf(event.target as HTMLElement);
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const down = event.key === "ArrowDown" || event.key === "ArrowUp";
    const to = column < 0 ? columns.at(step > 0 ? 0 : -1)! : down ? columns[column]! : columns[(column + step + columns.length) % columns.length]!;
    event.preventDefault();
    to[column < 0 ? 0 : down ? (row + step + to.length) % to.length : Math.min(row, to.length - 1)]!.focus();
  });
  show(location.hash.length > 1);
}
