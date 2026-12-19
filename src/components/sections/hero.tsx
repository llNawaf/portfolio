import { ArrowRight, CalendarCheck, FileText, GraduationCap, Landmark, MapPin, Server, ShieldCheck, SquareTerminal, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pick, profile, type FactIcon, type HeroIcon, type Locale } from "@/content/site";
import { HeroBackdrop } from "../hero-backdrop";
import { Reveal } from "../reveal";
import { buttonPrimary, buttonSecondary, container } from "../ui";

const focusIcons: Record<HeroIcon, typeof ShieldCheck> = {
  shield: ShieldCheck,
  workflow: Workflow,
  server: Server,
  terminal: SquareTerminal,
};

const factIcons: Record<FactIcon, typeof ShieldCheck> = {
  university: Landmark,
  degree: GraduationCap,
  calendar: CalendarCheck,
  location: MapPin,
};

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");
  const [role, aim] = profile.title[locale];

  return (
    <section id="top" className="relative isolate overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <HeroBackdrop />
      <div className={container}>
        <div>
          <Reveal>
            <h1 className="display text-[clamp(2.9rem,7.6vw,6.4rem)] text-ink sm:whitespace-nowrap">{pick(profile.name, locale)}</h1>
            {locale === "ar" ? (
              <p lang="en" dir="ltr" className="mt-2 text-end text-xl font-semibold tracking-tight text-ink-faint">
                {profile.name.en}
              </p>
            ) : null}
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-[clamp(1.15rem,2.1vw,1.5rem)] font-semibold text-ink-soft">
              <span>{role}</span>
              <span aria-hidden className="hidden h-5 w-px bg-line-strong sm:block" />
              <span className="sr-only">, </span>
              <span>{aim}</span>
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-9 flex flex-wrap gap-2.5">
              {profile.focus.map((f) => {
                const Icon = focusIcons[f.icon];
                return (
                  <li
                    key={pick(f.label, "en")}
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-3.5 py-2 text-[14px] font-semibold text-ink backdrop-blur"
                  >
                    <Icon className="size-4 text-accent-text" strokeWidth={1.8} aria-hidden />
                    {typeof f.label === "string" ? <bdi>{f.label}</bdi> : pick(f.label, locale)}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-11 flex flex-wrap items-center gap-3">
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

        <ul className="mt-16 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-4 [&>*]:min-w-0">
          {profile.facts.map((fact, i) => {
            const Icon = factIcons[fact.icon];
            return (
              <Reveal as="li" key={fact.label.en} delay={0.3 + i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/75 p-4 backdrop-blur-md transition-[border-color,transform] duration-500 ease-out-soft hover:border-line-strong motion-safe:hover:-translate-y-0.5 sm:p-5">
                  <span className="grid size-9 place-items-center rounded-xl bg-sage-soft text-sage">
                    <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden />
                  </span>
                  <p className="mt-4 text-[13px] font-medium text-ink-faint">{pick(fact.label, locale)}</p>
                  <p className="mt-1 text-[15px] font-semibold leading-snug text-ink sm:text-[16px]">
                    <bdi>{pick(fact.value, locale)}</bdi>
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
