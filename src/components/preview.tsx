"use client";

import { Play, Square } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

/**
 * Hover-activated project previews.
 * A card shows a still thumbnail until it is hovered (mouse) or its play button is pressed
 * (touch, keyboard, reduced motion). Only one card previews at a time; leaving the card
 * or scrolling it out of view returns it to the still frame.
 */

type Group = { active: string | null; setActive: React.Dispatch<React.SetStateAction<string | null>> };
const GroupContext = createContext<Group | null>(null);

type Card = { active: boolean; toggle: () => void };
const CardContext = createContext<Card>({ active: false, toggle: () => {} });

export const usePreview = () => useContext(CardContext);

export function PreviewGroup({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const value = useMemo(() => ({ active, setActive }), [active]);
  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>;
}

/** Hover intent: a pointer passing over a card while scrolling does not start it. */
const HOVER_DELAY_MS = 110;

export function PreviewCard({ id, className, children }: { id: string; className: string; children: React.ReactNode }) {
  const group = useContext(GroupContext);
  const [own, setOwn] = useState<string | null>(null);
  const active = (group ? group.active : own) === id;
  const set = group ? group.setActive : setOwn;
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const stop = useCallback(() => set((current) => (current === id ? null : current)), [id, set]);
  const toggle = useCallback(() => set((current) => (current === id ? null : id)), [id, set]);

  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    // Reduced motion: nothing starts by itself, the play button still works.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(id), HOVER_DELAY_MS);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    stop();
  };

  // A preview started by tap stops once the card has been scrolled away.
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const observer = new IntersectionObserver(([entry]) => !entry.isIntersecting && stop(), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [active, stop]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const value = useMemo(() => ({ active, toggle }), [active, toggle]);

  return (
    <CardContext.Provider value={value}>
      <article
        ref={ref}
        data-preview={active ? "on" : "off"}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={className}
      >
        {children}
      </article>
    </CardContext.Provider>
  );
}

/**
 * Play / stop control. Shown on touchscreens and with reduced motion; on a mouse device it
 * stays out of sight (hover does the job) but appears when reached with the keyboard.
 */
export function PreviewToggle({ play, stop, tone = "light" }: { play: string; stop: string; tone?: "light" | "dark" }) {
  const { active, toggle } = usePreview();
  const colors =
    tone === "dark"
      ? "border-white/15 bg-[#0a1314]/80 text-[#f1ebe0]"
      : "border-line bg-surface/90 text-ink";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={active}
      className={`preview-toggle absolute bottom-4 end-4 z-20 inline-flex items-center gap-2 rounded-full border py-1.5 pe-3.5 ps-1.5 text-[12.5px] font-medium shadow-soft backdrop-blur-md transition-[opacity,transform,background-color] duration-300 ease-out-soft active:scale-95 ${colors}`}
    >
      <span className={`grid size-6 place-items-center rounded-full transition-colors duration-300 ${active ? "bg-accent text-white" : tone === "dark" ? "bg-white/12" : "bg-ink text-bg"}`}>
        {active ? <Square className="size-2.5 fill-current" strokeWidth={0} /> : <Play className="size-3 translate-x-[1px] fill-current" strokeWidth={0} />}
      </span>
      {active ? stop : play}
    </button>
  );
}
