"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Two soft colour fields and a faint grid, drifting slowly with scroll. */
export function HeroBackdrop() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const slow = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 140]);
  const slower = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 70]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y: slow }}
        className="absolute -top-40 end-[-12rem] size-[38rem] rounded-full bg-accent/[0.13] blur-[110px] dark:bg-accent/[0.1]"
      />
      <motion.div
        style={{ y: slower }}
        className="absolute top-24 start-[-16rem] size-[34rem] rounded-full bg-sage/[0.14] blur-[120px] dark:bg-sage/[0.12]"
      />
      <div
        className="absolute inset-0 opacity-[0.55] dark:opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 75%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
