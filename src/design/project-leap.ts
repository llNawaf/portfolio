/**
 * Straight from one project to another in the two scenes where a single window changes its form (projects-forms.css).
 * Scrolling there would drag the window through every form in between. Instead the page moves to the place at once, and the window
 * goes from the outline it has now to the one it needs. It starts from what is on the screen, so a second choice made on the
 * way carries on from there. When it lands, the scroll holds exactly the same picture and takes over again.
 */
const LEAPS: Record<string, { ms: number; via?: number }> = { morph: { ms: 950 }, vessel: { ms: 1250, via: 0.46 } };

const MOVE = "cubic-bezier(0.62, 0, 0.14, 1)";
const running = new WeakMap<HTMLElement, Animation[]>();

export const canLeap = () => (document.documentElement.getAttribute("data-projects") ?? "") in LEAPS;

export function leap(list: HTMLElement, to: number, top: number) {
  const { ms, via } = LEAPS[document.documentElement.getAttribute("data-projects")!];
  const plan: [Element, Keyframe[], KeyframeAnimationOptions?][] = [];
  const now = (el: Element, pseudo?: string) => getComputedStyle(el, pseudo);

  const outline = (el: Element, pseudoElement?: string) => {
    const from = { clipPath: now(el, pseudoElement).clipPath };
    const end = { clipPath: `var(--w${to})` };
    plan.push([el, via ? [{ ...from, easing: "cubic-bezier(0.5, 0, 0.75, 0.6)" }, { clipPath: `var(--m${to})`, offset: via, easing: "cubic-bezier(0.2, 0.4, 0.2, 1)" }, end] : [from, end], { pseudoElement, easing: via ? "linear" : MOVE }]);
  };
  outline(list, "::before");
  if (!via) outline(list, "::after");
  const ground = now(list, "::before").backgroundColor;
  plan.push([list, via ? [{ backgroundColor: ground }, { backgroundColor: ground, offset: via - 0.12 }, { backgroundColor: `var(--g${to})`, offset: via + 0.12 }, { backgroundColor: `var(--g${to})` }] : [{ backgroundColor: ground }, { backgroundColor: `var(--g${to})` }], { pseudoElement: "::before", easing: via ? "linear" : MOVE }]);

  const at = Number(list.dataset.at);
  [...list.children].forEach((item, i) => {
    outline(item.querySelector(".project-stage")!);
    const parts = (selector: string) => [...item.querySelectorAll(selector)].map((el) => ({ el, from: { opacity: now(el).opacity, transform: now(el).transform } }));
    const middle = "translate(calc(var(--ix) * var(--dir)), var(--iy)) scale(var(--z))";
    // Which way they pass each other in the small form follows the order of the projects.
    const beside = (side: 1 | -1) => `translate(calc((var(--ix) + var(--${side === 1 ? "pi" : "po"}) * ${side}) * var(--dir)), var(--iy)) scale(var(--z))`;
    const side = to > at ? 1 : -1;
    const rest = { opacity: 1, transform: "none" };
    for (const { el, from } of parts(".project-stage > :is(.drift, .project-cover)")) {
      const seen = Number(from.opacity) > 0.02;
      if (i === to) {
        const start = seen ? from : { opacity: 0, transform: middle };
        plan.push([el, via && !seen ? [{ opacity: 0, transform: beside(side) }, { opacity: 0, transform: beside(side), offset: via - 0.1 }, { opacity: 1, transform: beside(side), offset: via - 0.099 }, { opacity: 1, transform: middle, offset: via + 0.07, easing: "cubic-bezier(0.2, 0.4, 0.2, 1)" }, rest] : [start, { opacity: start.opacity, offset: 0.34 }, { opacity: 1, offset: 0.68 }, rest], { easing: via ? "linear" : MOVE }]);
      } else if (seen) {
        const end = { opacity: 0, transform: middle };
        plan.push([el, via ? [{ ...from, easing: "cubic-bezier(0.5, 0, 0.75, 0.6)" }, { opacity: 1, transform: middle, offset: via - 0.07 }, { opacity: 1, transform: beside(side === 1 ? -1 : 1), offset: via + 0.1 }, { opacity: 0, transform: beside(side === 1 ? -1 : 1), offset: via + 0.101 }, { opacity: 0, transform: beside(side === 1 ? -1 : 1) }] : [from, { opacity: 0, offset: 0.44 }, end], { easing: via ? "linear" : MOVE }]);
      } else plan.push([el, [{ opacity: 0 }, { opacity: 0 }]]);
    }
    parts(".project-body > *").forEach(({ el, from }, o) => {
      if (i === to) {
        const wait = Math.min(0.9, (via ? 0.62 : 0.46) + o * 0.05);
        const start = Number(from.opacity) > 0.02 ? from : { opacity: 0, transform: "translateY(2.25rem)" };
        plan.push([el, [start, { ...start, offset: wait, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }, rest]]);
      } else plan.push([el, [from, { opacity: 0, transform: "translateY(-1.25rem)", offset: 0.24, easing: "linear" }, { opacity: 0, transform: "translateY(-1.25rem)" }]]);
    });
  });

  const before = running.get(list) ?? [];
  const next = plan.map(([el, frames, options]) => el.animate(frames, { duration: ms, fill: "both", easing: "linear", ...options }));
  before.forEach((a) => a.cancel());
  list.dataset.leap = "";
  running.set(list, next);
  window.scrollTo({ top, behavior: "instant" });

  // Someone who scrolls on does not wait for it.
  const hurry = () => next.forEach((a) => a.updatePlaybackRate(3.5));
  window.addEventListener("wheel", hurry, { once: true, passive: true });
  Promise.allSettled(next.map((a) => a.finished)).then(() => {
    window.removeEventListener("wheel", hurry);
    if (running.get(list) !== next) return;
    // The scroll takes over underneath first; only then is the direct way taken off.
    delete list.dataset.leap;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (running.get(list) !== next) return;
      running.delete(list);
      next.forEach((a) => a.cancel());
    }));
  });
}
