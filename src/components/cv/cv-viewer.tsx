"use client";

import dynamic from "next/dynamic";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import { prefersReduced } from "@/design/morph";
import { buttonSecondary } from "../ui";

/** The one CV, for both languages. The viewer shows this file's own page; Download saves the file itself. */
const FILE = "/files/Nawaf-Almatrafi-CV.pdf";

// Fetched when someone reaches for the button, so the page itself does not carry the CV.
const load = () => void import("./cv-page");
const CvPage = dynamic(() => import("./cv-page").then((m) => m.CvPage), { ssr: false, loading: () => <div className="cv-page cv-loading" /> });

/** A sheet with a folded corner; its lines are written again on hover (cv.css). */
export function SheetIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 2H5.5A1.5 1.5 0 0 0 4 3.5v13A1.5 1.5 0 0 0 5.5 18h9a1.5 1.5 0 0 0 1.5-1.5V6z" />
      <path d="M12 2v4h4" />
      <path className="sheet-line" d="M7 9.5h6" />
      <path className="sheet-line" d="M7 12h6" />
      <path className="sheet-line" d="M7 14.5h3.5" />
    </svg>
  );
}

type Props = { name: string; labels: { open: string; title: string; download: string; close: string; zoomIn: string; zoomOut: string } };

/**
 * The CV button and the viewer it opens. A native <dialog>: it keeps focus inside, makes the page
 * behind it inert and closes on Escape. The page behind stops scrolling while it is open.
 */
export function CvViewer({ name, labels }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  // Phones: the whole page first, then large enough to read, moved around with a finger.
  const [zoomed, setZoomed] = useState(false);

  const open = () => {
    const page = document.documentElement;
    // Where scrollbars take up room, the page keeps its width when they go.
    const bar = window.innerWidth - page.clientWidth;
    page.style.overflow = "hidden";
    if (bar) page.style.paddingInlineEnd = `${bar}px`;
    setOpened(true);
    setZoomed(false);
    dialog.current?.showModal();
    reader.current?.scrollTo(0, 0);
    // The reader takes focus, so the arrow keys, Page Down and Space scroll the CV at once.
    reader.current?.focus({ preventScroll: true });
  };

  const close = () => {
    const d = dialog.current;
    if (!d?.open || d.hasAttribute("data-closing")) return;
    if (prefersReduced()) return d.close();
    d.setAttribute("data-closing", "");
    // Once the sheet and its backdrop have left; closed directly if they were interrupted.
    Promise.allSettled(d.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => {
      d.removeAttribute("data-closing");
      d.close();
    });
  };

  const onClose = () => {
    const page = document.documentElement;
    page.style.overflow = "";
    page.style.paddingInlineEnd = "";
    // Safari does not focus a clicked button, so the browser may have nothing to return to.
    button.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <button ref={button} type="button" aria-haspopup="dialog" onClick={open} onPointerEnter={load} onFocus={load} className={`cv-open ${buttonSecondary}`}>
        <SheetIcon className="size-[18px]" />
        {labels.open}
      </button>

      <dialog
        ref={dialog}
        aria-label={`${labels.title}: ${name}`}
        className="cv-dialog"
        onClose={onClose}
        onCancel={(e) => {
          // Escape: play the closing animation instead of closing at once.
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="cv-frame">
          <div className="cv-bar">
            <p>
              <span>{name}</span>
              <span>{labels.title}</span>
            </p>
            <a href={FILE} download className="press cv-download">
              <Download className="size-4" strokeWidth={1.8} aria-hidden />
              {labels.download}
            </a>
            <button type="button" onClick={() => setZoomed((v) => !v)} aria-pressed={zoomed} aria-label={zoomed ? labels.zoomOut : labels.zoomIn} className="press cv-close cv-zoom">
              {zoomed ? <ZoomOut className="size-5" strokeWidth={1.8} aria-hidden /> : <ZoomIn className="size-5" strokeWidth={1.8} aria-hidden />}
            </button>
            <button type="button" onClick={close} aria-label={labels.close} title={labels.close} className="press cv-close">
              <X className="size-5" strokeWidth={1.8} aria-hidden />
            </button>
          </div>
          <div ref={reader} tabIndex={0} role="region" aria-label={labels.title} className="cv-reader" data-zoom={zoomed ? "" : undefined}>
            {opened ? <CvPage /> : null}
          </div>
        </div>
      </dialog>
    </>
  );
}
