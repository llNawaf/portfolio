"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Preview } from "@/content/site";
import { usePreview } from "../preview";

type Props = Preview & { alt: string; sizes: string };

const FADE_MS = 450;

/**
 * A still thumbnail that turns into a silent screen recording while its card is previewed,
 * like an interactive GIF. The still is the recording's first frame, so starting and
 * resetting are seamless. On a mouse device the video is fetched once the card is near the
 * viewport, so hover starts at once; on touch it is fetched on the first tap.
 */
export function PreviewVideo({ src, poster, alt, sizes }: Props) {
  const { active } = usePreview();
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
    if (active || (near && canHover && !saveData)) setMount(true);
  }, [active, near, mount]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active) {
      v.currentTime = 0;
      v.play().catch(() => {});
      return;
    }
    // Fade back to the still, then rewind so the next hover starts from the beginning.
    setShown(false);
    const id = window.setTimeout(() => {
      v.pause();
      v.currentTime = 0;
    }, FADE_MS);
    return () => window.clearTimeout(id);
  }, [active, mount]);

  return (
    <div ref={wrap} className="relative size-full">
      <Image src={poster} alt={alt} fill sizes={sizes} placeholder="blur" quality={90} className="object-cover object-top" />
      {mount ? (
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => active && setShown(true)}
          style={{ transitionDuration: `${FADE_MS}ms` }}
          className={`absolute inset-0 size-full object-cover object-top transition-opacity ease-out-soft ${shown && active ? "opacity-100" : "opacity-0"}`}
        >
          <source src={`/previews/${src}.webm`} type="video/webm" />
          <source src={`/previews/${src}.mp4`} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
