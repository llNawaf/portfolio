import { ArrowUpRight, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pick, profile, sections, type Locale } from "@/content/site";
import { CopyEmail } from "../copy-email";
import { BrandIcon } from "../icons";
import { Reveal } from "../reveal";
import { container } from "../ui";

export async function Contact({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");
  const s = sections.contact;
  const links = [
    { name: "linkedin" as const, label: "LinkedIn", href: profile.links.linkedin },
    { name: "github" as const, label: "GitHub", href: profile.links.github },
    { name: "gitlab" as const, label: "GitLab", href: profile.links.gitlab },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28">
      <div className={container}>
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2.5rem] bg-pine px-7 py-16 text-alabaster md:px-16 md:py-24 dark:bg-[#132527] dark:ring-1 dark:ring-line">
            <div aria-hidden className="pointer-events-none absolute -top-32 end-[-8rem] size-[30rem] rounded-full bg-terracotta/30 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 start-[-6rem] size-[26rem] rounded-full border border-alabaster/[0.06]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 start-[-2rem] size-[18rem] rounded-full border border-alabaster/[0.06]" />

            <div className="relative max-w-3xl">
              <p className="flex items-center gap-3 text-alabaster/55">
                <span className="eyebrow text-[#e7a17c]">08</span>
                <span aria-hidden className="h-px w-8 bg-alabaster/25" />
                <span className="eyebrow">{pick(s.eyebrow, locale)}</span>
              </p>
              <h2 id="contact-title" className="display mt-6 text-[clamp(3rem,8vw,6rem)]">
                {pick(s.title, locale)}
              </h2>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/75 text-pretty">{pick(s.lead, locale)}</p>

              <div className="mt-12 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex min-w-0 max-w-full items-center gap-3 rounded-full bg-alabaster py-3 pe-6 ps-3 text-pine transition-colors duration-300 hover:bg-[#e7a17c]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-pine text-alabaster">
                    <Mail className="size-4" strokeWidth={1.6} />
                  </span>
                  <span className="sr-only">{t("email")}: </span>
                  <span dir="ltr" className="break-all text-[14px] font-medium sm:text-[16px]">
                    {profile.email}
                  </span>
                </a>
                <CopyEmail email={profile.email} />
              </div>

              <ul className="mt-6 flex flex-wrap gap-2.5">
                {links.map((l) => (
                  <li key={l.name}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full border border-alabaster/20 px-4 py-2.5 text-[14px] text-alabaster/85 transition-colors duration-300 hover:border-alabaster hover:bg-alabaster hover:text-pine"
                    >
                      <BrandIcon name={l.name} className="size-4" />
                      {l.label}
                      <ArrowUpRight className="size-3.5 opacity-60 rtl:-scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
