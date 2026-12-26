import { pathLabels, pathWords, stages } from "@/content/hero-path";
import type { Locale } from "@/content/site";
import { HeroActions, HeroFacts, HeroTitle, Latin, NameWords, Sentence } from "../hero/parts";
import { StrokeMark } from "../hero/stroke-mark";
import { HeroBackdrop } from "../hero-backdrop";
import { container } from "../ui";

/**
 * The N of the monogram drawn as the pipeline: three strokes, three stages (hero-new.css).
 * The entrance is CSS alone, so it starts on the first paint instead of waiting for JavaScript.
 */
export function Hero({ locale }: { locale: Locale }) {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="hx" data-design="strokes">
        <div className={`${container} hxs-grid hx-leave`}>
          <div className="hxs-text">
            <h1 className="display hxs-name">
              <NameWords locale={locale} />
            </h1>
            <Latin locale={locale} />
            <HeroTitle locale={locale} className="hx-in hx-d2" />
            <p className="hx-path hx-in hx-d3">
              <Sentence locale={locale} />
            </p>
            <HeroActions locale={locale} className="hx-actions hx-in hx-d4" />
            <HeroFacts locale={locale} className="hx-in hx-d5" />
          </div>
          <StrokeMark stages={stages.map((s) => ({ id: s.id, name: s.name[locale], line: s.line[locale] }))} start={pathWords.start} end={pathLabels.running[locale]} />
        </div>
      </div>
    </section>
  );
}
