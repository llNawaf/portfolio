import { ArrowUp, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pick, profile, type Locale } from "@/content/site";
import { BrandIcon } from "./icons";
import { container } from "./ui";

/** Compact deep pine footer: copyright, links and back to top on one line (stacked on phones). */
export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");
  const name = pick(profile.name, locale);

  const icon =
    "grid size-10 place-items-center rounded-full border border-alabaster/15 text-alabaster/75 transition-[color,background-color,border-color,transform] duration-300 ease-out-soft hover:border-alabaster hover:bg-alabaster hover:text-pine active:scale-95 motion-safe:hover:-translate-y-0.5";
  const links = [
    { key: "linkedin", label: "LinkedIn", href: profile.links.linkedin, el: <BrandIcon name="linkedin" className="size-4" /> },
    { key: "github", label: "GitHub", href: profile.links.github, el: <BrandIcon name="github" className="size-[17px]" /> },
    { key: "gitlab", label: "GitLab", href: profile.links.gitlab, el: <BrandIcon name="gitlab" className="size-[17px]" /> },
  ];

  return (
    <footer className="on-pine mt-16 bg-pine text-alabaster md:mt-20 border-t border-transparent dark:border-line dark:bg-[#091416]">
      <div className={`${container} grid gap-5 py-7 sm:grid-cols-[1fr_auto_1fr] sm:items-center`}>
        <nav aria-label={t("footerNav")} className="sm:col-start-2 sm:row-start-1">
          <ul className="flex items-center gap-2">
            {links.map((l) => (
              <li key={l.key}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label} (${t("newTab")})`} title={l.label} className={icon}>
                  {l.el}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} aria-label={`${t("email")}: ${profile.email}`} title={t("email")} className={icon}>
                <Mail className="size-[17px]" strokeWidth={1.6} />
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center justify-between gap-4 text-[13.5px] sm:contents">
          <p className="text-alabaster/55 sm:col-start-1 sm:row-start-1">
            © {new Date().getFullYear()} {name}. {t("rights")}
          </p>
          <a
            href="#top"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full py-1 text-alabaster/70 transition-colors duration-300 hover:text-alabaster sm:col-start-3 sm:row-start-1 sm:justify-self-end"
          >
            {t("backToTop")}
            <span className="grid size-8 place-items-center overflow-hidden rounded-full border border-alabaster/20 transition-[border-color,background-color,color] duration-300 group-hover:border-alabaster group-hover:bg-alabaster group-hover:text-pine">
              <span className="relative grid size-3.5">
                <ArrowUp className="col-start-1 row-start-1 size-3.5 transition-transform duration-500 ease-out-soft motion-safe:group-hover:-translate-y-[180%]" aria-hidden />
                <ArrowUp className="col-start-1 row-start-1 size-3.5 translate-y-[180%] transition-transform duration-500 ease-out-soft motion-safe:group-hover:translate-y-0" aria-hidden />
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
