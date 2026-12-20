"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { useEffect, useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  // The reduced-motion preference is applied once hydrated: the server cannot know it, and
  // the first client render has to match the HTML it sent. Nothing has animated by then.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <MotionConfig reducedMotion={hydrated ? "user" : "never"}>{children}</MotionConfig>
    </ThemeProvider>
  );
}
