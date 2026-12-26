"use client";

import { useEffect, useRef } from "react";
import { prefersReduced } from "@/design/morph";
import { springs } from "@/design/springs";
import { useDesign } from "@/design/use-design";

/**
 * The overlapping certificate gallery. The cards stand on a ring: one number, the ring's position, sets where every
 * card is, how deep and how turned. It is a spring, so buttons, drags and keys can take over from each other midway.
 * The arrangement without JavaScript is in certs-lab.css.
 */
type Feel = {
  spring: { stiffness: number; damping: number };
  /** Size of a side card, its turn in degrees, and how far it fades into the page. */
  side: number;
  turn: number;
  veil: number;
  /** How much the picture inside a card settles as the card comes forward. */
  drift: number;
  /** Degrees the front card leans towards the pointer. */
  lean: number;
};

export const FEELS: Record<string, Feel> = {
  spring: { spring: { stiffness: 150, damping: 19.5 }, side: 0.8, turn: 14, veil: 0.3, drift: 0.05, lean: 0 },
  depth: { spring: { stiffness: 52, damping: 13.5 }, side: 0.68, turn: 26, veil: 0.55, drift: 0.14, lean: 0 },
  smooth: { spring: { stiffness: 95, damping: 19.5 }, side: 0.86, turn: 0, veil: 0.35, drift: 0, lean: 0 },
  tilt: { spring: { stiffness: 105, damping: 17.5 }, side: 0.84, turn: 44, veil: 0.22, drift: 0.04, lean: 4 },
  slide: { spring: { stiffness: 260, damping: 32 }, side: 0.92, turn: 0, veil: 0.6, drift: 0, lean: 0 },
};

const RING = (Math.PI * 2) / 3;
const mod = (n: number, m: number) => ((n % m) + m) % m;
/** Distance from the front in cards, from -count/2 to count/2. */
const around = (d: number, count: number) => mod(d + count / 2, count) - count / 2;

