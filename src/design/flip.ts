import { flushSync } from "react-dom";
import { prefersReduced } from "./morph";

/**
 * Runs a layout change and glides each element from where it is on screen now (even midway through
 * an earlier glide) to its new place. Pointer input is never blocked.
 */
export function flip(elements: HTMLElement[], change: () => void, resize = true) {
  if (prefersReduced()) return flushSync(change);
  const first = elements.map((el) => el.getBoundingClientRect());
  flushSync(change);
  elements.forEach((el) => el.getAnimations().forEach((a) => a.id === "flip" && a.cancel()));
  const last = elements.map((el) => el.getBoundingClientRect());
  const css = getComputedStyle(document.documentElement);
  // The build may write 620ms as .62s.
  const time = css.getPropertyValue("--m-morph").trim();
  const duration = (parseFloat(time) || 600) * (/\ds$/.test(time) ? 1000 : 1);
  const easing = css.getPropertyValue("--ease").trim() || "ease-out";
  elements.forEach((el, i) => {
    const [a, b] = [first[i], last[i]];
    if (!a.width || !b.width || (a.x === b.x && a.y === b.y && a.width === b.width)) return;
    const scale = resize ? ` scale(${a.width / b.width}, ${a.height / b.height})` : "";
    const animation = el.animate([{ transformOrigin: "0 0", transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)${scale}` }, { transformOrigin: "0 0", transform: "none" }], { duration, easing, delay: Math.min(i, 8) * 8, fill: "backwards" });
    animation.id = "flip";
  });
}
