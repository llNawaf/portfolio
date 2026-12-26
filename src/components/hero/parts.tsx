import { getTranslations } from "next-intl/server";
import { pick, profile, type Locale } from "@/content/site";
import { SwapArrow } from "../arrow";
import { CvViewer } from "../cv/cv-viewer";
import { buttonPrimary, buttonSecondary } from "../ui";

/** The hero's three buttons, the same in every design. */
export async function HeroActions({ locale, ...rest }: { locale: Locale } & React.HTMLAttributes<HTMLDivElement> & { "data-vt"?: string }) {
  const t = await getTranslations("ui");
  return (
    <div {...rest}>
      <a href="#projects" className={buttonPrimary}>
        {t("viewProjects")}
        <SwapArrow kind="forward" />
      </a>
      <a href="#contact" className={buttonSecondary}>
        {t("getInTouch")}
      </a>
      <CvViewer
        name={pick(profile.name, locale)}
        labels={{ open: t("viewCv"), title: t("cvTitle"), download: t("downloadPdf"), close: t("close"), zoomIn: t("zoomIn"), zoomOut: t("zoomOut") }}
      />
    </div>
  );
}

/** University, degree, graduation and place. */
export function HeroFacts({ locale, className }: { locale: Locale; className: string }) {
  return (
    <dl className={`hx-facts ${className}`}>
      {profile.facts.map((f) => (
        <div key={f.label.en}>
          <dt>{pick(f.label, locale)}</dt>
          <dd>
            <bdi>{pick(f.value, locale)}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** "Cloud Security & DevSecOps", its joining word set apart. */
export function HeroTitle({ locale, className = "" }: { locale: Locale; className?: string }) {
  const [field, and, practice] = profile.title[locale];
  return (
    <p className={`hx-title ${className}`}>
      <b>{field}</b>
      <span className="hx-and">{and}</span>
      <span>{practice}</span>
    </p>
  );
}

/** The name in words, each rising out of its own mask. */
export function NameWords({ locale }: { locale: Locale }) {
  return pick(profile.name, locale)
    .split(" ")
    .map((w, i) => (
      <span key={i} className="hx-mask">
        <span className="hx-rise" style={{ "--n": i } as React.CSSProperties}>
          {w}
        </span>{" "}
      </span>
    ));
}

/** The one sentence, with its path traced. */
export function Sentence({ locale }: { locale: Locale }) {
  const [from, path, stop] = profile.path[locale];
  return (
    <>
      {from}
      <span className="hx-traced">{path}</span>
      {stop}
    </>
  );
}

/** The Latin spelling, under the Arabic name. */
export const Latin = ({ locale }: { locale: Locale }) => (locale === "ar" ? <p lang="en" dir="ltr" className="hx-latin">{profile.name.en}</p> : null);
