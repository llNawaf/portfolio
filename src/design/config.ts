/**
 * The combination the site ships with, and how a combination is applied.
 *
 * A configuration becomes data attributes on <html>. Layouts and motion are CSS keyed to those
 * attributes (src/app/design/*.css). SHIPPED, at the end, is what every visitor sees.
 */

export type DesignKey = keyof typeof ATTR;
export type DesignConfig = Record<DesignKey, string>;

export const ATTR = {
  arabicFont: "data-ar-font",
  identity: "data-identity",
  tags: "data-tags",
  cvButton: "data-cv",
  aboutText: "data-about-text",
  hero: "data-hero",
  heroEntrance: "data-hero-in",
  about: "data-about",
  aboutHead: "data-about-head",
  certs: "data-certs",
  certMotion: "data-cert-in",
  certMove: "data-cert-move",
  certAuto: "data-cert-auto",
  certTime: "data-cert-time",
  projects: "data-projects",
  projectText: "data-project-text",
  depthMotion: "data-depth",
  projectHover: "data-hover",
  advance: "data-advance",
  skills: "data-skills",
  softSkills: "data-soft",
  scrollStyle: "data-scroll-style",
  navStyle: "data-nav-style",
  scroll: "data-scroll",
  motion: "data-motion",
  intensity: "data-intensity",
  rhythm: "data-rhythm",
  scrollMode: "data-scroll-mode",
  revealDistance: "data-r-dist",
  revealTime: "data-r-time",
  revealStagger: "data-r-stagger",
  parallax: "data-parallax",
  linked: "data-linked",
  sticky: "data-sticky",
  sectionChange: "data-section",
  buttons: "data-buttons",
  navMark: "data-nav",
  light: "data-light",
  themeChange: "data-theme-change",
} as const;

/** What "auto" means under each motion style. */
const FOLLOW: Record<string, Pick<DesignConfig, "heroEntrance" | "certMotion" | "projectHover" | "scroll" | "themeChange">> = {
  elegant: { heroEntrance: "words", certMotion: "unveil", projectHover: "zoom", scroll: "rise", themeChange: "circle" },
  cinematic: { heroEntrance: "mask", certMotion: "deal", projectHover: "immerse", scroll: "depth", themeChange: "down" },
  spring: { heroEntrance: "spring", certMotion: "hang", projectHover: "lift", scroll: "rise", themeChange: "circle" },
  editorial: { heroEntrance: "mask", certMotion: "unveil", projectHover: "aperture", scroll: "mask", themeChange: "wipe" },
  fluid: { heroEntrance: "stagger", certMotion: "deal", projectHover: "focus", scroll: "drift", themeChange: "circle" },
  minimal: { heroEntrance: "stagger", certMotion: "still", projectHover: "zoom", scroll: "still", themeChange: "fade" },
};

type ScrollKey = "scroll" | "revealDistance" | "revealTime" | "revealStagger" | "parallax" | "linked" | "sticky" | "sectionChange";

const modeOf = (scroll: string, revealDistance: string, revealTime: string, revealStagger: string, parallax: string, linked: string, sticky: string, sectionChange: string) => ({ scroll, revealDistance, revealTime, revealStagger, parallax, linked, sticky, sectionChange });

/** What each scroll experience sets, for every scroll control left on "auto". */
const SCROLL: Record<string, Record<ScrollKey, string>> = {
  //                 reveal    distance  time      stagger   parallax  linked    sticky     sections
  natural: modeOf("rise", "short", "quick", "tight", "off", "off", "off", "none"),
  premium: modeOf("tilt", "medium", "medium", "wide", "gentle", "gentle", "off", "none"),
  editorial: modeOf("mask", "medium", "medium", "medium", "gentle", "gentle", "off", "curtain"),
  cinematic: modeOf("depth", "long", "slow", "wide", "medium", "strong", "off", "recede"),
  sticky: modeOf("rise", "medium", "medium", "medium", "gentle", "off", "both", "none"),
  layered: modeOf("rise", "medium", "medium", "medium", "off", "gentle", "pin", "cover"),
  fluid: modeOf("drift", "medium", "medium", "medium", "strong", "gentle", "off", "none"),
  minimal: modeOf("still", "short", "quick", "tight", "off", "off", "off", "none"),
};
const CALM = modeOf("rise", "medium", "medium", "medium", "gentle", "off", "off", "none");

/** The attributes for a configuration, with every "auto" resolved. */
export function attributes(config: DesignConfig): Record<string, string> {
  // Scroll controls follow the scroll experience; without one, and for everything else, the motion style.
  const follow: Partial<DesignConfig> = { ...CALM, ...FOLLOW[config.motion], ...SCROLL[config.scrollMode] };
  return Object.fromEntries((Object.keys(ATTR) as DesignKey[]).map((k) => [ATTR[k], config[k] === "auto" ? follow[k]! : config[k]]));
}

/**
 * The combination the website is built with, for every visitor: the design approved for release on December 26, 2026.
 */
export const SHIPPED: DesignConfig = {
  arabicFont: "readex",
  // The two weights of profile.title with profile.path beneath them (hero.css).
  identity: "traced",
  tags: "none",
  cvButton: "adaptive",
  aboutText: "current",
  hero: "strokes",
  heroEntrance: "auto",
  about: "margin",
  aboutHead: "title",
  certs: "podium",
  certMotion: "hang",
  certMove: "spring",
  certAuto: "automatic",
  certTime: "3",
  projects: "morph",
  projectText: "lead",
  depthMotion: "smooth",
  projectHover: "auto",
  advance: "guided",
  skills: "milled",
  softSkills: "grid",
  // How sections enter and leave (scroll-hybrids.css).
  scrollStyle: "depthflow",
  // The navigation bar's surface (nav-styles.css).
  navStyle: "veil",
  scroll: "auto",
  motion: "fluid",
  intensity: "balanced",
  rhythm: "regular",
  scrollMode: "auto",
  revealDistance: "auto",
  revealTime: "auto",
  revealStagger: "auto",
  parallax: "auto",
  linked: "auto",
  sticky: "auto",
  sectionChange: "auto",
  buttons: "swap",
  navMark: "pill",
  light: "on",
  themeChange: "auto",
};
