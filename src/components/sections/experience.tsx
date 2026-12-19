import { experience, pick, sections, type Locale } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";

export function Experience({ locale }: { locale: Locale }) {
  const s = sections.experience;
  return (
    <Section id="experience" index="06" eyebrow={pick(s.eyebrow, locale)} title={pick(s.title, locale)} lead={pick(s.lead, locale)} layout="split">
      <ol className="border-t border-line">
        {experience.map((item, i) => (
          <li key={item.title.en} className="border-b border-line">
            <Reveal delay={i * 0.06}>
              <div className="group grid gap-3 py-9 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="pt-1 text-[13px] text-ink-faint">{pick(item.label, locale)}</p>
                <div>
                  <h3 className="flex items-center gap-3 text-[20px] font-medium text-ink">
                    <span aria-hidden className="size-1.5 rounded-full bg-accent/70 transition-transform duration-500 group-hover:scale-150" />
                    {pick(item.title, locale)}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.8] text-ink-soft text-pretty">{pick(item.body, locale)}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                    {item.tags.map((tag) => (
                      <li key={tag} className="rounded-md bg-surface-2/60 px-2.5 py-1 font-mono text-[11.5px] text-ink-soft">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
