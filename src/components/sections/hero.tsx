import { ArrowRight, FileText, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pick, profile, type Locale } from "@/content/site";
import { HeroBackdrop } from "../hero-backdrop";
import { BrandIcon } from "../icons";
import { Reveal } from "../reveal";
import { buttonPrimary, buttonSecondary, container } from "../ui";

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");
  const socials = [
    { name: "github" as const, href: profile.links.github, label: "GitHub" },
    { name: "linkedin" as const, href: profile.links.linkedin, label: "LinkedIn" },
    { name: "gitlab" as const, href: profile.links.gitlab, label: "GitLab" },
  ];

  return (
    <section id="top" className="relative isolate overflow-hidden pb-20 pt-36 md:pb-28 md:pt-48">
      <HeroBackdrop />
      <div className={`${container} grid gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4.2fr)] lg:items-end lg:gap-20`}>
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[13px] text-ink-soft backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-accent/50 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {pick(profile.availability, locale)}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="display mt-8 text-[clamp(3.4rem,9.5vw,7.4rem)] text-ink">{pick(profile.name, locale)}</h1>
            {locale === "ar" ? (
              <p lang="en" dir="ltr" className="mt-1 text-end font-[family-name:var(--font-instrument)] text-2xl text-ink-faint">
                {profile.name.en}
              </p>
            ) : null}
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-lg font-medium text-ink md:text-xl">{pick(profile.title, locale)}</p>
            <p className="mt-5 max-w-[38rem] text-[17px] leading-relaxed text-ink-soft text-pretty">{pick(profile.tagline, locale)}</p>
            <p className="mt-4 max-w-[38rem] text-[15.5px] leading-relaxed text-ink-faint text-pretty">{pick(profile.intro, locale)}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href="#projects" className={`${buttonPrimary} group`}>
                {t("viewProjects")}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </a>
              <a href="#contact" className={buttonSecondary}>
                {t("getInTouch")}
              </a>
              {profile.resumeUrl ? (
                <a href={profile.resumeUrl} className={`${buttonSecondary} border-transparent`}>
                  <FileText className="size-4" strokeWidth={1.6} />
                  {t("viewResume")}
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <aside className="rounded-[1.75rem] border border-line bg-surface/80 p-7 shadow-soft backdrop-blur-md md:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow text-ink-faint">{t("atAGlance")}</p>
              <p className="flex items-center gap-1.5 text-[13px] text-ink-faint">
                <MapPin className="size-3.5" strokeWidth={1.6} />
                {pick(profile.location, locale)}
              </p>
            </div>
            <dl className="mt-6 divide-y divide-line">
              {profile.glance.map((row) => (
                <div key={row.label.en} className="py-4 first:pt-0">
                  <dt className="text-[12.5px] text-ink-faint">{pick(row.label, locale)}</dt>
                  <dd className="mt-1 text-[15px] leading-snug text-ink"><bdi>{pick(row.value, locale)}</bdi></dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex items-center gap-2 border-t border-line pt-6">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-10 place-items-center rounded-full border border-line text-ink-soft transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink/40 hover:text-ink"
                >
                  <BrandIcon name={s.name} className="size-[17px]" />
                </a>
              ))}
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
