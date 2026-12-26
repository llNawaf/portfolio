"use client";

import { ArrowLeft, ArrowRight, Layers, Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Children, createContext, useContext, useEffect, useRef, useState } from "react";
import { flip } from "@/design/flip";
import { morph } from "@/design/morph";
import { goTo, isScene, placeOf, projectAt } from "@/design/project-places";
import { useDesign } from "@/design/use-design";
import { useGalleryHold, useReducedMotion } from "./cert-autoplay";
import { useCertGallery } from "./cert-gallery";
import { Reveal } from "./reveal";

/**
 * The list behind the certificates, projects and skills. The layouts are CSS; this adds what CSS
 * cannot do: which item is active, whether the deck is spread, galleries' previous / next buttons,
 * and following the scroll in the sticky project layout.
 */
type Kind = "certs" | "projects" | "skills";
type State = { active: number; count: number; layout: string; pick: (i: number, focus?: boolean) => void };
const Context = createContext<State>({ active: 0, count: 1, layout: "", pick: () => {} });

/** Layouts whose active item follows the pointer, after a moment of intent. */
const HOVER = ["certs-expand", "projects-expand", "projects-index"];
/** Layouts that start with nothing selected, and where choosing the active item clears it. */
const OPTIONAL = ["skills-regroup"];

/** `cover`: what is written on the cover of the project book. */
export function Arrangement({ kind, cover, children }: { kind: Kind; cover?: string; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const layout = useDesign(kind);
  const id = `${kind}-${layout}`;
  const optional = OPTIONAL.includes(id);
  const [active, setActive] = useState(optional ? -1 : 0);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(id);
  if (seen !== id) {
    setSeen(id);
    setActive(optional ? -1 : 0);
  }

  const pick = (i: number, focus = true) => {
    const el = list.current;
    if (!el) return;
    // In a scene a project is somewhere along the scroll: the page goes there, and the scene follows it.
    if (isScene(id) && goTo(el, i)) return;
    const next = optional && i === active ? -1 : i;
    const change = () => setActive(next);
    if (id === "certs-spotlight" || id === "skills-collections") morph(el, change);
    else if (id === "skills-regroup") flip([...el.querySelectorAll<HTMLElement>(".skill-list > li:not([data-clone])")], change);
    else change();
    // The button that was pressed may be gone: keep the keyboard on the item it opened.
    if (focus && !optional) (el.children[i] as HTMLElement).focus({ preventScroll: true });
  };

  useCertGallery(list, id === "certs-podium", active, setActive);

  // Sticky projects: the project whose text is nearest the middle of the screen owns the preview.
  useEffect(() => {
    const el = list.current;
    if (id !== "projects-pinned" || !el) return;
    const bodies = [...el.querySelectorAll(".project-body")];
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(bodies.indexOf(e.target))), { rootMargin: "-49% 0px -50% 0px" });
    bodies.forEach((b) => observer.observe(b));
    return () => observer.disconnect();
  }, [id]);

  // Project scenes: the scroll decides which project is shown, and so does the keyboard.
  useEffect(() => {
    const el = list.current;
    if (!isScene(id) || !el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      setActive(projectAt(el) ?? 0);
    };
    const ask = () => (frame ||= requestAnimationFrame(read));
    const follow = (e: FocusEvent) => {
      const i = [...el.children].findIndex((li) => li.contains(e.target as Node));
      const at = projectAt(el);
      if (at === null || i < 0 || i === at || (e.target as Element).matches(".project-pick") || !(e.target as Element).matches(":focus-visible")) return;
      window.scrollTo({ top: placeOf(el, i)!, behavior: "instant" });
    };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    el.addEventListener("focusin", follow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
      el.removeEventListener("focusin", follow);
    };
  }, [id]);

  return (
    <Context.Provider value={{ active, count: Children.count(children), layout: id, pick }}>
      <ul ref={list} className={kind} data-open={open ? "" : undefined} data-chosen={active >= 0 ? "" : undefined} data-at={kind === "projects" ? active : undefined} data-cover={cover}>
        {children}
      </ul>
      {layout === "rail" || layout === "coverflow" ? <RailNav list={list} kind={kind} /> : null}
      {layout === "deck" ? <DeckToggle open={open} onToggle={() => setOpen((v) => !v)} /> : null}
      {id === "certs-podium" ? <StepNav list={list} /> : null}
    </Context.Provider>
  );
}

type ItemProps = { index: number; className: string; vt: string; reveal?: "block" | "cert"; style?: React.CSSProperties; children: React.ReactNode };

export function ArrangementItem({ index, className, vt, reveal = "block", style, children }: ItemProps) {
  const { active, count, layout, pick } = useContext(Context);
  const timer = useRef<number | undefined>(undefined);
  const hover = HOVER.includes(layout);
  const place = {
    "--k": index,
    // 1 for items after the active one: stacked layouts slide those out of its way.
    "--after": index > active ? 1 : 0,
  };
  return (
    <Reveal
      as="li"
      kind={reveal}
      i={index}
      vt={vt}
      tabIndex={-1}
      // Position counted from the active item, for layouts that turn around it.
      data-pos={(index - active + count) % count}
      className={`${className} outline-none ${active === index ? "is-active" : ""}`}
      style={{ ...place, ...style } as React.CSSProperties}
      onPointerEnter={(e) => {
        if (!hover || e.pointerType !== "mouse" || active === index) return;
        timer.current = window.setTimeout(() => pick(index, false), 90);
      }}
      onPointerLeave={() => window.clearTimeout(timer.current)}
    >
      {children}
    </Reveal>
  );
}

