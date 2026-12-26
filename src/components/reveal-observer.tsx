"use client";

import { useEffect } from "react";
import { useDesign } from "@/design/use-design";

/** Faster than this (pixels per millisecond) is a flick past, not reading. */
const FLICK = 1.4;

/**
 * Shows each [data-reveal] once, when it first comes into view. Nothing is hidden again.
 * While the page is moving fast, entrances are cut short so nobody waits for them.
 */
export function RevealObserver() {
  // The staged styles wait until a part is properly on the screen, so its first moments are seen.
  const edge = useDesign("scrollStyle") === "original" ? "-4%" : "-13%";
  useEffect(() => {
    let speed = 0;
    let last = { y: window.scrollY, t: performance.now() };
    const onScroll = () => {
      const now = { y: window.scrollY, t: performance.now() };
      const dt = now.t - last.t;
      // A pause between two scrolls is not speed.
      speed = dt > 200 ? 0 : speed * 0.5 + (Math.abs(now.y - last.y) / Math.max(dt, 8)) * 0.5;
      last = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const quick = speed > FLICK && performance.now() - last.t < 200;
          target.toggleAttribute("data-quick", quick);
          target.setAttribute("data-shown", "");
          observer.unobserve(target);
        }
      },
      // Everything above the screen counts too, so a jump down the page leaves nothing hidden behind it.
      { rootMargin: `100000px 0px ${edge} 0px` },
    );
    const watch = () => document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => observer.observe(el));
    watch();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [edge]);
  return null;
}
