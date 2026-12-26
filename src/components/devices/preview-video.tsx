"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Preview } from "@/content/site";
import { REWIND_MS, usePreview } from "../preview";

type Props = Preview & { alt: string; sizes: string };

/**
 * A still thumbnail that turns into a silent screen recording while its card is previewed,
 * like an interactive GIF. The still is the recording's first frame, so starting and
 * resetting are seamless. On a mouse device the video is fetched once the card is near the
 * viewport, so it starts at once; on touch it is fetched when its project is reached.
 */
export function PreviewVideo({ src, poster, alt, sizes }: Props) {
  const { active: on, part, report, ended, refuse } = usePreview();
  const active = on && part === "screen";
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const near = useInView(wrap, { margin: "200px 0px", once: true });
  const [mount, setMount] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (mount) return;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    // Fetched ahead only where hover can start it; with reduced motion only the play button does.
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (on || (near && canHover && !saveData)) setMount(true);
  }, [on, near, mount]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active) {
      // Back before it had rewound: it carries on from where it was, without a jump.
      if (!v.paused) setShown(true);
      else {
        v.currentTime = 0;
        // Low power mode, for one: the still stays, and the play button with it.
        v.play().catch((e: DOMException) => e.name === "NotAllowedError" && refuse());
      }
      // The line reads the recording's own clock, so it waits when the video waits.
      let frame = 0;
      const read = () => {
        report(v.duration ? v.currentTime / v.duration : 0);
        frame = requestAnimationFrame(read);
      };
      read();
      return () => cancelAnimationFrame(frame);
    }
    // Fade back to the still, then rewind so the next hover starts from the beginning.
    setShown(false);
    const id = window.setTimeout(() => {
      v.pause();
      v.currentTime = 0;
    }, REWIND_MS);
    return () => window.clearTimeout(id);
  }, [active, mount, report, refuse]);

  return (
    <div ref={wrap} className="relative size-full">
      <Image src={poster} alt={alt} fill sizes={sizes} placeholder="blur" quality={90} className="object-cover object-top" />
      {mount ? (
        <video
          ref={video}
          muted
          onEnded={(e) => {
            if (!active || !ended()) return;
            e.currentTarget.currentTime = 0;
            e.currentTarget.play().catch(() => {});
          }}
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => active && setShown(true)}
          style={{ transitionDuration: `${REWIND_MS}ms` }}
          className={`absolute inset-0 size-full object-cover object-top transition-opacity ease-out-soft ${shown && active ? "opacity-100" : "opacity-0"}`}
        >
          <source src={`/previews/${src}.webm`} type="video/webm" />
          <source src={`/previews/${src}.mp4`} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}

/**
 * A silent film that plays in the place of the photograph in front of it. Its first frame is that photograph, so it comes to
 * life where it stands; at its end the photograph is back, and the recording beside it has its turn.
 */
export function CoverFilm({ src }: { src: string }) {
  const { active: on, part, report, ended, refuse } = usePreview();
  const active = on && part === "film";
  const video = useRef<HTMLVideoElement>(null);
  const [mount, setMount] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (on) setMount(true);
  }, [on]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active) {
      if (!v.paused) setShown(true);
      else {
        v.currentTime = 0;
        v.play().catch((e: DOMException) => e.name === "NotAllowedError" && refuse());
      }
      let frame = 0;
      const read = () => {
        report(v.duration ? v.currentTime / v.duration : 0);
        frame = requestAnimationFrame(read);
      };
      read();
      return () => cancelAnimationFrame(frame);
    }
    setShown(false);
    const id = window.setTimeout(() => {
      v.pause();
      v.currentTime = 0;
    }, REWIND_MS);
    return () => window.clearTimeout(id);
  }, [active, mount, report, refuse]);

  return mount ? (
    <video
      ref={video}
      src={`/previews/${src}.mp4`}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      onPlaying={() => active && setShown(true)}
      onEnded={() => active && ended()}
      // Without the film there is still the recording.
      onError={() => active && ended()}
      style={{ transitionDuration: `${REWIND_MS}ms` }}
      className={`cover-photo cover-film ${shown && active ? "opacity-100" : "opacity-0"}`}
    />
  ) : null;
}
