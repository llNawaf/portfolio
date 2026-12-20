import { Mail } from "lucide-react";
import { SwapArrow } from "../arrow";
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
        <Reveal variant="rise">
          <div className="on-pine grain relative overflow-hidden rounded-[2.5rem] bg-pine px-7 py-16 text-alabaster md:px-16 md:py-24 dark:bg-[#132527] dark:ring-1 dark:ring-line">
            <div aria-hidden className="pointer-events-none absolute -top-32 end-[-8rem] size-[30rem] rounded-full bg-terracotta/30 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 start-[-6rem] size-[26rem] rounded-full border border-alabaster/[0.06]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 start-[-2rem] size-[18rem] rounded-full border border-alabaster/[0.06]" />

            <div className="relative max-w-3xl">
              <p aria-hidden className="flex items-center gap-3">
                <span className="num text-[#e7a17c]">05</span>
                <span className="h-0.5 w-10 rounded-full bg-[#e7a17c]/70" />
              </p>
              <h2 id="contact-title" className="display mt-6 text-[clamp(2.6rem,7vw,5rem)]">
                {pick(s.title, locale)}
              </h2>
              <p className="ar-para mt-6 max-w-xl text-[17px] leading-relaxed text-alabaster/80 text-pretty">{pick(s.lead, locale)}</p>

              <div className="mt-12 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex min-w-0 max-w-full items-center gap-3 rounded-full bg-alabaster py-3 pe-6 ps-3 text-pine transition-[background-color,transform] duration-300 hover:bg-[#e7a17c] active:scale-[0.98]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-pine text-alabaster transition-transform duration-500 ease-out-soft motion-safe:group-hover:-rotate-12">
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
                      rel="noopener noreferrer"
                      aria-label={`${l.label} (${t("newTab")})`}
                      className="group inline-flex items-center gap-2.5 rounded-full border border-alabaster/25 px-4 py-2.5 text-[14px] font-medium text-alabaster/90 transition-[color,background-color,border-color,transform] duration-300 hover:border-alabaster hover:bg-alabaster hover:text-pine active:scale-[0.97]"
                    >
                      <BrandIcon name={l.name} className="size-[18px]" />
                      {l.label}
                      <SwapArrow className="size-3.5 opacity-70" />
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
