"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/** Moves its content a few pixels against the scroll while it crosses the screen. Transform only. */
export function Parallax({ children, distance = 22, className }: { children: React.ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Strength 1 on the server and the first client render (so they match), 0 with reduced motion.
  const strength = useMotionValue(1);
  useEffect(() => strength.set(reduce ? 0 : 1), [reduce, strength]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(() => strength.get() * distance * (1 - 2 * scrollYProgress.get()));
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
