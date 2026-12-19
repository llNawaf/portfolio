import { ArrowUpRight, BadgeCheck, LockKeyhole } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { certifications, pick, sections, type Certification, type Locale } from "@/content/site";
import { CertificateViewer } from "../certificate-viewer";
import { Reveal } from "../reveal";
import { Section } from "../section";

function Seal({ cert, id }: { cert: Certification; id: string }) {
  return (
    <svg viewBox="0 0 120 120" direction="ltr" aria-hidden className="size-20 shrink-0 text-ink-soft md:size-24">
      <defs>
        <path id={id} d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeOpacity="0.18" />
      <circle cx="60" cy="60" r="38.5" fill="none" stroke="currentColor" strokeOpacity="0.18" />
      <g className="seal-ring" style={{ transformOrigin: "60px 60px" }}>
        <text fill="currentColor" fontSize="7.4" fontWeight="600" fontFamily="var(--font-jakarta), sans-serif" letterSpacing="1">
          <textPath href={`#${id}`} textLength="292" lengthAdjust="spacing">
            {cert.ring}
          </textPath>
        </text>
      </g>
      <circle cx="60" cy="60" r="33" fill="var(--accent)" />
      <circle cx="60" cy="60" r="29.5" fill="none" stroke="var(--bg)" strokeOpacity="0.35" />
      <text
        x="60"
        y={cert.seal.length > 4 ? 64.5 : 66.5}
        textAnchor="middle"
        fill="var(--bg)"
        fontFamily="var(--font-jakarta), sans-serif"
        fontWeight="700"
        fontSize={cert.seal.length > 4 ? 12 : 17}
      >
        {cert.seal}
      </text>
    </svg>
  );
}

export async function Certifications({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");

  return (
    <Section id="certifications" index="02" title={pick(sections.certifications.title, locale)} className="bg-bg-soft/60">
      <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
        {certifications.map((cert, i) => (
          <Reveal
            key={cert.issuer}
            delay={i * 0.1}
            // An odd last card sits centred under the others.
            className={`h-full ${i === certifications.length - 1 && i % 2 === 0 ? "lg:col-span-2 lg:mx-auto lg:w-[calc(50%-0.75rem)]" : ""}`}
          >
            <article className="group sheen h-full rounded-[2rem] border border-line bg-surface p-2 shadow-soft transition-[transform,box-shadow] duration-700 ease-out-soft hover:shadow-lifted motion-safe:hover:-translate-y-1">
              <div className="flex h-full flex-col rounded-[1.6rem] border border-line bg-[radial-gradient(120%_90%_at_100%_0%,var(--accent-soft),transparent_55%)] p-5 rtl:bg-[radial-gradient(120%_90%_at_0%_0%,var(--accent-soft),transparent_55%)] sm:p-7 md:p-9">
                <div className="flex items-start justify-between gap-6">
                  <Seal cert={cert} id={`seal-${i}`} />
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1.5 text-[13px] font-semibold text-sage">
                    <BadgeCheck className="size-4" strokeWidth={1.8} aria-hidden />
                    {t(cert.kind === "badge" ? "badgeEarned" : "certified")}
                  </span>
                </div>

                <p className="label mt-7">{cert.issuer}</p>
                <h3 lang="en" className="display mt-2 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] text-ink text-balance">
                  <bdi>{cert.name}</bdi>
                </h3>

                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                  {cert.details.map((d) => (
                    <div key={d.label.en}>
                      <dt className="text-[13px] font-medium text-ink-faint">{pick(d.label, locale)}</dt>
                      <dd className="mt-0.5 text-[15px] font-semibold text-ink">
                        <bdi>{pick(d.value, locale)}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7">
                  <CertificateViewer
                    image={cert.image}
                    alt={pick(cert.imageAlt, locale)}
                    openLabel={t("viewCertificate")}
                    closeLabel={t("close")}
                  />
                </div>

                <div className="mt-auto pt-6">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("verifyCredential")}: ${cert.name} (${t("newTab")})`}
                      className="group/link inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[14px] font-semibold text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bg"
                    >
                      {t("verifyCredential")}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:-scale-x-100" />
                    </a>
                  ) : (
                    <p className="inline-flex items-center gap-2 py-2.5 text-[14px] text-ink-faint">
                      <LockKeyhole className="size-4" strokeWidth={1.6} aria-hidden />
                      {t("verifyOnRequest")}
                    </p>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
