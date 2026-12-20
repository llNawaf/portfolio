import Image from "next/image";
import { Cpu } from "lucide-react";
import { pick, type Locale, type Project } from "@/content/site";
import { EventsPanel, type EventsLabels } from "./events";
import { Laptop } from "./laptop";
import { Phone } from "./phone";
import { ContainersCard, PipelineCard } from "./pipeline";
import { PreviewVideo } from "./preview-video";
import { Terminal } from "./terminal";

const lift = "transition-transform duration-700 ease-out-soft motion-safe:previewing:-translate-y-2";

export function ProjectVisual({
  project,
  locale,
  featured,
  eventsLabels,
}: {
  project: Project;
  locale: Locale;
  featured: boolean;
  eventsLabels: EventsLabels;
}) {
  const v = project.visual;
  const sizes = featured ? "(min-width: 1024px) 560px, 90vw" : "(min-width: 768px) 520px, 90vw";

  if (v.kind === "phones") {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="relative flex w-full items-center justify-center">
          <Phone className="w-[34%] max-w-[210px] -rotate-[5deg] translate-x-[24%] translate-y-[5%] opacity-95 transition-transform duration-700 ease-out-soft motion-safe:previewing:-rotate-[8deg] motion-safe:previewing:translate-x-[32%] rtl:rotate-[5deg] rtl:-translate-x-[24%] motion-safe:rtl:previewing:rotate-[8deg] motion-safe:rtl:previewing:-translate-x-[32%]">
            <Image src={v.back} alt="" fill sizes="220px" placeholder="blur" className="object-cover object-top" />
          </Phone>
          <Phone className="z-10 w-[37%] max-w-[230px] -translate-x-[18%] transition-transform duration-700 ease-out-soft motion-safe:previewing:-translate-x-[24%] motion-safe:previewing:-translate-y-2 rtl:translate-x-[18%] motion-safe:rtl:previewing:translate-x-[24%]">
            <PreviewVideo {...v.video[locale]} alt={pick(v.alt, locale)} sizes="240px" />
          </Phone>
        </div>
      </div>
    );
  }

  if (v.kind === "laptop") {
    return (
      <div className="relative w-full">
        <div className={lift}>
          <Laptop>
            <PreviewVideo {...v.video} alt={pick(v.alt, locale)} sizes={sizes} />
          </Laptop>
        </div>
        {v.overlay === "pipeline" ? (
          <>
            <div className="absolute start-[-1%] top-[-7%] hidden w-[38%] transition-transform duration-700 ease-out-soft motion-safe:previewing:-translate-y-2 sm:block">
              <ContainersCard />
            </div>
            <div className="absolute bottom-[-8%] end-[0%] hidden w-[52%] transition-transform duration-700 ease-out-soft motion-safe:previewing:-translate-y-4 sm:block">
              <PipelineCard />
            </div>
          </>
        ) : null}
        {v.overlay === "hardware" ? (
          <div className="absolute bottom-[-5%] start-[3%] inline-flex items-center gap-2 rounded-full border border-line bg-surface/95 px-3.5 py-2 font-mono text-[11px] text-ink-soft shadow-lifted backdrop-blur transition-transform duration-700 ease-out-soft motion-safe:previewing:-translate-y-3">
            <Cpu className="size-3.5 text-accent" strokeWidth={1.6} />
            ESP32 · HX711 · Arduino UNO
          </div>
        ) : null}
      </div>
    );
  }

  if (v.kind === "terminal") {
    return (
      <div className={`flex w-full justify-center ${lift}`}>
        <Terminal />
      </div>
    );
  }

  return (
    <div className={`flex w-full justify-center ${lift}`}>
      <EventsPanel labels={eventsLabels} locale={locale} />
    </div>
  );
}
