import { GraduationCap } from "lucide-react";
import { education, pick, sections, type Locale } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";
import { chip } from "../ui";

export function Education({ locale }: { locale: Locale }) {
  const s = sections.education;
  return (
    <Section id="education" index="07" eyebrow={pick(s.eyebrow, locale)} title={pick(s.title, locale)} className="pt-0 md:pt-0">
      <Reveal>
        <article className="grid gap-10 rounded-[2rem] border border-line bg-surface p-8 shadow-soft md:p-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent">
              <GraduationCap className="size-6" strokeWidth={1.4} />
            </span>
            <h3 className="display mt-8 text-[clamp(1.9rem,3.2vw,2.6rem)] text-ink text-balance">{pick(education.degree, locale)}</h3>
            <p className="mt-3 text-[17px] text-ink">{pick(education.school, locale)}</p>
            <p className="mt-1 text-[14.5px] text-ink-faint">{pick(education.status, locale)}</p>
          </div>
          <div className="space-y-9 lg:border-s lg:border-line lg:ps-16">
            <div>
              <p className="eyebrow text-ink-faint">{pick(education.focusTitle, locale)}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {education.focus.map((f) => (
                  <li key={f.en} className={chip}>
                    {pick(f, locale)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-ink-faint">{pick(education.coursesTitle, locale)}</p>
              <ul className="mt-4 space-y-3">
                {education.courses.map((c) => (
                  <li key={c.en} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                    {pick(c, locale)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
