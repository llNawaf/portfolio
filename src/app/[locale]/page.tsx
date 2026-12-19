import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { certifications, pick, profile, type Locale } from "@/content/site";
import { routing } from "@/i18n/routing";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  if (!hasLocale(routing.locales, requested)) notFound();
  setRequestLocale(requested);
  const locale = requested as Locale;
  const t = await getTranslations("ui");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: pick(profile.name, locale),
    alternateName: locale === "ar" ? profile.name.en : profile.name.ar,
    jobTitle: profile.title[locale].join(" | "),
    description: pick(profile.description, locale),
    affiliation: { "@type": "CollegeOrUniversity", name: pick(profile.facts[0].value, locale) },
    hasCredential: certifications.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
    knowsAbout: ["Cloud security", "DevSecOps", "Cloud infrastructure", "Docker", "Linux", "GitLab CI/CD"],
    sameAs: [profile.links.linkedin, profile.links.github, profile.links.gitlab],
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("skip")}
      </a>
      <Navbar name={pick(profile.name, locale)} monogram={locale === "ar" ? "ن" : "N"} />
      <main id="main">
        <Hero locale={locale} />
        <About locale={locale} />
        <Certifications locale={locale} />
        <Projects locale={locale} />
        <Skills locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
