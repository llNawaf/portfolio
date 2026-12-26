import { about, pick, sections, type Locale } from "@/content/site";
import { HeadingReveal } from "../heading-reveal";
import { Reveal } from "../reveal";
import { container } from "../ui";

/** An opening statement, a supporting paragraph, then one or two more. Layouts read the number from data-count. */
function Body({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="about-body" data-count={paragraphs.length}>
      {paragraphs.map((text, i) => (
        <Reveal key={i} i={i + 1} vt={`vt-about-${i}`}>
          <p className={i === 0 ? "lead" : i === 1 ? "ar-para support" : "ar-para"}>
            <span className="ink">{text}</span>
          </p>
        </Reveal>
      ))}
    </div>
  );
}

export function About({ locale }: { locale: Locale }) {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className={`${container} section-inner about-grid`}>
        <div className="about-head" data-vt="vt-about-head">
          {/* Two wordings; the heading's treatment (data-about-head, hero-lab.css) shows one of them. */}
          <HeadingReveal
            id="about"
            index="01"
            word={pick(sections.about.title, locale)}
            title={
              <>
                <span className="about-name">{pick(sections.about.title, locale)}</span>
                <span className="about-lead">{pick(sections.about.lead, locale)}</span>
              </>
            }
          />
        </div>
        <Body paragraphs={about.map((p) => pick(p, locale))} />
      </div>
    </section>
  );
}
