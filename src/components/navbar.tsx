"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { container } from "./ui";

const links = ["about", "skills", "certifications", "projects", "contact"] as const;
const watched = ["top", "about", "focus", "skills", "certifications", "projects", "experience", "education", "contact"];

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

function ThemeToggle() {
  const t = useTranslations("ui");
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";
  const next = isDark ? "light" : "dark";

  const toggle = () => {
    const apply = () => setTheme(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply();
    document.startViewTransition(() => flushSync(apply));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("toggleTheme", { mode: t(next) })}
      title={t("toggleTheme", { mode: t(next) })}
      className="relative grid size-10 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2/70 hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -40, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 40, scale: 0.8 }}
          transition={{ duration: 0.3 }}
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
  return (
    <a
      href={`/${other}`}
      hrefLang={other}
      lang={other}
      title={t("switchLanguage")}
      onClick={(event) => {
        event.preventDefault();
        window.location.href = `/${other}${active && active !== "top" ? `#${active}` : ""}`;
      }}
      className={`rounded-full px-3 py-2 text-sm text-ink-soft transition-colors duration-300 hover:bg-surface-2/70 hover:text-ink ${
        other === "ar" ? "font-[family-name:var(--font-plex-arabic),system-ui]" : ""
      }`}
    >
      {t("otherLanguage")}
    </a>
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

  const isActive = (id: string) =>
    active === id || (id === "about" && active === "focus") || (id === "projects" && (active === "experience" || active === "education"));

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
      <div className={container}>
        <nav
          aria-label={t("ui.menu")}
          className={`flex h-14 items-center justify-between gap-4 rounded-full border ps-5 pe-2 transition-[background-color,border-color,box-shadow] duration-500 ease-out-soft md:h-[60px] ${
            scrolled || open ? "border-line bg-bg/75 shadow-soft backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid size-8 place-items-center rounded-full bg-ink font-display text-[17px] text-bg transition-colors duration-300 group-hover:bg-accent">
              {monogram}
            </span>
            <span className="hidden text-[15px] font-medium text-ink sm:block">{name}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive(id) ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[14px] transition-colors duration-300 ${
                    isActive(id) ? "text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {t(`nav.${id}`)}
                  {isActive(id) ? (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto block size-1 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <LanguageSwitch active={active} />
            <ThemeToggle />
            <a
              href="#contact"
              className="ms-1 hidden rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-bg transition-colors duration-300 hover:bg-accent md:inline-flex"
            >
              {t("ui.getInTouch")}
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("ui.closeMenu") : t("ui.openMenu")}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" strokeWidth={1.6} /> : <Menu className="size-5" strokeWidth={1.6} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-3xl border border-line bg-bg/95 p-3 shadow-lifted backdrop-blur-xl lg:hidden"
            >
              <ul>
                {links.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] text-ink transition-colors hover:bg-surface-2/60"
                    >
                      {t(`nav.${id}`)}
                      {isActive(id) ? <span className="size-1.5 rounded-full bg-accent" /> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
