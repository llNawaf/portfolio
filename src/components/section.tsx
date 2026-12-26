import { HeadingReveal } from "./heading-reveal";
import { container } from "./ui";

type Props = { id: string; index: string; title: string; className?: string; children: React.ReactNode };

export function Section({ id, index, title, className = "", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${className}`}>
      <div className={`${container} section-inner`}>
        <div className="section-head">
          <HeadingReveal id={id} index={index} title={title} />
        </div>
        <div className="section-body mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
