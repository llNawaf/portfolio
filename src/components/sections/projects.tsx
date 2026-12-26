import { LockKeyhole } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { pick, projects, sections, tagIcons, type Locale, type Project } from "@/content/site";
import { projectTabs } from "@/content/project-tabs";
import { Arrangement, ArrangementItem, PickButton } from "../arrangement";
import { SwapArrow } from "../arrow";
import type { EventsLabels } from "../devices/events";
import { BrandIcon } from "../icons";
import { CoverFilm } from "../devices/preview-video";
import { ProjectVisual } from "../devices/project-visual";
import { PreviewCard, PreviewGroup, PreviewProgress, PreviewToggle } from "../preview";
import { Section } from "../section";
import { TechTag } from "../tech-tag";

/** Terminal-style visuals sit on a dark stage, recordings on warm linen. */
const tone = (p: Project) => (p.visual.kind === "terminal" || p.visual.kind === "events" ? "dark" : "light");

async function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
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
    <PreviewCard id={project.slug} className="project" cover={Boolean(project.cover)} film={Boolean(project.cover?.film)}>
      <div className="project-stage" data-tone={tone(project)}>
        <div aria-hidden className="project-dots" />
        <div className="drift size-full">
          <div className="project-zoom">
            <ProjectVisual project={project} locale={locale} eventsLabels={eventsLabels} />
          </div>
        </div>
        {project.cover ? (
          // Upright in a wide stage, and never cut off: the stage itself shows at the sides, as behind the phones.
          <div className="project-cover">
            <Image src={project.cover.image} alt={pick(project.cover.alt, locale)} sizes="(min-width: 768px) 480px, 70vw" quality={90} placeholder="blur" className="cover-photo" />
            {project.cover.film ? <CoverFilm src={project.cover.film} /> : null}
          </div>
        ) : null}
        <PreviewProgress />
        <PreviewToggle play={t("playPreview")} stop={t("stopPreview")} tone={tone(project)} />
      </div>

      <div className="project-body">
        <div className="project-head">
          <p className="project-kind">
            <span className="label">{pick(project.category, locale)}</span>
            <span>{pick(project.meta, locale)}</span>
          </p>
          <h3 className="display display-size">{title}</h3>
        </div>
        <div className="project-desc">
          <div className="project-what">
            <p>{pick(project.brief.what, locale)}</p>
          </div>
          <div className="project-detail">
            <p>{pick(project.brief.detail, locale)}</p>
          </div>
          {project.note ? <p className="project-note">{pick(project.note, locale)}</p> : null}
        </div>

        <ul className="project-tags" dir="ltr">
          {project.tags.map((tag) => (
            <li key={tag}>
              <TechTag size="sm" label={tag} {...tagIcons[tag]} />
            </li>
          ))}
        </ul>

        <div className="project-link">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("viewOnGithub")}: ${title} (${t("newTab")})`}
              className="repo-link press group/link inline-flex items-center gap-2.5 rounded-full text-[14.5px] font-semibold text-ink"
            >
              <BrandIcon name="github" className="size-[17px]" />
              <span className="relative pb-0.5">
                {t("viewOnGithub")}
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-current opacity-25" />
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
              <LockKeyhole className="size-4" strokeWidth={1.6} aria-hidden />
              {t("privateRepo")}
            </p>
          )}
        </div>
      </div>
    </PreviewCard>
  );
}

export function Projects({ locale }: { locale: Locale }) {
  return (
    <Section id="projects" index="03" title={pick(sections.projects.title, locale)}>
      <PreviewGroup>
        <Arrangement kind="projects" cover={pick(sections.projects.title, locale)}>
          {projects.map((project, i) => (
            // --i also sets how far down each card of the layered stack rests.
            <ArrangementItem key={project.slug} index={i} vt={`vt-project-${i}`} className="project-item">
              <ProjectCard project={project} locale={locale} />
              <PickButton index={i} name={pick(project.title, locale)} short={pick(projectTabs[project.slug], locale)} className="project-pick" />
            </ArrangementItem>
          ))}
        </Arrangement>
      </PreviewGroup>
    </Section>
  );
}
