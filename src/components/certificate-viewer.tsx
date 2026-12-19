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

/**
 * A certificate thumbnail that opens the full image in a modal dialog.
 * The native <dialog> traps focus, closes on Escape and returns focus to the button.
 */
export function CertificateViewer({ image, alt, openLabel, closeLabel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  const open = () => {
    document.documentElement.style.overflow = "hidden";
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={`${openLabel}: ${alt}`}
        className="group/cert relative block w-full overflow-hidden rounded-2xl border border-line bg-surface-2/70 p-3 text-start sm:p-4"
      >
        <span className="relative block aspect-[16/11] overflow-hidden rounded-lg">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 520px, 90vw"
            placeholder="blur"
            className="object-contain transition-transform duration-700 ease-out-soft motion-safe:group-hover/cert:scale-[1.03]"
          />
        </span>
        <span className="absolute bottom-5 end-5 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-[12.5px] font-semibold text-bg opacity-90 backdrop-blur transition-opacity duration-300 group-hover/cert:opacity-100 sm:bottom-6 sm:end-6">
          <Maximize2 className="size-3.5" strokeWidth={2} aria-hidden />
          {openLabel}
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => (document.documentElement.style.overflow = "")}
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
            className="absolute -top-3 end-[-0.75rem] grid size-10 place-items-center rounded-full bg-ink text-bg shadow-lifted transition-colors duration-300 hover:bg-accent sm:-top-4 sm:end-[-1rem]"
          >
            <X className="size-5" strokeWidth={2} aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  );
}
