"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Monogram } from "./monogram";
import { container } from "./ui";

const links = ["about", "certifications", "projects", "skills", "contact"] as const;
const watched = ["top", "about", "certifications", "projects", "skills", "contact"];
const ease = [0.22, 1, 0.36, 1] as const;

function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    watched.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A thin terracotta line under the bar that fills as the page is read. */
function ScrollProgress({ label }: { label: string }) {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const spring = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      title={label}
      style={{ scaleX: reduce ? scrollYProgress : spring }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent/80 rtl:origin-right"
    />
  );
}

function ThemeToggle() {
  const t = useTranslations("ui");
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";
  const next = isDark ? "light" : "dark";

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    // From now on the glyph animates between states (see .theme-anim in globals.css).
    document.documentElement.classList.add("theme-anim");
    const apply = () => setTheme(next);
    if (!document.startViewTransition || prefersReduced()) return apply();
    // The new theme opens as a circle centred on the button.
    const r = event.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(() => flushSync(apply));
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("toggleTheme", { mode: t(next) })}
      title={t("toggleTheme", { mode: t(next) })}
      className="group grid size-10 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:text-ink"
    >
      <ThemeGlyph />
    </button>
  );
}

/**
 * Sun to moon in one drawing: the core grows while a shadow disc slides over it to leave a
 * crescent, and the rays turn and draw in. Driven by the html "dark" class in CSS
 * (globals.css, .theme-glyph), so the first paint already shows the right state.
 */
function ThemeGlyph() {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="0 0 24 24" className="theme-glyph size-[19px] transition-transform duration-500 ease-out-soft group-active:scale-90" aria-hidden>
      <mask id="theme-glyph-moon">
        <rect width="24" height="24" fill="#fff" />
        <circle className="theme-glyph-shade" cx="12" cy="12" r="8" fill="#000" />
      </mask>
      <circle className="theme-glyph-core" cx="12" cy="12" r="8" fill="currentColor" mask="url(#theme-glyph-moon)" />
      <g className="theme-glyph-rays" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        {rays.map((deg) => (
          <line key={deg} x1="12" y1="2.2" x2="12" y2="4.4" transform={`rotate(${deg} 12 12)`} />
        ))}
      </g>
    </svg>
  );
}

function LanguageSwitch({ active }: { active: string }) {
  const t = useTranslations("ui");
  const locale = useLocale();
  const other = locale === "ar" ? "en" : "ar";
  // Coming back with the Back button restores the faded page from cache: undo the fade.
  useEffect(() => {
    const reset = () => document.documentElement.classList.remove("leaving");
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);
  return (
    <a
      href={`/${other}`}
      hrefLang={other}
      lang={other}
      title={t("switchLanguage")}
      onClick={(event) => {
        event.preventDefault();
        const go = () => (window.location.href = `/${other}${active && active !== "top" ? `#${active}` : ""}`);
        if (prefersReduced()) return go();
        // A short fade so the switch reads as one movement rather than a reload.
        document.documentElement.classList.add("leaving");
        window.setTimeout(go, 190);
      }}
      className="group relative rounded-full px-3 py-2 text-sm text-ink-soft transition-[color,transform] duration-300 hover:text-ink active:scale-95"
    >
      {t("otherLanguage")}
    </a>
  );
}

/** Two lines that turn into a cross. */
function MenuIcon({ open }: { open: boolean }) {
  const line = "absolute start-1/2 top-1/2 block h-[1.5px] w-[18px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ease-out-soft rtl:translate-x-1/2";
  return (
    <span aria-hidden className="relative block size-5">
      <span className={`${line} ${open ? "-translate-y-1/2 rotate-45" : "-translate-y-[4px]"}`} />
      <span className={`${line} ${open ? "-translate-y-1/2 -rotate-45" : "translate-y-[3px]"}`} />
    </span>
  );
}

export function Navbar({ name }: { name: string }) {
  const t = useTranslations();
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (id: string) => active === id;

  return (
    <>
      <ScrollProgress label={t("ui.scrollProgress")} />
      {/* Transparent over the top of the page; once scrolled it settles a little higher and
          becomes a pane of frosted glass, so text behind it stays out of the way. */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-700 ease-out-soft ${scrolled || open ? "pt-2.5 md:pt-3" : "pt-4 md:pt-6"}`}
      >
        <div className={container}>
          <nav
            aria-label={t("ui.menu")}
            data-glass={scrolled || open ? "on" : "off"}
            className="nav-glass flex h-14 items-center justify-between gap-4 rounded-full ps-4 pe-1.5 md:h-[58px] md:ps-5"
          >
            <a href="#top" className="group flex items-center gap-3 rounded-full" onClick={() => setOpen(false)}>
              <Monogram className="size-7 text-ink transition-[color,transform] duration-500 ease-out-soft group-hover:text-accent motion-safe:group-hover:scale-[1.06]" />
              <span className="sr-only sm:hidden">{name}</span>
              <span className="hidden text-[15px] font-medium text-ink sm:block">{name}</span>
            </a>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {links.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive(id) ? "true" : undefined}
                    className={`group relative block rounded-full px-3.5 py-2 text-[14px] transition-colors duration-300 ${
                      isActive(id) ? "text-ink" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {isActive(id) ? (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-ink/[0.06] dark:bg-white/[0.07]"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">
                      {t(`nav.${id}`)}
                      {/* Hover: a short underline that draws from the start edge. */}
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-400 ease-out-soft rtl:origin-right ${
                          isActive(id) ? "" : "group-hover:scale-x-100"
                        }`}
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-1">
              <LanguageSwitch active={active} />
              <ThemeToggle />
              <a
                href="#contact"
                className="ms-1 hidden rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-bg transition-[background-color,transform] duration-300 hover:bg-accent active:scale-[0.97] md:inline-flex"
              >
                {t("ui.getInTouch")}
              </a>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full text-ink transition-transform duration-300 active:scale-90 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t("ui.closeMenu") : t("ui.openMenu")}
                onClick={() => setOpen((v) => !v)}
              >
                <MenuIcon open={open} />
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open ? (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.3, ease }}
                style={{ transformOrigin: "top center" }}
                className="nav-glass mt-2 rounded-3xl p-3 lg:hidden"
                data-glass="on"
              >
                <motion.ul initial="hidden" animate="shown" variants={{ shown: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } } }}>
                  {links.map((id) => (
                    <motion.li
                      key={id}
                      variants={{ hidden: { opacity: 0, y: -6 }, shown: { opacity: 1, y: 0, transition: { duration: 0.35, ease } } }}
                    >
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(id) ? "true" : undefined}
                        className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] text-ink transition-colors hover:bg-surface-2/60 active:bg-surface-2"
                      >
                        {t(`nav.${id}`)}
                        {isActive(id) ? <span className="size-1.5 rounded-full bg-accent" /> : null}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
