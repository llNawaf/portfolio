"use client";

import { Play, Square } from "lucide-react";
import { ATTR } from "@/design/config";
import { prefersReduced } from "@/design/morph";
import { goTo, isScene, placeOf, projectAt } from "@/design/project-places";
import { useDesign } from "@/design/use-design";
import { useArrangement } from "./arrangement";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

/**
 * Project previews.
 * A card shows a still until its project is the one being looked at; then its recording starts by itself, silently, and repeats.
 * Only one card previews at a time, and scrolling it out of view returns it to the still. The visitor can stop it, and it stays
 * stopped until they come back to it. With reduced motion or data saving nothing starts by itself: the play button does.
 *
 * A project with a film shows that first, in the place of its photograph, and then its recording.
 *
 * Guided Auto-Advance (html[data-advance="guided"]): a recording the visitor has started by hand hands over to the next project at its end. One that started by itself repeats, and never moves the page.
 */

type Group = {
  active: string | null;
  setActive: React.Dispatch<React.SetStateAction<string | null>>;
  /** The project the page has just moved to, waiting to be started. */
  next: string | null;
  setNext: (id: string | null) => void;
  /** Where the mouse really is: the page moving underneath it is not the visitor reaching for a card. */
  mouse: React.RefObject<{ x: number; y: number; parked: boolean }>;
  /** When the visitor last scrolled, pressed or typed something. */
  touched: React.RefObject<number>;
};
const GroupContext = createContext<Group | null>(null);

/**
 * `report` takes how much has played, from 0 to 1, or null while nothing is being played.
 * `finish` is called once a recording has played to its end; `once` says whether it should stop there.
 * `ended` is the same for a film or video: it settles what follows, and says whether the same one starts over.
 */
type Card = { active: boolean; /** Whose turn it is: the film in front, or the recording. */ part: "film" | "screen"; ended: () => boolean; toggle: () => void; report: (played: number | null) => void; once: boolean; finish: () => void; /** The browser would not play it: back to the play button. */ refuse: () => void; bar: React.RefObject<HTMLSpanElement | null> };
const CardContext = createContext<Card>({ active: false, part: "screen", ended: () => false, toggle: () => {}, report: () => {}, once: false, finish: () => {}, refuse: () => {}, bar: { current: null } });

export const usePreview = () => useContext(CardContext);

export function PreviewGroup({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const [next, setNext] = useState<string | null>(null);
  const mouse = useRef({ x: -1, y: -1, parked: false });
  const touched = useRef(0);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || (e.clientX === mouse.current.x && e.clientY === mouse.current.y)) return;
      mouse.current = { x: e.clientX, y: e.clientY, parked: false };
    };
    const touch = () => {
      touched.current = performance.now();
      mouse.current.parked = false;
    };
    const events = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    window.addEventListener("pointermove", move, { passive: true, capture: true });
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    return () => {
      window.removeEventListener("pointermove", move, { capture: true });
      events.forEach((e) => window.removeEventListener(e, touch));
    };
  }, []);

  const value = useMemo(() => ({ active, setActive, next, setNext, mouse, touched }), [active, next]);
  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>;
}

/** A preview fades back to its still in this time, then rewinds. */
export const REWIND_MS = 450;

/** The full line is seen for a moment before the page moves on. */
const HANDOVER_MS = 520;

/** Hover intent: a pointer passing over a card while scrolling does not start it. */
const HOVER_DELAY_MS = 110;

/** A project scrolled past does not start; one the page has come to rest on does. A photograph in front is seen first. */
const SETTLE_MS = 140;
const COVER_MS = 1900;

/** Whether recordings may start without being asked. */
const mayStart = () => !prefersReduced() && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

