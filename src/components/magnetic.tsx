"use client";

import { useEffect } from "react";
import { springs } from "@/design/springs";
import { useDesign } from "@/design/use-design";

/** Main buttons lean towards a nearby mouse and spring back. Active only with the "magnetic" button style. */
export function Magnetic() {
  const on = useDesign("buttons") === "magnetic";
  useEffect(() => {
    if (!on || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const c = new AbortController();
    const stops = [...document.querySelectorAll<HTMLElement>("main :is(a, button).press:is(.bg-ink, .border-line-strong)")].map((el) => {
      el.dataset.magnet = "";
      const s = springs(2, ([x, y]) => (el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`), { stiffness: 220, damping: 17 });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        // The button's own lean is taken out, or it would chase itself.
        s.set(0, (e.clientX - (r.left - s.values[0] + r.width / 2)) * 0.28);
        s.set(1, (e.clientY - (r.top - s.values[1] + r.height / 2)) * 0.36);
      }, { signal: c.signal, passive: true });
      el.addEventListener("pointerleave", () => (s.set(0, 0), s.set(1, 0)), { signal: c.signal });
      return () => {
        s.stop();
        el.style.translate = "";
        delete el.dataset.magnet;
      };
    });
    return () => {
      c.abort();
      stops.forEach((stop) => stop());
    };
  }, [on]);
  return null;
}
