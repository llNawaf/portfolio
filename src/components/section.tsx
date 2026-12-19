import { container } from "./ui";
import { Reveal } from "./reveal";

type Props = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  /** "split" puts the heading in a sticky column beside the content. */
  layout?: "stacked" | "split";
  className?: string;
  children: React.ReactNode;
};

export function SectionHeading({ id, index, eyebrow, title, lead }: Pick<Props, "id" | "index" | "eyebrow" | "title" | "lead">) {
  return (
    <Reveal>
      <p className="flex items-center gap-3 text-ink-faint">
        <span className="eyebrow text-accent">{index}</span>
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        <span className="eyebrow">{eyebrow}</span>
      </p>
      <h2 id={`${id}-title`} className="display mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,3.6rem)] text-ink text-balance">{title}</h2>
      {lead ? <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-soft text-pretty">{lead}</p> : null}
    </Reveal>
  );
}

export function Section({ id, index, eyebrow, title, lead, layout = "stacked", className = "", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-24 md:py-36 ${className}`}>
      <div className={container}>
        {layout === "split" ? (
          <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading id={id} index={index} eyebrow={eyebrow} title={title} lead={lead} />
            </div>
            <div>{children}</div>
          </div>
        ) : (
          <>
            <div>
              <SectionHeading id={id} index={index} eyebrow={eyebrow} title={title} lead={lead} />
            </div>
            <div className="mt-14 md:mt-20">{children}</div>
          </>
        )}
      </div>
    </section>
  );
}
