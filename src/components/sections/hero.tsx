import { CalendarCheck, FileText, GraduationCap, Landmark, MapPin, Server, ShieldCheck, SquareTerminal, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { pick, profile, type FactIcon, type HeroIcon, type Locale } from "@/content/site";
import { SwapArrow } from "../arrow";
import { HeroBackdrop } from "../hero-backdrop";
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

/** Delay, in seconds, for the CSS entrance (see .enter in globals.css). */
const at = (d: number) => ({ "--d": `${d}s` }) as React.CSSProperties;

/**
 * The hero animates with CSS alone, so it starts on the first paint instead of waiting for
 * JavaScript: the name rises word by word out of a mask, then the rest follows in a short stagger.
 */
export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");
  const [role, aim] = profile.title[locale];
  const words = pick(profile.name, locale).split(" ");

  return (
    <section id="top" className="relative isolate overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <HeroBackdrop />
      <div className={container}>
        <div>
          <h1 className="display hero-name text-ink sm:whitespace-nowrap">
            {words.map((w, i) => (
              <Fragment key={i}>
                {i > 0 ? " " : null}
                <span className="mask-line">
                  <span className="enter-word" style={at(0.05 + i * 0.09)}>
                    {w}
                  </span>
                </span>
              </Fragment>
            ))}
          </h1>
          {locale === "ar" ? (
            <p lang="en" dir="ltr" className="enter mt-2 text-end text-xl font-semibold tracking-tight text-ink-faint" style={at(0.28)}>
              {profile.name.en}
            </p>
          ) : null}

          <p
            className="enter mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-[clamp(1.15rem,2.1vw,1.5rem)] font-semibold text-ink-soft"
            style={at(0.32)}
          >
            <span>{role}</span>
            <span aria-hidden className="hidden h-5 w-px bg-line-strong sm:block" />
            <span className="sr-only">, </span>
            <span>{aim}</span>
          </p>

          <ul className="mt-9 flex flex-wrap gap-2.5">
            {profile.focus.map((f, i) => {
              const Icon = focusIcons[f.icon];
              return (
                <li
                  key={pick(f.label, "en")}
                  className="enter inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-3.5 py-2 text-[14px] font-semibold text-ink backdrop-blur"
                  style={at(0.42 + i * 0.05)}
                >
                  <Icon className="size-4 text-accent-text" strokeWidth={1.8} aria-hidden />
                  {typeof f.label === "string" ? <bdi>{f.label}</bdi> : pick(f.label, locale)}
                </li>
              );
            })}
          </ul>

          <div className="enter mt-11 flex flex-wrap items-center gap-3" style={at(0.6)}>
            <a href="#projects" className={`${buttonPrimary} group`}>
              {t("viewProjects")}
              <SwapArrow kind="forward" />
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
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-4 [&>*]:min-w-0">
          {profile.facts.map((fact, i) => {
            const Icon = factIcons[fact.icon];
            return (
              <li key={fact.label.en} className="enter h-full" style={at(0.72 + i * 0.07)}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/75 p-4 backdrop-blur-md transition-[border-color,transform,box-shadow] duration-500 ease-out-soft hover:border-line-strong hover:shadow-soft motion-safe:hover:-translate-y-0.5 sm:p-5">
                  <span className="grid size-9 place-items-center rounded-xl bg-sage-soft text-sage">
                    <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden />
                  </span>
                  <p className="mt-4 text-[13px] font-medium text-ink-faint">{pick(fact.label, locale)}</p>
                  <p className="mt-1 text-[15px] font-semibold leading-snug text-ink sm:text-[16px]">
                    <bdi>{pick(fact.value, locale)}</bdi>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