export function useCertGallery(list: React.RefObject<HTMLUListElement | null>, on: boolean, active: number, choose: (i: number) => void) {
  const feel = FEELS[useDesign("certMove")] ?? FEELS.spring;
  const target = useRef(active);
  const engine = useRef<ReturnType<typeof springs> | null>(null);
  const now = useRef({ active, choose });
  now.current = { active, choose };

  // Another card was chosen: turn the ring the short way.
  useEffect(() => {
    const count = list.current?.children.length ?? 0;
    if (!on || !count || !engine.current) return;
    target.current += around(active - mod(target.current, count), count);
    engine.current.set(0, target.current);
  }, [on, active, list]);

  useEffect(() => {
    const el = list.current;
    if (!on || !el) return;
    const items = [...el.children] as HTMLElement[];
    const cards = items.map((li) => li.querySelector<HTMLElement>(".cert")!);
    const count = items.length;
    let reach = 0;
    let dir = 1;

    const measure = () => {
      const css = getComputedStyle(el);
      dir = css.direction === "rtl" ? -1 : 1;
      const card = items[0].offsetWidth;
      // Side cards end where the page's margin begins, so none is cut off by the window.
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const [gap, half] = ["--gallery-gap", "--gallery-half"].map((v) => parseFloat(css.getPropertyValue(v)) * rem);
      const edge = Math.min(document.documentElement.clientWidth / 2 - gap, half);
      reach = Math.max(card * 0.12, edge - (card * feel.side) / 2);
    };

    // 0: ring position. 1: how far the side cards have come out. 2, 3: the front card's lean.
    const draw = (v: Float32Array) => {
      cards.forEach((card, i) => {
        const d = around(i - v[0], count);
        const deep = (1 - Math.cos(d * RING)) / 1.5;
        const x = (Math.sin(d * RING) / Math.sin(RING)) * reach * v[1] * dir;
        const lean = Math.max(0, 1 - Math.abs(d) * 2.5);
        const turn = -(Math.sin(d * RING) / Math.sin(RING)) * feel.turn * v[1] * dir + v[3] * lean;
        card.style.transform = `perspective(1700px) translateX(${x.toFixed(2)}px) rotateX(${(v[2] * lean).toFixed(2)}deg) rotateY(${turn.toFixed(2)}deg) scale(${(1 - (1 - feel.side) * deep).toFixed(4)})`;
        card.style.setProperty("--veil", (Math.min(1, deep) * feel.veil).toFixed(3));
        card.style.setProperty("--drift", (1 + Math.min(1, deep) * feel.drift).toFixed(4));
        items[i].style.zIndex = String(Math.round(20 - deep * 12));
      });
    };

    const s = springs(4, draw, feel.spring);
    engine.current = s;
    measure();
    s.hold(0, target.current);

    // The sides come out from behind the front card when the gallery is first reached.
    let out = false;
    const enter = () => {
      out = true;
      s.set(1, 1);
    };
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && !out && enter(), { threshold: 0.3 });
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6 || prefersReduced()) {
      out = true;
      s.hold(1, 1);
    } else {
      s.hold(1, 0.25);
      seen.observe(el);
    }
    const replay = () => {
      s.hold(1, 0.25);
      s.set(1, 1);
    };

    const step = (by: number) => {
      target.current += by;
      s.set(0, target.current);
      now.current.choose(mod(target.current, count));
    };

    // Dragging, with a finger or a mouse. Vertical movement is left to the page.
    let from: { id: number; x: number; y: number; at: number; dragging: boolean; trail: [number, number][] } | null = null;
    let dragged = false;
    const down = (e: PointerEvent) => {
      dragged = false;
      if (e.button || (e.target as Element).closest("dialog, a")) return;
      from = { id: e.pointerId, x: e.clientX, y: e.clientY, at: s.values[0], dragging: false, trail: [] };
    };
    const move = (e: PointerEvent) => {
      if (feel.lean && e.pointerType === "mouse" && !from && !prefersReduced()) {
        const r = items[now.current.active].getBoundingClientRect();
        const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
        s.set(2, inside ? (0.5 - (e.clientY - r.top) / r.height) * feel.lean : 0);
        s.set(3, inside ? ((e.clientX - r.left) / r.width - 0.5) * feel.lean * 1.5 : 0);
      }
      if (!from || e.pointerId !== from.id) return;
      const dx = e.clientX - from.x;
      if (!from.dragging) {
        if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - from.y)) return;
        from.dragging = dragged = true;
        from.at = s.values[0];
        from.x = e.clientX;
        el.setPointerCapture(from.id);
        el.toggleAttribute("data-dragging", true);
        return;
      }
      from.trail.push([e.timeStamp, dx]);
      if (from.trail.length > 6) from.trail.shift();
      const at = from.at - (dx * dir) / Math.max(reach, items[0].offsetWidth * 0.55);
      s.hold(0, at);
    };
    const up = (e: PointerEvent) => {
      if (!from || e.pointerId !== from.id) return;
      const { dragging, trail, at } = from;
      from = null;
      el.removeAttribute("data-dragging");
      if (!dragging) return;
      const [a, b] = [trail[0], trail[trail.length - 1]];
      const still = !b || e.timeStamp - b[0] > 90;
      const speed = still || b[0] === a[0] ? 0 : (-(b[1] - a[1]) * dir) / (b[0] - a[0]) / Math.max(reach, items[0].offsetWidth * 0.55); // cards per ms
      const p = s.values[0];
      s.hold(0, p, speed * 1000);
      // A flick carries to the neighbour; one gesture never skips past it.
      const start = Math.round(at);
      target.current = Math.max(start - 1, Math.min(start + 1, Math.round(p + speed * 170)));
      s.set(0, target.current);
      now.current.choose(mod(target.current, count));
    };
    // The click that ends a drag must not also open a certificate.
    const click = (e: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    };
    const leave = () => {
      if (!feel.lean) return;
      s.set(2, 0);
      s.set(3, 0);
    };
    const drag = (e: Event) => e.preventDefault();
    const key = (e: KeyboardEvent) => {
      if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.metaKey || e.ctrlKey || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      const inside = el.contains(document.activeElement);
      step((e.key === "ArrowRight" ? 1 : -1) * dir);
      // Keep the keyboard on the card that is now in front.
      if (inside) items[mod(target.current, count)].focus({ preventScroll: true });
    };
    // Reaching a card with Tab brings it forward.
    const focus = (e: FocusEvent) => {
      const i = items.findIndex((li) => li.contains(e.target as Node));
      if (i >= 0 && i !== now.current.active && (e.target as Element).matches(":focus-visible") && !(e.target as Element).classList.contains("cert-pick")) now.current.choose(i);
    };
    const resize = () => {
      measure();
      draw(s.values);
    };
    const root = el.parentElement!;
    const watch = new ResizeObserver(resize);
    watch.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", drag);
    el.addEventListener("focusin", focus);
    root.addEventListener("keydown", key);
    window.addEventListener("reveal-replay", replay);
    return () => {
      s.stop();
      engine.current = null;
      seen.disconnect();
      watch.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", drag);
      el.removeEventListener("focusin", focus);
      root.removeEventListener("keydown", key);
      window.removeEventListener("reveal-replay", replay);
      el.removeAttribute("data-dragging");
      items.forEach((li, i) => {
        li.style.zIndex = "";
        cards[i].style.transform = "";
        cards[i].style.removeProperty("--veil");
        cards[i].style.removeProperty("--drift");
      });
    };
  }, [on, feel, list]);
}
