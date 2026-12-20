"use client";

import Image, { type StaticImageData } from "next/image";
import { Maximize2, X } from "lucide-react";
import { useRef } from "react";

type Props = {
  image: StaticImageData;
  alt: string;
  openLabel: string;
  closeLabel: string;
};

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A certificate thumbnail that opens the full image in a modal dialog.
 * The native <dialog> traps focus, closes on Escape and returns focus to the button.
 * The dialog grows out of the thumbnail and shrinks back into it when closed.
 */
export function CertificateViewer({ image, alt, openLabel, closeLabel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumb = useRef<HTMLButtonElement>(null);

  const open = () => {
    const d = dialog.current;
    const t = thumb.current;
    if (!d || !t) return;
    // Offset from the screen centre to the thumbnail, and its size relative to the open view.
    const r = t.getBoundingClientRect();
    const target = Math.min(1024, window.innerWidth * 0.94);
    d.style.setProperty("--from-x", `${r.left + r.width / 2 - window.innerWidth / 2}px`);
    d.style.setProperty("--from-y", `${r.top + r.height / 2 - window.innerHeight / 2}px`);
    d.style.setProperty("--from-s", `${Math.max(0.2, Math.min(1, r.width / target))}`);
    document.documentElement.style.overflow = "hidden";
    d.showModal();
  };

  const close = () => {
    const d = dialog.current;
    if (!d || !d.open || d.hasAttribute("data-closing")) return;
    if (reduced()) return d.close();
    d.setAttribute("data-closing", "");
    const done = () => {
      d.removeAttribute("data-closing");
      d.close();
    };
    d.addEventListener("animationend", done, { once: true });
    window.setTimeout(() => d.open && done(), 420);
  };

  return (
    <>
      <button
        ref={thumb}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={`${openLabel}: ${alt}`}
        className="group/cert relative block w-full overflow-hidden rounded-2xl border border-line bg-surface-2/70 p-3 text-start transition-[border-color,box-shadow] duration-500 ease-out-soft hover:border-line-strong hover:shadow-soft active:scale-[0.995] sm:p-4"
      >
        <span className="relative block aspect-[16/11] overflow-hidden rounded-lg">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 520px, 90vw"
            placeholder="blur"
            className="object-contain transition-transform duration-[900ms] ease-out-soft motion-safe:group-hover/cert:scale-[1.045]"
          />
        </span>
        <span className="absolute bottom-5 end-5 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-[12.5px] font-semibold text-bg opacity-90 backdrop-blur transition-[opacity,transform,background-color] duration-500 ease-out-soft group-hover/cert:bg-ink group-hover/cert:opacity-100 motion-safe:group-hover/cert:-translate-y-0.5 sm:bottom-6 sm:end-6">
          <Maximize2 className="size-3.5 transition-transform duration-500 ease-out-soft motion-safe:group-hover/cert:scale-110" strokeWidth={2} aria-hidden />
          {openLabel}
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => (document.documentElement.style.overflow = "")}
        onCancel={(e) => {
          // Escape: play the closing animation instead of closing at once.
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close();
        }}
        className="cert-dialog m-auto max-h-[92dvh] w-[min(64rem,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-[rgb(13_26_28/0.78)] backdrop:backdrop-blur-sm"
      >
        <div className="relative rounded-2xl bg-surface p-2 shadow-lifted sm:p-3">
          <Image
            src={image}
            alt={alt}
            sizes="(min-width: 1100px) 1024px, 94vw"
            className="h-auto max-h-[84dvh] w-full rounded-xl object-contain"
          />
          <button
            type="button"
            onClick={close}
            aria-label={closeLabel}
            className="absolute -top-3 end-[-0.75rem] grid size-10 place-items-center rounded-full bg-ink text-bg shadow-lifted transition-[background-color,transform] duration-300 hover:bg-accent active:scale-95 motion-safe:hover:rotate-90 sm:-top-4 sm:end-[-1rem]"
          >
            <X className="size-5" strokeWidth={2} aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  );
}
