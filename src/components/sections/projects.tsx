import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pick, projects, sections, type Locale, type Project } from "@/content/site";
import { ProjectVisual } from "../devices/project-visual";
import { Reveal } from "../reveal";
import { Section } from "../section";

/** Dark stages for the terminal-style visuals, warm linen for screenshots. */
const stage = (p: Project) =>
  p.visual.kind === "terminal" || p.visual.kind === "events"
    ? "bg-[radial-gradient(90%_70%_at_50%_0%,#2b4c4f_0%,#162a2c_70%)] dark:bg-[radial-gradient(90%_70%_at_50%_0%,#24403f_0%,#0f1f21_75%)]"
    : "bg-[radial-gradient(90%_80%_at_50%_0%,var(--surface),var(--surface-2)_85%)]";

async function ProjectCard({ project, locale, featured }: { project: Project; locale: Locale; featured: boolean }) {
  const t = await getTranslations("ui");
  const title = pick(project.title, locale);

  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[2rem] border border-line bg-surface shadow-soft transition-[transform,box-shadow,border-color] duration-700 ease-out-soft hover:border-line-strong hover:shadow-lifted motion-safe:hover:-translate-y-1 ${
        featured ? "lg:grid lg:grid-cols-[1.08fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden ${stage(project)} ${
          featured ? "aspect-[16/12] lg:order-last lg:aspect-auto lg:min-h-[560px]" : "aspect-[16/11.5]"
        } px-4 py-10`}
      >
        <div aria-hidden className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="flex size-full items-center justify-center transition-transform duration-700 ease-out-soft motion-safe:group-hover:scale-[1.03]">
          <ProjectVisual project={project} locale={locale} featured={featured} illustration={t("illustration")} />
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-7 md:p-9 ${featured ? "lg:justify-center lg:p-14" : ""}`}>
        <p className="label">{pick(project.meta, locale)}</p>
        <h3 className={`display mt-3 text-ink text-balance ${featured ? "text-[clamp(1.9rem,3.2vw,2.7rem)]" : "text-[clamp(1.5rem,2.3vw,1.9rem)] leading-[1.12]"}`}>
          {title}
        </h3>
        <p className="mt-4 text-[16px] leading-relaxed text-ink-soft text-pretty">{pick(project.description, locale)}</p>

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
              rel="noreferrer"
              aria-label={`${t("viewOnGithub")}: ${title}`}
              className="group/link inline-flex items-center gap-2 text-[14.5px] font-medium text-ink"
            >
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-soft group-hover/link:bg-[length:100%_1px] rtl:bg-right-bottom">
                {t("viewOnGithub")}
              </span>
              <ArrowUpRight className="size-4 text-accent transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5" />
            </a>
          ) : (
            <p className="inline-flex items-center gap-2 text-[14px] text-ink-faint">
              <LockKeyhole className="size-4" strokeWidth={1.6} />
              {t("privateRepo")}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects({ locale }: { locale: Locale }) {
  const [first, ...rest] = projects;
  return (
    <Section id="projects" index="03" title={pick(sections.projects.title, locale)}>
      <div className="grid gap-6 md:gap-8 [&>*]:min-w-0">
        <Reveal>
          <ProjectCard project={first} locale={locale} featured />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 [&>*]:min-w-0">
          {rest.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.1} className="h-full">
              <ProjectCard project={project} locale={locale} featured={false} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
