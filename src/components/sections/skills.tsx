import { pick, sections, skillGroups, softSkills, type Locale } from "@/content/site";
import { Reveal, StaggerItem, StaggerList } from "../reveal";
import { Section } from "../section";
import { TechTag } from "../tech-tag";

export function Skills({ locale }: { locale: Locale }) {
  return (
    <Section id="skills" index="04" title={pick(sections.skills.title, locale)}>
      <div className="grid gap-4 md:grid-cols-2 [&>*]:min-w-0">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} variant="card" delay={(i % 2) * 0.08} className={group.layout === "full" ? "md:col-span-2" : "h-full"}>
            <article className="h-full rounded-[1.5rem] border border-line bg-surface p-6 transition-[box-shadow,border-color] duration-500 ease-out-soft hover:border-line-strong hover:shadow-soft md:p-8">
              <h3 className="text-[18px] font-bold tracking-[-0.01em] text-ink">{pick(group.title, locale)}</h3>
              <StaggerList className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  // The entrance animates the list item; the hover is on the inner tag so the two never fight.
                  <StaggerItem key={pick(item.label, "en")}>
                    <TechTag
                      logo={item.logo}
                      glyph={item.glyph}
                      // Product names are isolated so their punctuation stays in place inside Arabic text.
                      label={typeof item.label === "string" ? <bdi>{item.label}</bdi> : pick(item.label, locale)}
                    />
                  </StaggerItem>
                ))}
              </StaggerList>
            </article>
          </Reveal>
        ))}

        {/* Kept small on purpose: a quiet line under the technical skills. */}
        <Reveal className="md:col-span-2">
          <div className="flex flex-col gap-3 rounded-[1.25rem] border border-line px-6 py-4 sm:flex-row sm:items-center sm:gap-5 md:px-8">
            <h3 className="shrink-0 text-[14px] font-bold text-ink-soft">{pick(softSkills.title, locale)}</h3>
            <ul className="flex flex-wrap gap-x-1.5 gap-y-1.5">
              {softSkills.items.map((item) => (
                <li key={item.en} className="rounded-lg bg-sage-soft px-2.5 py-1 text-[13px] font-medium text-ink-soft">
                  {pick(item, locale)}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
