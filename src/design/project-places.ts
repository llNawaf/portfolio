import { prefersReduced } from "./morph";
import { canLeap, leap } from "./project-leap";

/**
 * The project scenes (app/design/projects-new.css, projects-forms.css) hold the screen while the page is scrolled: every project has a place along
 * that distance instead of a place on the page. The styles say whether a scene is on, with --scene; narrow and short screens,
 * reduced motion and older browsers get an ordinary page.
 */
const SCENES: Record<string, { first: number; step: number; before?: number }> = {
  // Shares of the held distance, the same numbers as in the stylesheet. `before`: nothing is chosen yet (the wall seen whole).
  "projects-window": { first: 0.03, step: 0.235 },
  "projects-wall": { first: 0.17, step: 0.2, before: 0.075 },
  "projects-casebook": { first: 0.12, step: 0.21 },
  "projects-morph": { first: 0.03, step: 0.235 },
  "projects-gather": { first: 0.03, step: 0.235 },
  "projects-vessel": { first: 0.03, step: 0.235 },
  "projects-wallflow": { first: 0.1, step: 0.2 },
  "projects-folio": { first: 0.12, step: 0.21 },
};

export const isScene = (layout: string) => layout in SCENES;

const current = () => `projects-${document.documentElement.getAttribute("data-projects")}`;

function measure(list: HTMLElement) {
  const scene = SCENES[current()];
  if (!scene || getComputedStyle(list).getPropertyValue("--scene").trim() !== "1") return null;
  const box = list.getBoundingClientRect();
  return { ...scene, top: box.top + window.scrollY, way: box.height - window.innerHeight };
}

/** The scroll position where project `i` is shown, or null while there is no scene. */
export function placeOf(list: HTMLElement, i: number) {
  const s = measure(list);
  return s && s.top + (s.first + i * s.step) * s.way;
}

/** The project shown now: the nearest place. -1 before the first; null while there is no scene. */
export function projectAt(list: HTMLElement) {
  const s = measure(list);
  if (!s) return null;
  const at = (window.scrollY - s.top) / s.way;
  if (at < (s.before ?? -Infinity)) return -1;
  return Math.min(list.children.length - 1, Math.max(0, Math.round((at - s.first) / s.step)));
}

/** To project `i`, the way its scene does it: along the scroll, or straight there. False while there is no scene. */
export function goTo(list: HTMLElement, i: number) {
  const top = placeOf(list, i);
  if (top === null) return false;
  if (canLeap()) leap(list, i, top);
  // The five windows change places by themselves; the page only has to be told which one is wanted.
  else window.scrollTo({ top, behavior: prefersReduced() || current() === "projects-gather" ? "instant" : "smooth" });
  return true;
}
