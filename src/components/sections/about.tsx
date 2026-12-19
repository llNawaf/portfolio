import { about, pick, sections, type Locale } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";

export function About({ locale }: { locale: Locale }) {
  const s = sections.about;
  return (
    <Section id="about" index="01" eyebrow={pick(s.eyebrow, locale)} title={pick(s.title, locale)} layout="split">
      <div className="space-y-6 lg:pt-14">
        {about.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <p
              className={
                i === 0
                  ? "text-[clamp(1.25rem,2.2vw,1.55rem)] leading-[1.55] text-ink text-pretty"
                  : "text-[17px] leading-[1.8] text-ink-soft text-pretty"
              }
            >
              {pick(p, locale)}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
