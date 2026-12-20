import { about, pick, sections, type Locale } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";

export function About({ locale }: { locale: Locale }) {
  return (
    <Section id="about" index="01" title={pick(sections.about.title, locale)} layout="split">
      <div className="space-y-6 lg:pt-12">
        {about.map((p, i) => (
          <Reveal key={i} delay={0.1 + i * 0.1}>
            <p
              className={
                i === 0
                  ? "text-[clamp(1.15rem,2vw,1.4rem)] font-semibold leading-[1.6] text-ink text-pretty rtl:font-medium rtl:leading-[1.75]"
                  : "ar-para text-[17px] leading-[1.8] text-ink-soft text-pretty"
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
