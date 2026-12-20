"use client";

import { motion, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * up:    the default fade-up for text.
 * rise:  a longer, deeper rise with a slight scale, for large cards.
 * scale: settles from a little smaller, for certificate cards.
 * fade:  opacity only.
 * With reduced motion, MotionConfig drops the movement and keeps the fade.
 */
const variants: Record<"up" | "rise" | "scale" | "fade", Variants> = {
  up: { hidden: { opacity: 0, y: 22 }, shown: { opacity: 1, y: 0 } },
  rise: { hidden: { opacity: 0, y: 56, scale: 0.985 }, shown: { opacity: 1, y: 0, scale: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.955, y: 18 }, shown: { opacity: 1, scale: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
};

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
      transition={{ duration: duration ?? (variant === "rise" ? 1.05 : 0.8), ease, delay }}
    >
      {children}
    </Tag>
  );
}

const group: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } },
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
