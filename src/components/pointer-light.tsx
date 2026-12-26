"use client";

import { useEffect, useRef } from "react";

/** A soft light that trails the pointer across its parent card. Transform only; CSS shows it on hover. */
export function PointerLight() {
  const wrap = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const card = wrap.current?.parentElement;
    const light = wrap.current?.firstElementChild as HTMLElement | null;
    if (!card || !light) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      light.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
    };
    card.addEventListener("pointermove", move, { passive: true });
    return () => card.removeEventListener("pointermove", move);
  }, []);
  return (
    <span ref={wrap} aria-hidden className="pointer-light">
      <i />
    </span>
  );
}
