"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const watch = (notify: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", notify);
  return () => m.removeEventListener("change", notify);
};
/** Nothing moves by itself for visitors who asked for less motion. */
export const useReducedMotion = () => useSyncExternalStore(watch, () => window.matchMedia(QUERY).matches, () => false);

/**
 * When the certificate gallery should wait. The time itself is the progress mark's own CSS animation (certs-lab.css):
 * it fills, and its end turns the gallery, so the two cannot drift apart. This only sets data-hold, which pauses it.
 */
export function useGalleryHold(list: React.RefObject<HTMLUListElement | null>, tools: React.RefObject<HTMLDivElement | null>, on: boolean) {
  const mouse = useRef({ x: NaN, y: NaN });

  useEffect(() => {
    const el = list.current;
    const bar = tools.current;
    if (!on || !el || !bar) return;
    const reasons = new Set<string>(["away"]);
    const hold = (reason: string, yes: boolean) => {
      if (yes) reasons.add(reason);
      else reasons.delete(reason);
      bar.toggleAttribute("data-hold", reasons.size > 0);
    };
    hold("hidden", document.hidden);

    const seen = new IntersectionObserver(
      ([e]) => {
        hold("away", !e.isIntersecting);
        if (!e.isIntersecting) hold("hover", false);
      },
      { threshold: 0.35 },
    );
    seen.observe(el);

    // Hovering is the visitor reaching for a card. A mouse that the page scrolled underneath has not moved.
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const { x, y } = mouse.current;
      mouse.current = { x: e.clientX, y: e.clientY };
      if (Number.isNaN(x) || (x === e.clientX && y === e.clientY)) return;
      hold("hover", el.contains(e.target as Node));
    };
    const leave = () => hold("hover", false);
    const press = (e: PointerEvent) => hold("press", el.contains(e.target as Node));
    const release = () => hold("press", false);
    const inside = (n: EventTarget | null) => n instanceof Node && (el.contains(n) || bar.contains(n));
    const focus = (e: FocusEvent) => hold("focus", inside(e.target) && (e.target as Element).matches(":focus-visible"));
    const blur = (e: FocusEvent) => !inside(e.relatedTarget) && hold("focus", false);
    const visible = () => hold("hidden", document.hidden);
    // A certificate, or the CV, is open.
    const dialog = () => hold("dialog", Boolean(document.querySelector("dialog[open]")));
    const opened = () => requestAnimationFrame(dialog);

    window.addEventListener("pointermove", move, { passive: true, capture: true });
    el.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    document.addEventListener("focusin", focus);
    document.addEventListener("focusout", blur);
    document.addEventListener("visibilitychange", visible);
    document.addEventListener("click", opened);
    document.addEventListener("close", dialog, true);
    return () => {
      seen.disconnect();
      window.removeEventListener("pointermove", move, { capture: true });
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("focusout", blur);
      document.removeEventListener("visibilitychange", visible);
      document.removeEventListener("click", opened);
      document.removeEventListener("close", dialog, true);
    };
  }, [list, tools, on]);
}
