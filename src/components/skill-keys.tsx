"use client";

import { useEffect, useRef } from "react";
import { useDesign } from "@/design/use-design";

const REACH = 110;
/** Layouts with physical behaviour, in skill-lab.ts. */
const LAB = ["milled", "fluid", "network", "marquee", "shelf", "swatches", "swiss", "magnets"];

/**
 * Keyboard and pointer behaviour for the technology list. The whole list is one Tab stop and the
 * arrow keys move through it (each technology shows its brand colour while focused). In the dock,
 * icons grow as the pointer nears them.
 */
export function SkillKeys({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const layout = useDesign("skills");

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const keys = [...el.querySelectorAll<HTMLElement>(".tech")];
    const own = (k: HTMLElement) => keys.forEach((other) => (other.tabIndex = other === k ? 0 : -1));
    own(keys[0]);
    // Typing a letter jumps to the next technology that starts with it.
    const letter = (e: KeyboardEvent, at: number) => {
      if (e.key.length !== 1 || e.key === " " || e.ctrlKey || e.metaKey || e.altKey) return -1;
      const from = [...keys.keys()].map((i) => (at + 1 + i) % keys.length);
      return from.find((i) => keys[i].textContent!.trim().toLowerCase().startsWith(e.key.toLowerCase())) ?? -1;
    };
    const onKey = (e: KeyboardEvent) => {
      const at = keys.indexOf(e.target as HTMLElement);
      if (at < 0) return;
      const forward = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = forward === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
      const to = e.key === forward || e.key === "ArrowDown" ? at + 1 : e.key === back || e.key === "ArrowUp" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? keys.length - 1 : letter(e, at);
      if (!keys[to]) return;
      e.preventDefault();
      own(keys[to]);
      keys[to].focus();
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || layout !== "dock" || !window.matchMedia("(min-width: 77rem) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const keys = [...el.querySelectorAll<HTMLElement>(".tech")];
    let centers: number[] | null = null;
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      centers = null;
      keys.forEach((k) => (k.style.transform = ""));
    };
    const move = (e: PointerEvent) => {
      const dock = keys[0].closest(".skills")!.getBoundingClientRect();
      if (e.pointerType !== "mouse" || e.clientY < dock.top - 24 || e.clientY > dock.bottom) return reset();
      // Measured once per visit, before anything is scaled.
      centers ??= keys.map((k) => k.getBoundingClientRect()).map((r) => r.left + r.width / 2);
      const at = centers;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        keys.forEach((k, i) => {
          const near = Math.max(0, 1 - Math.abs(e.clientX - at[i]) / REACH);
          k.style.transform = near ? `translateY(${-6 * near}px) scale(${1 + 0.45 * near * near})` : "";
        }),
      );
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", reset);
    return () => {
      reset();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [layout]);

  useEffect(() => {
    const el = root.current;
    if (!el || !LAB.includes(layout)) return;
    let stop: (() => void) | undefined;
    let gone = false;
    let timer: number | undefined;
    let setup: (() => void) | undefined;
    import("./skill-lab").then(({ lab }) => {
      if (gone) return;
      setup = () => {
        stop?.();
        stop = lab[layout](el, [...el.querySelectorAll<HTMLElement>(".tech:not([data-clone] *)")]);
      };
      setup();
    });
    // Measured layouts start again when the width settles.
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setup?.(), 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      gone = true;
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      stop?.();
    };
  }, [layout]);

  return (
    <div ref={root} className="skills-root">
      {/* A large display of the current technology, used by the Swiss and dock layouts. */}
      <div className="skill-stage" aria-hidden />
      {children}
    </div>
  );
}
