"use client";

import { motion, type Variants } from "motion/react";
import { hmsContainers, pipelineStages } from "@/content/site";

const list: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } };
const row: Variants = {
  hidden: { opacity: 0, y: 6 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const inView = { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.6 } } as const;

/** The stages and job names from the project's .gitlab-ci.yml. No run status is shown: the pipeline has not run yet. */
export function PipelineCard() {
  return (
    <div dir="ltr" className="rounded-2xl border border-line bg-surface/95 p-4 text-start shadow-lifted backdrop-blur-md">
      <p className="font-mono text-[10.5px] text-ink-faint">.gitlab-ci.yml</p>
      <motion.ol variants={list} {...inView} className="mt-3 space-y-2">
        {pipelineStages.map((stage) => (
          <motion.li data-reveal variants={row} key={stage.stage} className="grid grid-cols-[3.4rem_1fr] items-start gap-2">
            <span className="pt-1 font-mono text-[10px] uppercase tracking-wider text-accent-text">{stage.stage}</span>
            <span className="flex flex-wrap gap-1">
              {stage.jobs.map((job) => (
                <span key={job} className="rounded-md border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-ink-soft">
                  {job}
                </span>
              ))}
            </span>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}

/** `docker compose ps` from the local run the recording was made on. */
export function ContainersCard() {
  return (
    <div dir="ltr" className="rounded-2xl bg-[#0a1314]/95 p-3.5 text-start shadow-lifted ring-1 ring-white/10 backdrop-blur-md">
      <p className="font-mono text-[10px] text-white/40">
        <span className="text-[#dc8e66]">$</span> docker compose ps
      </p>
      <motion.ul variants={list} {...inView} className="mt-2 space-y-1">
        {hmsContainers.map((c) => (
          <motion.li data-reveal variants={row} key={c.service} className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 rounded-full bg-[#94c9a6] opacity-0 previewing:opacity-60 previewing:motion-safe:animate-ping [animation-duration:2.4s]" />
              <span className="relative size-1.5 rounded-full bg-[#94c9a6]" />
            </span>
            <span className="w-10 text-[#f1ebe0]">{c.service}</span>
            <span className="text-white/50">{c.status}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
