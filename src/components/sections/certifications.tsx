import { ArrowUpRight, BadgeCheck, BookOpen, LockKeyhole } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { certifications, learning, pick, sections, type Certification, type Locale } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";

function Seal({ cert, id }: { cert: Certification; id: string }) {
  return (
    <svg viewBox="0 0 120 120" direction="ltr" aria-hidden className="size-24 shrink-0 text-ink-soft md:size-28">
      <defs>
        <path id={id} d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeOpacity="0.18" />
      <circle cx="60" cy="60" r="38.5" fill="none" stroke="currentColor" strokeOpacity="0.18" />
      <g className="seal-ring" style={{ transformOrigin: "60px 60px" }}>
        <text fill="currentColor" fontSize="7.6" fontFamily="var(--mono-family)" letterSpacing="1">
          <textPath href={`#${id}`} textLength="292" lengthAdjust="spacing">
            {cert.ring}
          </textPath>
        </text>
      </g>
      <circle cx="60" cy="60" r="33" fill="var(--accent)" />
      <circle cx="60" cy="60" r="29.5" fill="none" stroke="var(--bg)" strokeOpacity="0.35" />
      <text
        x="60"
        y={cert.seal.length > 4 ? 64 : 66.5}
        textAnchor="middle"
        fill="var(--bg)"
        fontFamily="var(--font-instrument), serif"
        fontSize={cert.seal.length > 4 ? 12.5 : 19}
      >
        {cert.seal}
      </text>
    </svg>
  );
}

export async function Certifications({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");
  const s = sections.certifications;

  return (
    <Section
      id="certifications"
      index="04"
      eyebrow={pick(s.eyebrow, locale)}
      title={pick(s.title, locale)}
      lead={pick(s.lead, locale)}
      className="bg-bg-soft/60"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal key={cert.issuer} delay={i * 0.1} className="h-full">
            <article className="group sheen h-full rounded-[2rem] border border-line bg-surface p-2 shadow-soft transition-[transform,box-shadow] duration-700 ease-out-soft hover:-translate-y-1 hover:shadow-lifted">
              <div className="flex h-full flex-col rounded-[1.6rem] border border-line bg-[radial-gradient(120%_90%_at_100%_0%,var(--accent-soft),transparent_55%)] p-7 rtl:bg-[radial-gradient(120%_90%_at_0%_0%,var(--accent-soft),transparent_55%)] md:p-10">
                <div className="flex items-start justify-between gap-6">
                  <Seal cert={cert} id={`seal-${i}`} />
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1.5 text-[12.5px] font-medium text-sage">
                    <BadgeCheck className="size-4" strokeWidth={1.7} />
                    {t("certified")}
                  </span>
                </div>

                <p className="eyebrow mt-9 text-accent">{cert.issuer}</p>
                <h3 className="display mt-3 text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.1] text-ink text-balance">
                  <bdi>{pick(cert.name, locale)}</bdi>
                </h3>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                  {cert.details.map((d) => (
                    <div key={d.label.en}>
                      <dt className="text-[12px] text-ink-faint">{pick(d.label, locale)}</dt>
                      <dd className="mt-1 text-[15px] text-ink"><bdi>{pick(d.value, locale)}</bdi></dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto pt-9">
                  <div className="border-t border-line pt-6">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[14px] font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bg"
                      >
                        {t("viewCredential")}
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:-scale-x-100" />
                      </a>
                    ) : cert.note ? (
                      <p className="inline-flex items-center gap-2 py-2.5 text-[14px] text-ink-faint">
                        <LockKeyhole className="size-4" strokeWidth={1.6} />
                        {pick(cert.note, locale)}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {learning.length > 0 ? (
        <Reveal className="mt-14">
          <h3 className="eyebrow text-ink-faint">{t("learningTitle")}</h3>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {learning.map((item) => (
              <li key={pick(item.name, "en")} className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4">
                <BookOpen className="size-5 text-sage" strokeWidth={1.5} />
                <div className="min-w-0">
                  <p className="truncate text-[15px] text-ink"><bdi>{pick(item.name, locale)}</bdi></p>
                  <p className="text-[13px] text-ink-faint">
                    {item.issuer}
                    {item.year ? ` · ${item.year}` : ""}
                  </p>
                </div>
                <span className="ms-auto shrink-0 rounded-full bg-bg px-3 py-1 text-[12px] text-ink-soft">
                  {item.status === "completed" ? t("completed") : t("inProgress")}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}
    </Section>
  );
}
