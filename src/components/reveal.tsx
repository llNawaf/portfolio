"use client";

import { motion, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * One motion language, taken from the monogram's carving:
 * up:    text rises a short way.
 * rise:  large cards rise while a clip opens upward, as if carved out of the page.
 * card:  the same, shorter, for the skill groups.
 * scale: settles from a little smaller, for certificate cards (unchanged).
 * fade:  opacity only.
 * The clip is removed once shown so hover shadows are not cut. With reduced motion,
 * MotionConfig drops the movement and globals.css drops the clip; the fade stays.
 */
const carve = (y: number, cut: number): Variants => ({
  hidden: { opacity: 0, y, clipPath: `inset(0% 0% ${cut}% 0%)` },
  shown: { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", transitionEnd: { clipPath: "none" } },
});
const variants: Record<"up" | "rise" | "card" | "scale" | "fade", Variants> = {
  up: { hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } },
  rise: carve(44, 16),
  card: carve(26, 10),
  scale: { hidden: { opacity: 0, scale: 0.955, y: 18 }, shown: { opacity: 1, scale: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
};

/** Content waits this long after its section heading starts, so the two read in sequence. */
const AFTER_HEADING = 0.18;

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: keyof typeof variants;
  duration?: number;
  /** Render as a list item when the reveal sits directly inside a list. */
  as?: "div" | "li";
};

export function Reveal({ children, className, delay = 0, variant = "up", duration, as = "div" }: Props) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      data-reveal
      className={className}
      variants={variants[variant]}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: duration ?? (variant === "rise" ? 1.1 : variant === "card" ? 0.95 : 0.8), ease, delay: AFTER_HEADING + delay }}
    >
      {children}
    </Tag>
  );
}

// Tags arrive just after their card has opened, in a quick, light sequence.
const group: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.03, delayChildren: AFTER_HEADING + 0.32 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

/** A list whose items arrive one after another (technology chips). */
export function StaggerList({ children, className, ...rest }: React.ComponentProps<"ul">) {
  return (
    <motion.ul
      data-reveal
      className={className}
      variants={group}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      {...(rest as object)}
    >
      {children}
    </motion.ul>
  );
}

export function StaggerItem({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <motion.li data-reveal variants={item} className={className} style={style}>
      {children}
    </motion.li>
  );
}
