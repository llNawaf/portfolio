import { BadgeCheck, ListChecks, NotebookPen, Radar, ScanSearch, UsersRound } from "lucide-react";
import { pick, sections, skillGroups, skillsTitle, softSkills, type Locale, type SoftSkillIcon } from "@/content/site";
import { Arrangement, ArrangementItem, PickButton } from "../arrangement";
import { Reveal } from "../reveal";
import { Section } from "../section";
import { SkillKeys } from "../skill-keys";
import { TechTag } from "../tech-tag";

const softIcons: Record<SoftSkillIcon, typeof Radar> = {
  search: ScanSearch,
  notes: NotebookPen,
  ownership: BadgeCheck,
  verify: ListChecks,
  radar: Radar,
  team: UsersRound,
};

export function Skills({ locale }: { locale: Locale }) {
  return (
    <Section id="skills" index="04" title={pick(sections.skills.title, locale)}>
      {/* Every arrangement (soft-skills.css) uses these same elements. */}
      <Reveal className="soft" vt="vt-soft">
        <h3 className="soft-title">{pick(softSkills.title, locale)}</h3>
        <ul className="soft-list">
          {softSkills.items.map((item, i) => {
            const Icon = softIcons[item.icon];
            return (
              <li key={item.icon} style={{ "--s": i } as React.CSSProperties}>
                <span aria-hidden className="soft-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon className="soft-icon" strokeWidth={1.6} aria-hidden />
                <span className="soft-label">{pick(item.label, locale)}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>
      <h3 className="hard-title">{pick(skillsTitle, locale)}</h3>
      <SkillKeys>
        <Arrangement kind="skills">
          {skillGroups.map((group, i) => (
            <ArrangementItem key={group.id} index={i} vt={`vt-skill-${i}`} className="skill-group" style={{ "--n": group.items.length } as React.CSSProperties}>
              <h4 className="skill-title">{pick(group.title, locale)}</h4>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={pick(item.label, "en")} data-tech={pick(item.label, "en")}>
                    <TechTag
                      logo={item.logo}
                      glyph={item.glyph}
                      // Product names are isolated so their punctuation stays in place inside Arabic text.
                      label={typeof item.label === "string" ? <bdi>{item.label}</bdi> : pick(item.label, locale)}
                    />
                  </li>
                ))}
              </ul>
              <PickButton index={i} name={pick(group.title, locale)} className="skill-open" />
            </ArrangementItem>
          ))}
        </Arrangement>
      </SkillKeys>
    </Section>
  );
}
