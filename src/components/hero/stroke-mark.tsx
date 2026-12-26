"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReduced } from "@/design/morph";
import { useHero } from "./use-hero";

type Stage = { id: string; name: string; line: string };

/** The three strokes of the N, each its own path so each can be drawn and lit alone. */
const POINTS = [[58, 398], [58, 58], [342, 398], [342, 58]] as const;
const STROKES = [0, 1, 2].map((i) => `M${POINTS[i].join(" ")}L${POINTS[i + 1].join(" ")}`);

/** One stage of the opening tour: the light runs along its stroke, then the words have time to be read. */
const RUN_MS = 1350;
const READ_MS = 1050;
/** The light sets off once the mark is drawn and its last stage has arrived. */
const START_MS = 3300;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * The N of the monogram as the path itself: it starts at a push, turns twice, and ends at the running service.
 * Its three strokes are the pipeline's three stages. One light travels it, once through; after that the visitor chooses.
 * Everything that moves reads one number, how far the light has come (0 to 3), so the strokes and the lines above the
 * stages cannot fall out of step, and a new choice carries on from wherever the light is.
 */
export function StrokeMark({ stages, start, end }: { stages: Stage[]; start: string; end: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(-1);
  const [arrived, setArrived] = useState(0);
  const at = useRef(0);
  const shown = useRef(false);
  const frame = useRef(0);
  const timers = useRef<number[]>([]);
  const toured = useRef(false);

  const draw = useCallback((p: number) => {
    at.current = p;
    const el = root.current;
    if (!el) return;
    el.querySelectorAll<SVGElement>(".hxs-light path").forEach((s, i) => {
      s.style.strokeDashoffset = `${1 - Math.min(1, Math.max(0, p - i))}`;
      // An empty stroke would still show its round end.
      s.style.visibility = p > i ? "visible" : "hidden";
    });
    el.querySelectorAll<HTMLElement>(".hxs-stages i").forEach((s, i) => (s.style.transform = `scaleX(${Math.min(1, Math.max(0, p - i))})`));
    const i = Math.min(2, Math.floor(p));
    const [a, b] = [POINTS[i], POINTS[i + 1]];
    el.querySelector(".hxs-head")!.setAttribute("transform", `translate(${a[0] + (b[0] - a[0]) * (p - i)} ${a[1] + (b[1] - a[1]) * (p - i)})`);
  }, []);

  const halt = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    cancelAnimationFrame(frame.current);
  }, []);

  /** Along the path to `to`, from where the light is now. */
  const travel = useCallback((to: number, ms: number, then?: () => void) => {
    cancelAnimationFrame(frame.current);
    const from = at.current;
    if (prefersReduced() || from === to) {
      draw(to);
      return then?.();
    }
    const since = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, now - since) / ms);
      draw(from + (to - from) * ease(t));
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else then?.();
    };
    frame.current = requestAnimationFrame(tick);
  }, [draw]);

  const stage = useCallback((i: number, ms: number, then?: () => void) => {
    // A light that has gone out starts again at the beginning of the stroke asked for.
    if (!shown.current) draw(i);
    shown.current = true;
    setLit(i);
    travel(i + 1, ms, then);
  }, [draw, travel]);

  /** The rest of the way to the running service; there the light goes out. */
  const settle = useCallback(() => {
    if (!shown.current) return;
    travel(3, 350 + (3 - at.current) * 420, () => {
      shown.current = false;
      setLit(-1);
      setArrived((n) => n + 1);
    });
  }, [travel]);

  const light = (i: number) => {
    halt();
    toured.current = true;
    if (lit === i && shown.current && at.current === i + 1) return;
    stage(i, 460 + Math.min(2, Math.abs(i + 1 - (shown.current ? at.current : i))) * 260);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !shown.current) return;
    halt();
    timers.current = [window.setTimeout(settle, 700)];
  };

  useHero("strokes", root, (_, calm) => {
    if (calm || toured.current) return;
    const step = (i: number) => {
      if (i < 3) return stage(i, RUN_MS, () => (timers.current = [window.setTimeout(() => step(i + 1), READ_MS)]));
      toured.current = true;
      settle();
    };
    timers.current = [window.setTimeout(() => step(0), START_MS)];
    // Scrolled away half way: the next visit to the top starts the tour from the beginning.
    return () => {
      if (toured.current) return;
      halt();
      shown.current = false;
      setLit(-1);
    };
  });
  useEffect(() => halt, [halt]);

  return (
    <div ref={root} className="hxs-mark" data-lit={lit < 0 ? undefined : lit} onPointerLeave={leave}>
      <div className="hxs-figure" aria-hidden>
        <svg viewBox="0 0 400 456" className="hxs-n">
          <g className="hxs-ink">
            {STROKES.map((d, i) => (
              <path key={i} d={d} pathLength={1} style={{ "--k": i } as React.CSSProperties} />
            ))}
          </g>
          <g className="hxs-line">
            {STROKES.map((d, i) => (
              <path key={i} d={d} pathLength={1} style={{ "--k": i } as React.CSSProperties} />
            ))}
          </g>
          <g className="hxs-light">
            {STROKES.map((d, i) => (
              <path key={i} d={d} pathLength={1} data-on={lit === i ? "" : undefined} />
            ))}
          </g>
          {/* Wide and unseen: a stroke is easy to point at. */}
          <g className="hxs-hit">
            {STROKES.map((d, i) => (
              <path key={i} d={d} onPointerEnter={(e) => e.pointerType === "mouse" && light(i)} onClick={() => light(i)} />
            ))}
          </g>
          <circle className="hxs-end hxs-from" cx={58} cy={398} r={9} />
          {/* The service answers each time the light reaches it, and now and then on its own. */}
          <circle key={arrived} className="hxs-ring" data-again={arrived || undefined} cx={342} cy={58} r={11} />
          <circle className="hxs-end hxs-to" cx={342} cy={58} r={9} />
          <g className="hxs-head" transform="translate(58 398)">
            <circle r={19} />
            <circle r={9.5} />
          </g>
        </svg>
        <span className="hxs-label hxs-start" dir="ltr">{start}</span>
        <span className="hxs-label hxs-finish">{end}</span>
      </div>
      <ol className="hxs-stages">
        {stages.map((s, i) => (
          <li key={s.id}>
            <button type="button" aria-pressed={lit === i} onClick={() => light(i)} onPointerEnter={(e) => e.pointerType === "mouse" && light(i)}>
              <i aria-hidden />
              <b>{s.name}</b>
              <span>{s.line}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