/** Covers a waiting item; pressing it brings that item forward. Shown by CSS where it applies. */
export function PickButton({ index, name, short, className }: { index: number; name: string; short?: string; className: string }) {
  const t = useTranslations("ui");
  const { active, pick } = useContext(Context);
  return <button type="button" className={className} data-name={name} data-short={short} aria-label={t("showItem", { name })} aria-pressed={active === index} onClick={() => pick(index)} />;
}

function DeckToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const t = useTranslations("ui");
  return (
    <div className="cert-tools">
      <button type="button" aria-pressed={open} onClick={onToggle} className="deck-toggle press items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[14px] font-semibold text-ink hover:border-ink">
        <Layers className="size-4" strokeWidth={1.7} aria-hidden />
        {t(open ? "gatherCards" : "spreadCards")}
      </button>
    </div>
  );
}

function Arrows({ onStep, start, end, children }: { onStep: (step: 1 | -1) => void; start?: boolean; end?: boolean; children?: React.ReactNode }) {
  const t = useTranslations("ui");
  return (
    <div className="rail-nav">
      <button type="button" className="press" aria-label={t("previous")} disabled={start} onClick={() => onStep(-1)}>
        <ArrowLeft className="size-[18px] rtl:-scale-x-100" strokeWidth={1.7} aria-hidden />
      </button>
      {children}
      <button type="button" className="press" aria-label={t("next")} disabled={end} onClick={() => onStep(1)}>
        <ArrowRight className="size-[18px] rtl:-scale-x-100" strokeWidth={1.7} aria-hidden />
      </button>
    </div>
  );
}

/** Which item is in front, and a way to bring forward any other, for behaviour outside this file. */
export const useArrangement = () => useContext(Context);

function StepNav({ list }: { list: React.RefObject<HTMLUListElement | null> }) {
  const t = useTranslations("ui");
  const { active, count, pick } = useContext(Context);
  const tools = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const auto = useDesign("certAuto") === "automatic" && !reduced;
  /** Stopped with the button, until it is pressed again. */
  const [stopped, setStopped] = useState(false);
  useGalleryHold(list, tools, auto && !stopped);
  const step = (by: 1 | -1) => pick((active + by + count) % count, false);
  const dots = Array.from({ length: count }, (_, i) => (
    // The filling part exists only in the active mark, so every change of card starts it from empty.
    <i key={i} data-on={i === active ? "" : undefined}>
      {auto && i === active ? <b /> : null}
    </i>
  ));
  return (
    // Paused as sent: the time must not run before the script is there to count it. useGalleryHold takes over from here.
    <div ref={tools} className="cert-tools" data-hold="">
      <Arrows onStep={step}>
        {auto ? (
          <button
            type="button"
            className="step-dots"
            data-auto={stopped ? "stopped" : "on"}
            aria-label={t(stopped ? "playGallery" : "pauseGallery")}
            onClick={() => setStopped((v) => !v)}
            onAnimationEnd={(e) => e.animationName === "step-fill" && step(1)}
          >
            {dots}
            <span className="step-state">{stopped ? <Play className="size-3" fill="currentColor" strokeWidth={0} aria-hidden /> : <Pause className="size-3" fill="currentColor" strokeWidth={0} aria-hidden />}</span>
          </button>
        ) : (
          <span aria-hidden className="step-dots">
            {dots}
          </span>
        )}
      </Arrows>
    </div>
  );
}

function RailNav({ list, kind }: { list: React.RefObject<HTMLUListElement | null>; kind: Kind }) {
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => {
      const x = Math.abs(el.scrollLeft); // negative in right-to-left
      const next = { start: x < 8, end: x > el.scrollWidth - el.clientWidth - 8 };
      setEdge((was) => (was.start === next.start && was.end === next.end ? was : next));
    };
    // Cover flow opens on the first credential, which its layout places in the middle.
    if (getComputedStyle(el.children[1]).order === "-1") {
      const [first, side] = [el.children[0] as HTMLElement, el.children[1] as HTMLElement];
      el.scrollTo({ left: first.offsetLeft - side.offsetLeft, behavior: "instant" });
    }
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [list]);

  const go = (step: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const [a, b] = [el.children[0] as HTMLElement, el.children[1] as HTMLElement];
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: step * rtl * Math.abs(b.offsetLeft - a.offsetLeft), behavior: "smooth" });
  };

  return (
    <div className={kind === "certs" ? "cert-tools" : "project-tools"}>
      <Arrows onStep={go} start={edge.start} end={edge.end} />
    </div>
  );
}
