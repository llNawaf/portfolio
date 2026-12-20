import { Activity, FileCode, KeyRound, Network, ScanSearch, Users } from "lucide-react";
import { pick, sections, skillGroups, softSkills, type Locale, type Skill, type SkillGlyph } from "@/content/site";
import { BrandIcon } from "../icons";
import { logos } from "../logos";
import { Reveal, StaggerItem, StaggerList } from "../reveal";
import { Section } from "../section";

const glyphs: Record<SkillGlyph, typeof Network> = {
  network: Network,
  key: KeyRound,
  users: Users,
  activity: Activity,
  scan: ScanSearch,
  "file-code": FileCode,
};

/** Relative luminance, to decide whether a brand colour reads on each background. */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function SkillChip({ skill, locale }: { skill: Skill; locale: Locale }) {
  const label = pick(skill.label, locale);
  let icon: React.ReactNode = null;
  let style: React.CSSProperties | undefined;

  if (skill.logo) {
    // Logos sit in the ink colour and take their brand colour on hover,
    // unless that colour is too pale (light theme) or too dark (dark theme) to read.
    const { hex } = logos[skill.logo];
    const lum = luminance(hex);
    style = {
      "--brand-light": lum < 0.45 ? hex : "var(--ink)",
      "--brand-dark": lum > 0.08 ? hex : "var(--ink)",
    } as React.CSSProperties;
    icon = (
      <BrandIcon
        name={skill.logo}
        className={`${skill.logo === "aws" || skill.logo === "oracle" ? "h-[13px] w-auto" : "size-[17px]"} shrink-0 text-ink-soft transition-colors duration-300 group-hover/chip:text-[var(--brand-light)] dark:group-hover/chip:text-[var(--brand-dark)]`}
      />
    );
  } else if (skill.glyph) {
    const Glyph = glyphs[skill.glyph];
    icon = <Glyph className="size-[17px] shrink-0 text-sage" strokeWidth={1.6} aria-hidden />;
  }

  // The entrance animates the list item; the hover lift is on the inner chip so the two never fight.
  return (
    <StaggerItem style={style}>
      <span className="group/chip inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-3 py-2 text-[14px] font-medium text-ink transition-[border-color,transform,box-shadow] duration-300 ease-out-soft hover:border-line-strong hover:shadow-soft motion-safe:hover:-translate-y-0.5">
        {icon}
        {/* Product names are isolated so their punctuation stays in place inside Arabic text. */}
        {typeof skill.label === "string" ? <bdi>{label}</bdi> : label}
      </span>
    </StaggerItem>
  );
}

export function Skills({ locale }: { locale: Locale }) {
  return (
    <Section id="skills" index="04" title={pick(sections.skills.title, locale)}>
      <div className="grid gap-4 md:grid-cols-2 [&>*]:min-w-0">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delay={(i % 2) * 0.07} className={group.layout === "full" ? "md:col-span-2" : "h-full"}>
            <article className="h-full rounded-[1.5rem] border border-line bg-surface p-6 transition-[box-shadow,border-color] duration-500 ease-out-soft hover:border-line-strong hover:shadow-soft md:p-8">
              <h3 className="text-[18px] font-bold tracking-[-0.01em] text-ink">{pick(group.title, locale)}</h3>
              <StaggerList className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <SkillChip key={pick(item.label, "en")} skill={item} locale={locale} />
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