/** With `cover`, a photograph stands in front of the recording, and pressing it anywhere starts it. With `film`, a film plays there first. */
export function PreviewCard({ id, className, cover, film, children }: { id: string; className: string; cover?: boolean; film?: boolean; children: React.ReactNode }) {
  const group = useContext(GroupContext);
  const [own, setOwn] = useState<string | null>(null);
  const active = (group ? group.active : own) === id;
  const set = group ? group.setActive : setOwn;
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const bar = useRef<HTMLSpanElement>(null);
  const handover = useRef<number | undefined>(undefined);
  const guided = useDesign("advance") === "guided";
  const arrangement = useArrangement();
  const waiting = group?.next === id;
  /** The visitor has started this one by hand. */
  const [watching, setWatching] = useState(false);
  /** Stopped by hand, or by the browser: it does not start by itself again until the project has been left. */
  const [held, setHeld] = useState(false);
  const inGroup = Boolean(group);
  const [seen, setSeen] = useState(false);
  const [mine, setMine] = useState(false);
  const [part, setPart] = useState<"film" | "screen">(film ? "film" : "screen");
  useEffect(() => {
    if (!active && film) setPart("film");
  }, [active, film]);

  // Written straight to the element: it changes every frame, and nothing else depends on it.
  const report = useCallback((played: number | null) => {
    const el = bar.current;
    if (!el) return;
    el.toggleAttribute("data-idle", played === null);
    if (played !== null) (el.firstElementChild as HTMLElement).style.transform = `scaleX(${Math.min(1, Math.max(0, played))})`;
  }, []);

  /**
   * Whether the page may move on by itself. Never against the visitor: not with reduced motion, not while they are
   * scrolling, pressing, typing, selecting text or in a dialog, and not once this preview has left the middle of the screen.
   */
  const mayMove = useCallback(() => {
    const stage = ref.current?.querySelector(".project-stage")?.getBoundingClientRect();
    if (!group || !stage || prefersReduced() || document.hidden || document.querySelector("dialog[open]")) return false;
    if (document.documentElement.getAttribute(ATTR.advance) !== "guided") return false;
    if (performance.now() - group.touched.current < 2000 || !window.getSelection()?.isCollapsed) return false;
    if (document.activeElement?.matches("input, textarea, [contenteditable]")) return false;
    const middle = window.innerHeight / 2;
    return stage.top < middle + 80 && stage.bottom > middle - 80;
  }, [group]);

  const finish = useCallback(() => {
    if (!group) return;
    report(1);
    window.clearTimeout(handover.current);
    handover.current = window.setTimeout(() => {
      const item = ref.current?.closest(".project-item");
      const following = item?.nextElementSibling as HTMLElement | null;
      const move = mayMove();
      // Back to the still either way: a finished recording does not start over.
      set((current) => (current === id ? null : current));
      const card = following?.querySelector<HTMLElement>("[data-preview]");
      if (!move || !following || !card) return;
      group.mouse.current.parked = true;
      group.setNext(card.dataset.slug!);
      const keyboard = ref.current!.contains(document.activeElement);
      const list = following.parentElement!;
      // Whoever started this preview from the keyboard continues from the next one.
      const keep = () => keyboard && card.querySelector<HTMLElement>(".preview-toggle")?.focus({ preventScroll: true });
      const tabs = ["projects-index", "projects-expand"].includes(arrangement.layout) && window.matchMedia("(min-width: 64rem)").matches;
      // Layouts with one shared window change what it shows; everywhere else the page travels.
      if (isScene(arrangement.layout) && goTo(list, [...list.children].indexOf(following))) return keep();
      else if (tabs) arrangement.pick([...following.parentElement!.children].indexOf(following), false);
      else {
        const target = arrangement.layout === "projects-pinned" ? card.querySelector(".project-body")! : card.querySelector(".project-stage")!;
        const tall = card.getBoundingClientRect().height > window.innerHeight - 120 || !card.getBoundingClientRect().height;
        // In the depth stack a card has one resting place (scroll-margin-top); stopping short of it would leave two half covered.
        if (arrangement.layout === "projects-depth" && getComputedStyle(following).position === "sticky") card.scrollIntoView({ behavior: "smooth", block: "start" });
        else (tall ? target : card).scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
      }
      keep();
    }, HANDOVER_MS);
  }, [arrangement, group, id, mayMove, report, set]);

  // Stopped, or left: nothing is handed over.
  useEffect(() => {
    if (active) {
      group?.setNext(null);
      return () => window.clearTimeout(handover.current);
    }
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  // The waiting mark goes once the visitor has moved on to something else.
  useEffect(() => {
    const el = ref.current?.querySelector(".project-stage");
    if (!waiting || !el) return;
    let arrived = false;
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) arrived = true;
      else if (arrived) group?.setNext(null);
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [waiting, group]);

  // Leaving the card: the line empties once it has faded, together with the rewind.
  useEffect(() => {
    if (active) return;
    const id = window.setTimeout(() => report(0), REWIND_MS);
    return () => window.clearTimeout(id);
  }, [active, report]);

  const stop = useCallback(() => set((current) => (current === id ? null : current)), [id, set]);
  const toggle = useCallback(() => {
    setHeld(active);
    setWatching(!active);
    set(active ? null : id);
  }, [active, id, set]);
  const refuse = useCallback(() => {
    setHeld(true);
    stop();
  }, [stop]);

  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    // Touch browsers can leave a phantom mouse behind after a tap, so the device itself has to hover.
    // Reduced motion: nothing starts by itself, the play button still works.
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    // The page moved under a resting pointer: wait for the pointer itself to move.
    if (group?.mouse.current.parked || held) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(id), HOVER_DELAY_MS);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (waiting && !active && timer.current === undefined) onPointerEnter(e);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = undefined;
    if (!mine) stop();
  };

  // A preview started by tap stops once the card has been scrolled away.
  useEffect(() => {
    // The stage, not the card: in some layouts the card has no box of its own.
    const el = ref.current?.querySelector(".project-stage");
    if (!active || !el) return;
    const observer = new IntersectionObserver(([entry]) => !entry.isIntersecting && stop(), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [active, stop]);

  // In the depth stack a covered card is still "on screen": it stops once the next one has risen over its middle.
  const layered = arrangement.layout === "projects-depth";
  useEffect(() => {
    const next = ref.current?.closest(".project-item")?.nextElementSibling;
    if (!active || !layered || !next) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && stop(), { rootMargin: "0px 0px -55% 0px" });
    observer.observe(next);
    return () => observer.disconnect();
  }, [active, layered, stop]);

  // In a scene every project shares the screen: a preview stops once another project has it.
  const shown = arrangement.active;
  const scene = isScene(arrangement.layout);
  useEffect(() => {
    const item = ref.current?.closest(".project-item");
    const list = item?.parentElement;
    if (active && scene && list && placeOf(list, 0) !== null && [...list.children].indexOf(item!) !== shown) stop();
  }, [active, scene, shown, stop]);

  // Whether this is the project being looked at: the one the scene shows, or on an ordinary page the one on the screen.
  useEffect(() => {
    const stage = ref.current?.querySelector(".project-stage");
    const item = ref.current?.closest(".project-item");
    if (!inGroup || !stage || !item) return;
    // In a scene the stage is cut to the window's shape, which some browsers count as hidden: there the item says it.
    const share = new Map<Element, number>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => share.set(e.target, e.intersectionRatio));
      setSeen((share.get(item.parentElement && placeOf(item.parentElement as HTMLElement, 0) !== null ? item : stage) ?? 0) >= 0.6);
    }, { threshold: [0, 0.6] });
    observer.observe(stage);
    observer.observe(item);
    return () => observer.disconnect();
  }, [inGroup, scene]);
  useEffect(() => {
    const item = ref.current?.closest(".project-item");
    const list = item?.parentElement;
    const now = seen && Boolean(list) && (!scene || placeOf(list!, 0) === null || [...list!.children].indexOf(item!) === shown);
    setMine(now);
    if (!now) {
      setHeld(false);
      setWatching(false);
    }
  }, [seen, shown, scene]);

  const idle = group !== null && group.active === null;
  const begin = () => {
    if (!group || !mine || held || active || !mayStart()) return;
    const stacked = cover && getComputedStyle(ref.current!.querySelector(".project-cover")!).position === "absolute";
    let y = window.scrollY;
    // While the page is still travelling fast, it waits.
    const look = () => {
      const moved = Math.abs(window.scrollY - y);
      y = window.scrollY;
      const item = ref.current!.closest(".project-item")!;
      const at = projectAt(item.parentElement as HTMLElement);
      // Asked of the page itself: on a busy one the news that another project is shown may still be on its way.
      if (at !== null && item.parentElement!.children[at] !== item) return;
      if (moved > window.innerHeight * 0.05) wait = window.setTimeout(look, 120);
      else set(id);
    };
    let wait = window.setTimeout(() => {
      y = window.scrollY;
      wait = window.setTimeout(look, 120);
    }, stacked ? COVER_MS : SETTLE_MS);
    return () => window.clearTimeout(wait);
  };
  useEffect(begin, [mine]); // eslint-disable-line react-hooks/exhaustive-deps
  // Another one has stopped while this one was on the screen as well.
  useEffect(() => (idle ? begin() : undefined), [idle]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // With a mouse, hovering has usually started it already, so a click never stops it; a second tap does.
  const pressed = useRef("mouse");
  const onClick = (e: React.MouseEvent) => {
    const target = e.target as Element;
    if (!cover || !target.closest(".project-stage") || target.closest("button, a")) return;
    if (!active || pressed.current !== "mouse") toggle();
  };

  const once = guided && Boolean(group) && watching;
  // Film, recording, and from the beginning again.
  const ended = useCallback(() => {
    if (part === "film") setPart("screen");
    else if (once) finish();
    else if (film) setPart("film");
    else return true;
    return false;
  }, [part, once, film, finish]);
  // Each has half of the line.
  const played = useCallback((p: number | null) => report(p === null || !film ? p : (p + (part === "screen" ? 1 : 0)) / 2), [report, film, part]);

  const value = useMemo(() => ({ active, part, ended, toggle, report: played, once, finish, refuse, bar }), [active, part, ended, toggle, played, once, finish, refuse]);

  return (
    <CardContext.Provider value={value}>
      <article
        ref={ref}
        data-preview={active ? "on" : "off"}
        data-slug={id}
        data-next={waiting ? "" : undefined}
        data-auto={mine && !held ? "" : undefined}
        data-cover={cover ? "" : undefined}
        onPointerDown={(e) => (pressed.current = e.pointerType)}
        onClick={onClick}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={className}
      >
        {children}
      </article>
    </CardContext.Provider>
  );
}

/** A hairline along the bottom edge of the preview: how much of it has played. Fed by the player itself. */
export function PreviewProgress() {
  const { bar } = usePreview();
  return (
    <span ref={bar} aria-hidden className="preview-progress">
      <i />
    </span>
  );
}

/**
 * Play / stop control. Always there on touchscreens and with reduced motion; on a mouse device it steps aside while the
 * recording plays, and comes back when the mouse is on the picture or the keyboard reaches it.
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
