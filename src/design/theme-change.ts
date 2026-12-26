import { flushSync } from "react-dom";
import { ATTR } from "./config";
import { prefersReduced } from "./morph";

/**
 * Switching between light and dark, for the button in the navigation bar. The browser holds a picture of the
 * old theme while the page changes underneath, and one effect uncovers the new one: every surface, border and shadow
 * changes together, and nothing on the page moves. Which effect: html[data-theme-change].
 */
type Effect = { frames: PropertyIndexedKeyframes; ms: number; easing: string; css?: Record<string, string> };

const GLIDE = "cubic-bezier(0.65, 0, 0.35, 1)";

function effect(name: string, from: DOMRect | undefined): Effect {
  const rtl = document.documentElement.dir === "rtl";
  if (name === "wipe") return { frames: { clipPath: [rtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", "inset(0 0 0 0)"] }, ms: 720, easing: GLIDE };
  if (name === "down") return { frames: { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"] }, ms: 900, easing: GLIDE };
  if (name === "fade") return { frames: { opacity: [0, 1] }, ms: 420, easing: "ease-in-out" };
  if (name === "dissolve") {
    // A wide, soft edge crossing the page on a diagonal: the mask is three pages large and slides over.
    const mask = `linear-gradient(${rtl ? 245 : 115}deg, #000 34%, transparent 64%)`;
    const [a, b] = rtl ? ["0% 100%", "100% 0%"] : ["100% 100%", "0% 0%"];
    return { frames: { maskPosition: [a, b], webkitMaskPosition: [a, b] }, ms: 950, easing: "cubic-bezier(0.45, 0, 0.35, 1)", css: { "--theme-mask": mask } };
  }
  const x = from ? from.left + from.width / 2 : window.innerWidth / 2;
  const y = from ? from.top + from.height / 2 : 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  return { frames: { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, ms: 650, easing: GLIDE };
}

/** `change` sets the new theme; `from` is the control it opens from. */
export function changeTheme(change: () => void, from?: Element | null) {
  const root = document.documentElement;
  // From now on the sun and moon animate between states (.theme-anim in globals.css).
  root.classList.add("theme-anim");
  const name = root.getAttribute(ATTR.themeChange) ?? "circle";
  if (name === "instant" || !document.startViewTransition || prefersReduced()) return change();
  const { frames, ms, easing, css } = effect(name, from?.getBoundingClientRect());
  for (const [k, v] of Object.entries(css ?? {})) root.style.setProperty(k, v);
  root.dataset.changing = name;
  const transition = document.startViewTransition(() => flushSync(change));
  transition.ready.then(() => root.animate(frames, { duration: ms, easing, fill: "both", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
  transition.finished.finally(() => {
    // A newer change may already have started.
    if (root.dataset.changing === name) delete root.dataset.changing;
  });
}
