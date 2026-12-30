// The folder beside the day: it grows while the reader goes down, and is put away when the work is closed.
import { all, one } from "@mrbogomips/components/line/dom";
export function initStory(): void {
  const [host, tree] = [one("[data-story]"), one("[data-tree]")];
  if (!host || !tree) return;
  const moments = all("[data-moment]", host), files = all("li", tree), folder = one("[data-folder]", tree)!, clock = one("[data-clock]", tree)!;
  let now = -1;
  const show = (at: number): void => {
    if (at === now) return;
    now = at;
    moments.forEach((moment, i) => moment.classList.toggle("is-now", i === at));
    files.forEach((file) => {
      const from = Number(file.dataset.from);
      file.hidden = from > at;
      file.classList.toggle("is-new", from === at);
      file.classList.toggle("is-touched", file.dataset.touched!.split(" ").includes(String(at)));
    });
    folder.textContent = at >= Number(tree.dataset.closed) ? folder.dataset.archived! : folder.dataset.open!;
    clock.textContent = one(".hour__at", moments[at]!)!.textContent;
  };
  const read = (): void => { const line = innerHeight * 0.42; show(Math.max(0, moments.findLastIndex((moment) => moment.getBoundingClientRect().top < line))); };
  addEventListener("scroll", read, { passive: true });
  addEventListener("resize", read);
  read();
}
