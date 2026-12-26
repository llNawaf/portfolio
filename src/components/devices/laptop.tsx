/** A laptop frame; the screen content (a recording or an image) is passed as children. */
export function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <div className="laptop relative mx-auto w-[84%]">
      {/* A thin bezel with a hairline edge instead of a dark outline, so the screen sits lightly on the card. */}
      <div className="laptop-lid relative rounded-t-[12px] rounded-b-[3px] bg-[var(--device)] p-[1.3%] pb-[1.7%] ring-1 ring-[var(--device-edge)]">
        <span aria-hidden className="laptop-cam absolute start-1/2 top-[0.45%] size-[3px] -translate-x-1/2 rounded-full bg-white/20 rtl:translate-x-1/2" />
        <div className="laptop-screen relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[var(--device)]">
          <div className="size-full transition-transform duration-[1200ms] ease-out-soft motion-safe:previewing:scale-[1.025]">{children}</div>
          <span aria-hidden className="laptop-glare pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgb(255_255_255/0.07),transparent_40%)]" />
        </div>
      </div>
      <div className="laptop-base relative -mx-[7.5%] h-[9px] rounded-b-[14px] rounded-t-[2px] bg-[linear-gradient(var(--device-base-from),var(--device-base-to))] md:h-[12px]">
        <span aria-hidden className="absolute start-1/2 top-0 h-[45%] w-[13%] -translate-x-1/2 rounded-b-md bg-black/15 rtl:translate-x-1/2" />
      </div>
      <span aria-hidden className="laptop-shadow absolute -bottom-5 inset-x-[6%] -z-10 h-8 rounded-[50%] bg-black/25 blur-xl transition-opacity duration-700 previewing:opacity-80 dark:bg-black/60" />
    </div>
  );
}
