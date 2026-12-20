"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Section heading entrance: the index fades in, its accent line draws, then the title rises
 * out of a mask. With reduced motion, MotionConfig keeps only the fades.
 */
export function HeadingReveal({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, margin: "0px 0px -12% 0px" }} data-reveal>
      <p aria-hidden className="flex items-center gap-3">
        <motion.span
          data-reveal
          className="num"
          variants={{ hidden: { opacity: 0, y: 6 }, shown: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, ease }}
        >
          {index}
        </motion.span>
        <motion.span
          data-reveal
          className="h-0.5 w-10 origin-left rounded-full bg-accent/70 rtl:origin-right"
          variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
        />
      </p>
      {/* Padding inside the mask leaves room for ascenders, Arabic marks and descenders. */}
      <div className="mt-3 overflow-hidden pb-[0.14em] pt-[0.1em] text-[clamp(2.25rem,4.6vw,3.6rem)] leading-none rtl:-mb-[0.31em] rtl:pb-[0.45em]">
        <motion.h2
          data-reveal
          id={`${id}-title`}
          className="display max-w-3xl text-[clamp(2.25rem,4.6vw,3.6rem)] text-ink text-balance"
          variants={{ hidden: { y: "105%", opacity: 0 }, shown: { y: "0%", opacity: 1 } }}
          transition={{ duration: 1, ease, delay: 0.1 }}
        >
          {title}
        </motion.h2>
      </div>
    </motion.div>
  );
}
