import { MONOGRAM_BLOCK, MONOGRAM_LOWER, MONOGRAM_UPPER } from "./monogram";

/**
 * Shown once per browser session (see SPLASH_SCRIPT), never with reduced motion, and never
 * waits for loading: it is plain HTML and CSS, so it starts on the first paint and is gone
 * after about 1.4 s whatever the network does.
 *
 * The block rises, the two counters cut the N into it (the same carving the section reveals
 * use), a clay line draws beneath, then the cover opens as a circle from the mark, the shape
 * the theme change uses, while the hero begins.
 */
export function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-mark">
        <svg viewBox="10 10 44 44" overflow="hidden">
          <path className="splash-block" d={MONOGRAM_BLOCK} />
          <path className="splash-cut splash-cut-a" d={MONOGRAM_UPPER} />
          <path className="splash-cut splash-cut-b" d={MONOGRAM_LOWER} />
        </svg>
        <span className="splash-line" />
      </div>
    </div>
  );
}

/** Runs before the first paint: marks the page for the splash on the session's first visit. */
export const SPLASH_SCRIPT = `try{var d=document.documentElement;if(!sessionStorage.getItem("nw-splash")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-splash","");sessionStorage.setItem("nw-splash","1")}}catch(e){}`;
