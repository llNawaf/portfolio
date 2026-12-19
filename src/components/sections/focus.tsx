import { ServerCog, ShieldCheck, SquareTerminal, Workflow } from "lucide-react";
import { focus, pick, sections, type FocusIcon, type Locale } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";

const icons: Record<FocusIcon, typeof ShieldCheck> = {
  shield: ShieldCheck,
  workflow: Workflow,
  server: ServerCog,
  terminal: SquareTerminal,
};

export function Focus({ locale }: { locale: Locale }) {
  const s = sections.focus;
  return (
    <Section id="focus" index="02" eyebrow={pick(s.eyebrow, locale)} title={pick(s.title, locale)} className="pt-0 md:pt-8">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {focus.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <li key={i}>
              <Reveal delay={i * 0.07} className="h-full">
                <article className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface p-7 transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-1 hover:border-line-strong hover:shadow-soft">
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl bg-sage-soft text-sage transition-colors duration-500 group-hover:bg-accent-soft group-hover:text-accent">
                      <Icon className="size-[20px]" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[11px] text-ink-faint">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 text-[19px] font-medium text-ink">{pick(item.title, locale)}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft text-pretty">{pick(item.body, locale)}</p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
