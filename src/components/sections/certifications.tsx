import { BadgeCheck, LockKeyhole } from "lucide-react";
import { SwapArrow } from "../arrow";
import { getTranslations } from "next-intl/server";
import { certifications, pick, sections, type Certification, type Locale } from "@/content/site";
import { Arrangement, ArrangementItem, PickButton } from "../arrangement";
import { CertificateViewer } from "../certificate-viewer";
import { PointerLight } from "../pointer-light";
import { Section } from "../section";

function Seal({ cert, id }: { cert: Certification; id: string }) {
  return (
    <svg viewBox="0 0 120 120" direction="ltr" aria-hidden className="cert-seal">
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
      <Arrangement kind="certs">
        {certifications.map((cert, i) => (
          <ArrangementItem key={cert.issuer} index={i} vt={`vt-cert-${i}`} reveal="cert" className="cert-item">
            <article className="cert">
              <PointerLight />
              <div className="cert-inner">
                <div className="cert-head">
                  <Seal cert={cert} id={`seal-${i}`} />
                  <span className="cert-status">
                    <BadgeCheck className="size-4" strokeWidth={1.8} aria-hidden />
                    {t(cert.kind === "badge" ? "badgeEarned" : "certified")}
                  </span>
                </div>

                <div className="cert-title">
                  <p className="label">{cert.issuer}</p>
                  <h3 lang="en" className="display display-size">
                    <bdi>{cert.name}</bdi>
                  </h3>
                </div>

                <dl className="cert-meta">
                  {cert.details.map((d) => (
                    <div key={d.label.en}>
                      <dt>{pick(d.label, locale)}</dt>
                      <dd>
                        <bdi>{pick(d.value, locale)}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="cert-media">
                  <CertificateViewer image={cert.image} alt={pick(cert.imageAlt, locale)} openLabel={t("viewCertificate")} closeLabel={t("close")} />
                </div>

                <div className="cert-action">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("verifyCredential")}: ${cert.name} (${t("newTab")})`}
                      className="verify press fill-btn inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[14px] font-semibold text-ink hover:border-ink hover:text-bg"
                    >
                      {t("verifyCredential")}
                      <SwapArrow />
                    </a>
                  ) : (
                    <p className="inline-flex items-center gap-2 py-2.5 text-[14px] text-ink-faint">
                      <LockKeyhole className="size-4" strokeWidth={1.6} aria-hidden />
                      {t("verifyOnRequest")}
                    </p>
                  )}
                </div>
              </div>
              <PickButton index={i} name={cert.name} className="cert-pick" />
            </article>
          </ArrangementItem>
        ))}
      </Arrangement>
    </Section>
  );
}
