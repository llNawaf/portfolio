import { Reveal } from "./reveal";

/** Section heading: the number and its line, then the title rises out of a mask. */
export function HeadingReveal({ id, index, title, word }: { id: string; index: string; title: React.ReactNode; /** Beside the number, in the treatments that use it. */ word?: string }) {
  return (
    <Reveal kind="heading">
      <p aria-hidden className="heading-index flex items-center gap-3">
        <span className="heading-num num">{index}</span>
        <span className="heading-line h-0.5 w-10 rounded-full bg-accent/70" />
        {word ? <span className="heading-word">{word}</span> : null}
      </p>
      {/* Padding inside the mask leaves room for ascenders, Arabic marks and descenders. */}
      <div className="mt-3 overflow-hidden pb-[0.14em] pt-[0.1em] text-[clamp(2.25rem,4.6vw,3.6rem)] leading-none rtl:-mb-[0.31em] rtl:pb-[0.45em]">
        <h2 id={`${id}-title`} className="heading-title display display-size text-ink text-balance [--size:clamp(2.25rem,4.6vw,3.6rem)]">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
