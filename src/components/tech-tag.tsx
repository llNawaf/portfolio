import { Activity, BarChart3, Cpu, KeyRound, Network, ScrollText, ShieldCheck } from "lucide-react";
import type { SkillGlyph } from "@/content/site";
import { BrandIcon } from "./icons";
import { logos, type LogoName } from "./logos";

const glyphs: Record<SkillGlyph, typeof Cpu> = {
  key: KeyRound,
  network: Network,
  activity: Activity,
  logs: ScrollText,
  shield: ShieldCheck,
  chart: BarChart3,
  cpu: Cpu,
};

/** Relative luminance (WCAG). */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
// The page backgrounds of the two themes (--bg).
const LIGHT_BG = luminance("#f4efe6");
const DARK_BG = luminance("#0d1a1c");

/**
 * Hover colours for a brand. The icon takes the official colour where it stays legible on
 * the page; otherwise (pale yellows on the light theme, near-black marks on the dark theme)
 * the icon keeps the ink colour and the brand colour shows in the tag's tint and border.
 */
function brandVars(hex: string, twoTone = false): React.CSSProperties {
  const l = luminance(hex);
  // A two-tone mark (JavaScript's black letters on yellow) is legible in its own colours.
  // 1.8:1 keeps the brand orange of AWS (its established hover colour) while pale yellows fall back.
  const onLight = twoTone || contrast(l, LIGHT_BG) >= 1.8;
  const onDark = contrast(l, DARK_BG) >= 2;
  return {
    "--tech": hex,
    // Text and icon on a full brand fill: whichever of white and pine reads better.
    "--tech-on": contrast(l, 1) >= contrast(l, luminance("#162a2c")) ? "#ffffff" : "#162a2c",
    "--tech-icon": onLight ? hex : "var(--ink)",
    "--tech-icon-dark": onDark ? hex : "var(--ink)",
    "--tech-tint-dark": onDark ? hex : "var(--ink)",
  } as React.CSSProperties;
}

const sizes = {
  md: { tag: "tech-md gap-2 rounded-xl px-3 py-2 text-[14px] text-ink", logo: "size-[17px]", wide: "h-[13px] w-auto", glyph: "size-[17px]" },
  sm: { tag: "tech-sm gap-1.5 rounded-lg px-2.5 py-1 text-[12.5px] text-ink-soft", logo: "size-[13px]", wide: "h-[10px] w-auto", glyph: "size-[13px]" },
} as const;

/**
 * A technology tag: neutral at rest; on hover (and on tap, and on keyboard focus where the
 * tag is focusable) the icon takes its brand colour and grows slightly, and the tag picks up
 * a tint and border in that colour. Concepts without a brand use the site's accent colour.
 * All motion is in CSS (globals.css, ".tech") and is dropped with reduced motion.
 */
export function TechTag({ label, logo, glyph, size = "md" }: { label: React.ReactNode; logo?: LogoName; glyph?: SkillGlyph; size?: keyof typeof sizes }) {
  const s = sizes[size];
  let icon: React.ReactNode = null;
  let style: React.CSSProperties | undefined;

  if (logo) {
    style = brandVars(logos[logo].hex, logo === "javascript");
    const wide = logo === "aws" || logo === "oracle";
    icon = (
      <span className="tech-icon relative inline-grid shrink-0 place-items-center" aria-hidden>
        {/* JavaScript's mark is a yellow square with black letters: the letters are cut out of
            the path, so a black square sits behind it and only shows through on hover. */}
        {logo === "javascript" ? <span className="tech-js-letters absolute inset-[2px] rounded-[1px]" /> : null}
        <BrandIcon name={logo} className={`relative ${wide ? s.wide : s.logo}`} />
      </span>
    );
  } else if (glyph) {
    const Glyph = glyphs[glyph];
    icon = (
      <span className="tech-icon inline-grid shrink-0 place-items-center" aria-hidden>
        <Glyph className={s.glyph} strokeWidth={1.6} />
      </span>
    );
  }

  return (
    <span data-concept={logo ? undefined : ""} style={style} className={`tech inline-flex items-center border border-line bg-bg font-medium ${s.tag}`}>
      <span className="tech-cap">
        {icon}
        <span className="tech-label">{label}</span>
      </span>
    </span>
  );
}
