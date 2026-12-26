"use client";

import { useEffect, useRef, useState } from "react";
import { terminalSession } from "@/content/site";
import { usePreview } from "../preview";

const tone = {
  cmd: "text-[#f1ebe0]",
  out: "text-white/55",
  ok: "text-[#94c9a6]",
  warn: "text-[#e8b46d]",
} as const;

const FIRST_MS = 240;
const TYPE_MS = 22;
const AFTER_CMD_MS = 340;
const AFTER_OUT_MS = 140;
const HOLD_MS = 2400;

/** How long each line takes to play, and when it starts. */
const lengths = terminalSession.map((l) => (l.kind === "cmd" ? FIRST_MS + (l.text.length - 1) * TYPE_MS + AFTER_CMD_MS : AFTER_OUT_MS));
const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL_MS = lengths.reduce((a, b) => a + b, 0);

/**
 * Replays a real terminal session: commands are typed, their recorded output follows.
 * At rest it shows the finished session (the still thumbnail); while its card is previewed
 * it replays from an empty prompt, and it returns to the finished session afterwards.
 */
export function Terminal() {
  const { active, report, once, finish } = usePreview();
  const end = useRef({ once, finish });
  end.current = { once, finish };
  const [line, setLine] = useState(terminalSession.length);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    setLine(active ? 0 : terminalSession.length);
    setChars(0);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    let delay: number;
    let next: () => void;
    if (line >= terminalSession.length) {
      // The finished session is worth a look before the next project.
      delay = end.current.once ? HOLD_MS / 2 : HOLD_MS;
      next = () => {
        if (end.current.once) return end.current.finish();
        setLine(0);
        setChars(0);
      };
    } else {
      const current = terminalSession[line];
      if (current.kind === "cmd" && chars < current.text.length) {
        delay = chars === 0 ? FIRST_MS : TYPE_MS;
        next = () => setChars((c) => c + 1);
      } else {
        delay = current.kind === "cmd" ? AFTER_CMD_MS : AFTER_OUT_MS;
        next = () => {
          setLine((l) => l + 1);
          setChars(0);
        };
      }
    }
    const id = window.setTimeout(next, delay);
    // Where the session is: the lines already played, plus the time spent on this step.
    const before = (starts[line] ?? TOTAL_MS) + (chars > 0 ? FIRST_MS + (chars - 1) * TYPE_MS : 0);
    const since = performance.now();
    let frame = 0;
    const read = () => {
      report((before + Math.min(performance.now() - since, delay)) / TOTAL_MS);
      frame = requestAnimationFrame(read);
    };
    read();
    return () => {
      window.clearTimeout(id);
      cancelAnimationFrame(frame);
    };
  }, [active, line, chars, report]);

  const done = line >= terminalSession.length;
  const current = terminalSession[line];
  const typing = active && !done && current.kind === "cmd";

  return (
    <div
      dir="ltr"
      className="w-[90%] overflow-hidden rounded-2xl bg-[#0a1314] text-start ring-1 ring-white/10 shadow-lifted"
    >
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#e0765a]" />
        <span className="size-2.5 rounded-full bg-[#d9b25b]" />
        <span className="size-2.5 rounded-full bg-[#6fa58a]" />
        <span className="mx-auto pe-10 font-mono text-[11px] text-white/60">nodejs-lab — zsh</span>
      </div>
      {/* Fixed height, newest line at the bottom: the box never changes size while it plays. */}
      <pre
        aria-label="Terminal session: deployment, health checks, an API request and the test run"
        className="flex h-[15.5rem] flex-col justify-end overflow-hidden px-5 pb-5 pt-3 font-mono text-[10.5px] leading-[1.8] sm:h-[17.5rem] sm:text-[11.5px]"
      >
        {terminalSession.slice(0, line).map((l, i) => (
          <div key={i} className={`shrink-0 truncate ${tone[l.kind]} ${l.kind === "cmd" && i > 0 ? "mt-1.5" : ""}`}>
            {l.kind === "cmd" ? <span className="me-2 text-[#dc8e66]">$</span> : null}
            {l.text}
          </div>
        ))}
        {/* The prompt line; hidden for the moment between a command and its output. */}
        {done || typing ? (
          <div className={`shrink-0 truncate text-[#f1ebe0] ${line > 0 ? "mt-1.5" : ""}`}>
            <span className="me-2 text-[#dc8e66]">$</span>
            {typing ? current.text.slice(0, chars) : null}
            <span
              aria-hidden
              className={`inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-white/70 ${active && !(typing && chars > 0) ? "animate-[blink_1.1s_steps(1)_infinite]" : ""}`}
            />
          </div>
        ) : null}
      </pre>
    </div>
  );
}
