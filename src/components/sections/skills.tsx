import { Cloud, CodeXml, GitBranch, LockKeyhole, SquareTerminal, Wrench } from "lucide-react";
import { pick, sections, skills, type Locale, type SkillIcon } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";
import { chip } from "../ui";

const icons: Record<SkillIcon, typeof Cloud> = {
  cloud: Cloud,
  lock: LockKeyhole,
  branch: GitBranch,
  terminal: SquareTerminal,
  code: CodeXml,
  wrench: Wrench,
};

export function Skills({ locale }: { locale: Locale }) {
  const s = sections.skills;
  return (
    <Section id="skills" index="03" eyebrow={pick(s.eyebrow, locale)} title={pick(s.title, locale)}>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <Reveal key={group.title.en} delay={(i % 3) * 0.07} className="h-full">
              <article className="group h-full rounded-[1.5rem] border border-line bg-surface p-7 transition-[box-shadow,border-color] duration-500 ease-out-soft hover:border-line-strong hover:shadow-soft md:p-8">
                <header className="flex items-center gap-3.5">
                  <span className="grid size-10 place-items-center rounded-xl bg-sage-soft text-sage">
                    <Icon className="size-[18px]" strokeWidth={1.5} />
                  </span>
                  <h3 className="text-[17px] font-medium text-ink">{pick(group.title, locale)}</h3>
                  <span className="ms-auto font-mono text-[11px] text-ink-faint">{String(group.items.length).padStart(2, "0")}</span>
                </header>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={typeof item === "string" ? item : item.en}>
                      <span className={`${chip} hover:-translate-y-0.5 hover:border-accent/40 hover:text-ink`}><bdi>{pick(item, locale)}</bdi></span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
