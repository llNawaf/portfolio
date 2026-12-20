import { LockKeyhole } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pick, projects, sections, type Locale, type Project } from "@/content/site";
import { SwapArrow } from "../arrow";
import type { EventsLabels } from "../devices/events";
import { ProjectVisual } from "../devices/project-visual";
import { Parallax } from "../parallax";
import { PreviewCard, PreviewGroup, PreviewToggle } from "../preview";
import { Reveal } from "../reveal";
import { Section } from "../section";

/** Dark stages for the terminal-style visuals, warm linen for recordings. */
const stage = (p: Project) =>
  p.visual.kind === "terminal" || p.visual.kind === "events"
    ? "bg-[radial-gradient(90%_70%_at_50%_0%,#2b4c4f_0%,#162a2c_70%)] dark:bg-[radial-gradient(90%_70%_at_50%_0%,#24403f_0%,#0f1f21_75%)]"
    : "bg-[radial-gradient(90%_80%_at_50%_0%,var(--surface),var(--surface-2)_85%)]";

async function ProjectCard({ project, locale, featured }: { project: Project; locale: Locale; featured: boolean }) {
  const t = await getTranslations("ui");
  const title = pick(project.title, locale);
  const eventsLabels: EventsLabels = {
    events: t("ctEvents"),
    evaluation: t("ctEvaluation"),
    illustration: t("illustration"),
    validation: t("ctValidation"),
    test: t("ctTest"),
    workflow: [t("ctDev"), t("ctTestSet"), t("ctNote")],
  };

  return (
    <PreviewCard
      id={project.slug}
      className={`project-card group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[2rem] border border-line bg-surface shadow-soft transition-[transform,box-shadow,border-color] duration-700 ease-out-soft hover:border-line-strong hover:shadow-lifted motion-safe:hover:-translate-y-1.5 data-[preview=on]:border-line-strong data-[preview=on]:shadow-lifted ${
        featured ? "lg:grid lg:grid-cols-[1.08fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden ${stage(project)} ${
          // Fixed heights for the smaller cards: the terminal and CloudTrail panels are a fixed size,
          // and paired cards keep their text aligned.
          featured ? "aspect-[16/12] py-10 lg:order-last lg:aspect-auto lg:min-h-[560px]" : "h-[23rem] py-8 sm:h-[25rem]"
        } px-4`}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 transition-opacity duration-700 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] previewing:opacity-90"
        />
        <Parallax distance={featured ? 18 : 14} className="flex size-full items-center justify-center">
          <div className="flex size-full items-center justify-center transition-transform duration-[900ms] ease-out-soft motion-safe:previewing:scale-[1.035]">
            <ProjectVisual project={project} locale={locale} featured={featured} eventsLabels={eventsLabels} />
          </div>
        </Parallax>
        <PreviewToggle
          play={t("playPreview")}
          stop={t("stopPreview")}
          tone={project.visual.kind === "terminal" || project.visual.kind === "events" ? "dark" : "light"}
        />
      </div>

      <div className={`flex flex-1 flex-col p-7 md:p-9 ${featured ? "lg:justify-center lg:p-14" : ""}`}>
        <p className="label">{pick(project.meta, locale)}</p>
        <h3
          className={`display mt-3 text-ink text-balance ${
            featured ? "text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08]" : "text-[clamp(1.6rem,2.4vw,2rem)] leading-[1.12]"
          }`}
        >
          {title}
        </h3>
        <p className="ar-para mt-4 text-[16px] leading-relaxed text-ink-soft text-pretty">{pick(project.description, locale)}</p>
        {project.note ? <p className="mt-3 text-[13.5px] text-ink-soft">{pick(project.note, locale)}</p> : null}

        <ul className="mt-6 flex flex-wrap gap-1.5" dir="ltr">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-lg border border-line bg-bg px-2.5 py-1 text-[12.5px] font-medium text-ink-soft">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("viewOnGithub")}: ${title} (${t("newTab")})`}
              className="group/link inline-flex items-center gap-2.5 rounded-full text-[14.5px] font-medium text-ink"
            >
              <span className="relative pb-0.5">
                {t("viewOnGithub")}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-soft group-hover/link:scale-x-100 rtl:origin-right"
                />
              </span>
              <span className="grid size-8 place-items-center rounded-full border border-line-strong text-accent-text transition-[background-color,border-color,color] duration-300 group-hover/link:border-ink group-hover/link:bg-ink group-hover/link:text-bg">
                <SwapArrow className="size-3.5" />
              </span>
            </a>
          ) : (
            <p className="inline-flex items-center gap-2 text-[14px] text-ink-faint">
              <LockKeyhole className="size-4" strokeWidth={1.6} />
              {t("privateRepo")}
            </p>
          )}
        </div>
      </div>
    </PreviewCard>
  );
}

export function Projects({ locale }: { locale: Locale }) {
  const [first, ...rest] = projects;
  return (
    <Section id="projects" index="03" title={pick(sections.projects.title, locale)}>
      <PreviewGroup>
        <div className="grid gap-6 md:gap-8 [&>*]:min-w-0">
          <Reveal variant="rise">
            <ProjectCard project={first} locale={locale} featured />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8 [&>*]:min-w-0">
            {rest.map((project, i) => (
              <Reveal key={project.slug} variant="rise" delay={(i % 2) * 0.12} className="h-full">
                <ProjectCard project={project} locale={locale} featured={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </PreviewGroup>
    </Section>
  );
}
