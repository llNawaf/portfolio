import { container } from "./ui";
import { HeadingReveal } from "./heading-reveal";

type Props = {
  id: string;
  index: string;
  title: string;
  /** "split" puts the heading in a sticky column beside the content. */
  layout?: "stacked" | "split";
  className?: string;
  children: React.ReactNode;
};

export function SectionHeading({ id, index, title }: Pick<Props, "id" | "index" | "title">) {
  return <HeadingReveal id={id} index={index} title={title} />;
}

export function Section({ id, index, title, layout = "stacked", className = "", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-24 md:py-32 ${className}`}>
      <div className={container}>
        {layout === "split" ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading id={id} index={index} title={title} />
            </div>
            <div>{children}</div>
          </div>
        ) : (
          <>
            <SectionHeading id={id} index={index} title={title} />
            <div className="mt-12 md:mt-16">{children}</div>
          </>
        )}
      </div>
    </section>
  );
}
