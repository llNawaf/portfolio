"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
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
      className="relative grid size-10 place-items-center rounded-full text-ink-soft transition-[background-color,color,transform] duration-300 hover:bg-surface-2/70 hover:text-ink active:scale-90"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
          transition={{ duration: 0.3, ease }}
        >
          {isDark ? <Moon className="size-[18px]" strokeWidth={1.6} /> : <Sun className="size-[18px]" strokeWidth={1.6} />}
        </motion.span>
      </AnimatePresence>
    </button>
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
      className="group relative rounded-full px-3 py-2 text-sm text-ink-soft transition-[background-color,color,transform] duration-300 hover:bg-surface-2/70 hover:text-ink active:scale-95"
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

export function Navbar({ name, monogram }: { name: string; monogram: string }) {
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
      <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
        <div className={container}>
          <nav
            aria-label={t("ui.menu")}
            className={`flex h-14 items-center justify-between gap-4 rounded-full border ps-5 pe-2 transition-[background-color,border-color,box-shadow] duration-500 ease-out-soft md:h-[60px] ${
              scrolled || open ? "border-line bg-bg/80 shadow-soft backdrop-blur-xl" : "border-transparent bg-transparent"
            }`}
          >
            <a href="#top" className="group flex items-center gap-3 rounded-full" onClick={() => setOpen(false)}>
              <span className="grid size-8 place-items-center rounded-full bg-ink text-[15px] font-bold text-bg transition-[background-color,transform] duration-500 ease-out-soft group-hover:bg-accent motion-safe:group-hover:rotate-[-8deg]">
                {monogram}
              </span>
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
                        className="absolute inset-0 rounded-full bg-surface-2/80 ring-1 ring-line"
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
                className="grid size-10 place-items-center rounded-full text-ink transition-[background-color,transform] duration-300 hover:bg-surface-2/70 active:scale-90 lg:hidden"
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
                className="mt-2 rounded-3xl border border-line bg-bg/95 p-3 shadow-lifted backdrop-blur-xl lg:hidden"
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
