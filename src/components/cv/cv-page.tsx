import Image from "next/image";
import page from "@/assets/cv/page.png";
import { lines, links, width, height } from "@/content/cv-page.json";

/**
 * The PDF's page, drawn from the PDF itself (scripts/cv.mjs): its picture, with the PDF's own text laid over it
 * invisibly so it can be selected, searched and read aloud, and its links where they are printed.
 */
/** Room around a printed link for a finger: away from a neighbouring line of links, or on both sides. */
const room = (y: number, h: number) => {
  const near = (from: number, to: number) => links.some((l) => l.y > y + from && l.y < y + to);
  return near(h / 2, h * 3) ? "up" : near(-h * 3, -h / 2) ? "down" : "both";
};

export function CvPage() {
  return (
    <div className="cv-page" dir="ltr" lang="en" style={{ aspectRatio: `${width} / ${height}` }}>
      <Image src={page} alt="" fill sizes="(min-width: 64rem) 1100px, 200vw" quality={90} className="cv-picture" />
      <svg viewBox={`0 0 ${width} ${height}`} className="cv-text">
        {lines.map((l) => (
          <text key={l.y} x={l.x} y={l.y + l.h * 0.78} fontSize={l.h * 0.88} textLength={l.w} lengthAdjust="spacingAndGlyphs">
            {l.text}
          </text>
        ))}
      </svg>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target={l.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={l.label}
          data-room={room(l.y, l.h)}
          style={{ left: `${(l.x / width) * 100}%`, width: `${(l.w / width) * 100}%`, "--y": `${(l.y / height) * 100}%`, "--h": `${(l.h / height) * 100}%` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
