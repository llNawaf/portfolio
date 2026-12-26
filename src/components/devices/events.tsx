"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cloudtrailEvaluation as evaluation, pick, sampleEvents, type Locale } from "@/content/site";
import { usePreview } from "../preview";

export type EventsLabels = {
  events: string;
  evaluation: string;
  illustration: string;
  validation: string;
  test: string;
  workflow: [string, string, string];
};

const VIEW_MS = 6500;
const ease = [0.22, 1, 0.36, 1] as const;

function EventsView({ run, reduce }: { run: number; reduce: boolean }) {
  return (
    <div className="font-mono text-[10.5px] sm:text-[11.5px]">
      <div className="grid grid-cols-[6.4rem_minmax(0,1fr)_4.2rem] gap-3 px-3 pb-2 text-white/60 sm:grid-cols-[7rem_8.6rem_minmax(0,1fr)_4.2rem]">
        <span>eventName</span>
        <span>eventSource</span>
        <span className="hidden truncate sm:block">userIdentity.type</span>
        <span className="text-end">label</span>
      </div>
      {sampleEvents.map((e, i) => (
        <motion.div
          key={`${run}-${i}`}
          initial={reduce ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease, delay: i * 0.12 }}
          className="relative grid grid-cols-[6.4rem_minmax(0,1fr)_auto] items-center gap-3 overflow-hidden rounded-lg px-3 py-2.5 text-white/75 odd:bg-white/[0.025] sm:grid-cols-[7rem_8.6rem_minmax(0,1fr)_4.2rem]"
        >
          {/* A scan line passes over each row before its label is assigned (previews only). */}
          {reduce ? null : (
            <motion.span
              aria-hidden
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "200%", opacity: [0, 1, 0] }}
              transition={{ duration: 0.7, ease: "easeInOut", delay: 0.7 + i * 0.32 }}
              className="pointer-events-none absolute inset-y-0 start-0 w-1/2 motion-reduce:hidden bg-[linear-gradient(90deg,transparent,rgb(143_179_176/0.14),transparent)]"
            />
          )}
          <span className="truncate text-[#f1ebe0]">{e.event}</span>
          <span className="truncate text-white/50">{e.source}.amazonaws.com</span>
          <span className="hidden truncate text-white/50 sm:block">{e.identity}</span>
          <span className="text-end">
            <motion.span
              initial={reduce ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease, delay: 1.15 + i * 0.32 }}
              className={`inline-block rounded-full px-2 py-0.5 text-[10px] ${
                e.label === "attack" ? "bg-[#dc8e66]/15 text-[#e7a17c]" : "bg-[#8fb3b0]/12 text-[#a9c9c6]"
              }`}
            >
              {e.label}
            </motion.span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function EvaluationView({ run, reduce, labels, locale }: { run: number; reduce: boolean; labels: EventsLabels; locale: Locale }) {
  const steps = [
    `${evaluation.development.toLocaleString("en-US")} ${labels.workflow[0]}`,
    evaluation.model,
    `${evaluation.test.toLocaleString("en-US")} ${labels.workflow[1]}`,
  ];
  return (
    <div className="px-1 pt-1 font-mono text-[9.5px] sm:text-[11.5px]">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
        {steps.map((s, i) => (
          <motion.li
            key={`${run}-${i}`}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease, delay: i * 0.25 }}
            className="flex items-center gap-1.5"
          >
            {i > 0 ? <span className="text-white/25">→</span> : null}
            <span className={`rounded-md px-1.5 py-0.5 sm:px-2 sm:py-1 ${i === 2 ? "bg-[#dc8e66]/12 text-[#e7a17c]" : "bg-white/[0.05] text-white/70"}`}>{s}</span>
          </motion.li>
        ))}
      </ol>
      <p className="mt-2 font-sans text-[10.5px] leading-snug text-white/60" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
        {labels.workflow[2]}
      </p>

      <div className="mt-3 flex items-center gap-4 font-sans text-[10.5px] text-white/50" dir={locale === "ar" ? "rtl" : "ltr"}>
        <span className="inline-flex items-center gap-1.5" lang={locale}>
          <span className="size-2 rounded-full bg-[#8fb3b0]" />
          {labels.validation}
        </span>
        <span className="inline-flex items-center gap-1.5" lang={locale}>
          <span className="size-2 rounded-full bg-[#dc8e66]" />
          {labels.test}
        </span>
      </div>

      <div className="mt-2.5 space-y-2.5" dir={locale === "ar" ? "rtl" : "ltr"}>
        {evaluation.metrics.map((m, i) => (
          <div key={m.name.en} className="grid grid-cols-[4.6rem_1fr_3.3rem] items-center gap-x-2.5">
            <span className="font-sans text-[11px] text-white/65" lang={locale}>
              {pick(m.name, locale)}
            </span>
            <span className="space-y-1">
              {(["validation", "test"] as const).map((k) => (
                <span key={k} className="block h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.span
                    key={`${run}-${k}`}
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: m[k] / 100 }}
                    transition={{ duration: 1.1, ease, delay: 0.8 + i * 0.18 + (k === "test" ? 0.12 : 0) }}
                    className={`block h-full w-full rounded-full ${locale === "ar" ? "origin-right" : "origin-left"} ${k === "validation" ? "bg-[#8fb3b0]" : "bg-[#dc8e66]"}`}
                  />
                </span>
              ))}
            </span>
            <span className={`tabular-nums leading-tight ${locale === "ar" ? "text-left" : "text-right"}`} dir="ltr">
              <span className="block text-[#c9dad8]">{m.validation.toFixed(2)}%</span>
              <span className="block text-[#e7a17c]">{m.test.toFixed(2)}%</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * CloudTrail card: classifying sample events, then the verified evaluation from the README.
 * Switches view every few seconds while visible; the tabs switch it by hand.
 */
export function EventsPanel({ labels, locale }: { labels: EventsLabels; locale: Locale }) {
  // At rest: the still classified table. Previewed: rows arrive and are labelled, then the
  // evaluation view follows, in turns; leaving returns to the still table.
  const { active, report, once, finish } = usePreview();
  const end = useRef({ once, finish });
  end.current = { once, finish };
  const reduce = !active;
  const [view, setView] = useState<"events" | "evaluation">("events");
  const [run, setRun] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    setView("events");
    setManual(false);
    setRun((r) => r + 1);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    // A tab chosen by hand stops the sequence, so there is no progress to show.
    if (manual) return report(null);
    const id = window.setTimeout(() => {
      if (view === "evaluation" && end.current.once) return end.current.finish();
      setView((v) => (v === "events" ? "evaluation" : "events"));
      setRun((r) => r + 1);
    }, VIEW_MS);
    const since = performance.now();
    let frame = 0;
    const read = () => {
      report(((view === "events" ? 0 : 1) + Math.min(1, (performance.now() - since) / VIEW_MS)) / 2);
      frame = requestAnimationFrame(read);
    };
    read();
    return () => {
      window.clearTimeout(id);
      cancelAnimationFrame(frame);
    };
  }, [active, manual, view, report]);

  const pickView = (v: typeof view) => {
    setManual(true);
    setView(v);
    setRun((r) => r + 1);
  };

  return (
    <div dir="ltr" className="w-[90%] overflow-hidden rounded-2xl bg-[#0a1314] text-start ring-1 ring-white/10 shadow-lifted">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-3 py-2">
        <div className="flex gap-1">
          {(["events", "evaluation"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => pickView(v)}
              className={`relative rounded-full px-2.5 py-1 text-[11px] transition-colors duration-300 active:scale-[0.97] ${
                view === v ? "text-[#f1ebe0]" : "text-white/60 hover:text-white/85"
              }`}
            >
              {view === v ? (
                <motion.span layoutId="ct-tab" className="absolute inset-0 rounded-full bg-white/[0.09]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              ) : null}
              <span className="relative font-sans" lang={locale}>
                {labels[v]}
              </span>
            </button>
          ))}
        </div>
        <span className="shrink-0 truncate rounded-full border border-white/10 px-2 py-0.5 font-sans text-[10.5px] text-white/50" lang={locale}>
          {view === "events" ? labels.illustration : "README"}
        </span>
      </div>
      <div className="relative h-[18.5rem] overflow-hidden p-3 sm:h-[17rem]">
        <motion.div key={`${view}-${run}`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          {view === "events" ? (
            <EventsView run={run} reduce={reduce} />
          ) : (
            <EvaluationView run={run} reduce={reduce} labels={labels} locale={locale} />
          )}
        </motion.div>
      </div>
    </div>
  );
}
