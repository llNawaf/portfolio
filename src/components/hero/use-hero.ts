"use client";

import { useEffect, useRef } from "react";
import { useDesign } from "@/design/use-design";

/**
 * Runs `start` while this design is the one on the page and it is on screen, and what it returns when either ends.
 * `calm` is true with reduced motion: show the finished state, move nothing.
 * `watched` is what has to be on screen, when that is not the element itself: one that starts out of view would never be let in.
 */
export function useHero(id: string, root: React.RefObject<HTMLElement | null>, start: (el: HTMLElement, calm: boolean) => (() => void) | void, watched?: (el: HTMLElement) => HTMLElement) {
  const on = useDesign("hero") === id;
  const run = useRef(start);
  run.current = start;
  const where = useRef(watched);
  useEffect(() => {
    const el = root.current;
    if (!on || !el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop: (() => void) | void;
    const observer = new IntersectionObserver(([e]) => {
      stop?.();
      stop = e.isIntersecting ? run.current(el, calm) : undefined;
    });
    observer.observe(where.current?.(el) ?? el);
    return () => {
      observer.disconnect();
      stop?.();
    };
  }, [on, root]);
}

/** What is left of the opening mark's time on a first visit, in milliseconds (html[data-splash] --intro in hero.css). */
export const introMs = () => (document.documentElement.hasAttribute("data-splash") ? Math.max(0, 1050 - performance.now()) : 0);
