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

async function ProjectCard({ project, index, locale, featured }: { project: Project; index: number; locale: Locale; featured: boolean }) {
  const t = await getTranslations("ui");
  const title = pick(project.title, locale);

  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[2rem] border border-line bg-surface shadow-soft transition-[transform,box-shadow,border-color] duration-700 ease-out-soft hover:border-line-strong hover:shadow-lifted motion-safe:hover:scale-[1.012] ${
        featured ? "lg:grid lg:grid-cols-[1.08fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden ${stage(project)} ${
          featured ? "aspect-[16/12] lg:order-last lg:aspect-auto lg:min-h-[560px]" : "aspect-[16/11.5]"
        } px-4 py-10`}
      >
        <div aria-hidden className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <ProjectVisual project={project} locale={locale} featured={featured} illustration={t("illustration")} />
      </div>

      <div className={`flex flex-1 flex-col p-7 md:p-9 ${featured ? "lg:justify-center lg:p-14" : ""}`}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden className="h-px w-6 bg-line-strong" />
          {project.role ? <span className="text-[13px] text-ink-faint">{pick(project.role, locale)}</span> : null}
        </div>

        <h3 className={`display mt-4 text-ink text-balance ${featured ? "text-[clamp(2rem,3.4vw,2.9rem)]" : "text-[clamp(1.7rem,2.6vw,2.15rem)]"}`}>
          {title}
        </h3>
        <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft text-pretty">{pick(project.summary, locale)}</p>

        <div className="mt-6 border-s-2 border-accent/60 ps-4">
          <p className="eyebrow text-ink-faint">{t("keyOutcome")}</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-ink text-pretty">{pick(project.outcome, locale)}</p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-1.5" dir="ltr">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-bg px-2.5 py-1 font-mono text-[11.5px] text-ink-soft">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          {project.note ? <p className="mb-5 text-[13px] leading-relaxed text-ink-faint text-pretty">{pick(project.note, locale)}</p> : null}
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
  const s = sections.projects;
  const [first, ...rest] = projects;
  return (
    <Section id="projects" index="05" eyebrow={pick(s.eyebrow, locale)} title={pick(s.title, locale)} lead={pick(s.lead, locale)}>
      <div className="grid gap-6 md:gap-8 [&>*]:min-w-0">
        <Reveal>
          <ProjectCard project={first} index={0} locale={locale} featured />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 [&>*]:min-w-0">
          {rest.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.1} className="h-full">
              <ProjectCard project={project} index={i + 1} locale={locale} featured={false} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
