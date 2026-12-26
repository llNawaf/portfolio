import { flushSync } from "react-dom";

export const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs a layout change while the real elements ([data-vt] inside `scope`) travel from their old
 * place to the new one, using the browser's View Transitions. Without support, or with reduced
 * motion, the change is immediate.
 */
export function morph(scope: ParentNode, change: () => void) {
  if (!document.startViewTransition || prefersReduced()) return flushSync(change);
  const parts = [...scope.querySelectorAll<HTMLElement>("[data-vt]")];
  parts.forEach((el) => {
    el.style.viewTransitionName = el.dataset.vt!;
    if (/cert|project|skill/.test(el.dataset.vt!)) el.style.setProperty("view-transition-class", "card");
  });
  document.documentElement.classList.add("morphing");
  const transition = document.startViewTransition(() => flushSync(change));
  transition.finished.finally(() => {
    parts.forEach((el) => (el.style.viewTransitionName = ""));
    document.documentElement.classList.remove("morphing");
  });
  transition.ready.catch(() => {});
}
