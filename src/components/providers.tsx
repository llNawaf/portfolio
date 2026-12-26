"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";
import { Magnetic } from "./magnetic";
import { RevealObserver } from "./reveal-observer";

export function Providers({ children }: { children: React.ReactNode }) {
  // The reduced-motion preference is applied once hydrated: the server cannot know it, and
  // the first client render has to match the HTML it sent. Nothing has animated by then.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  // Touch screens have no hover: a tap on a technology tag shows its brand colours for a moment.
  useEffect(() => {
    let current: HTMLElement | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const clear = () => {
      current?.removeAttribute("data-pressed");
      current = null;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const tag = (e.target as Element | null)?.closest<HTMLElement>(".tech");
      clearTimeout(timer);
      clear();
      if (!tag) return;
      current = tag;
      tag.setAttribute("data-pressed", "");
      timer = setTimeout(clear, 1400);
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      clearTimeout(timer);
    };
  }, []);
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <MotionConfig reducedMotion={hydrated ? "user" : "never"}>{children}</MotionConfig>
      <RevealObserver />
      <Magnetic />
    </ThemeProvider>
  );
}
