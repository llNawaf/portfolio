export const container = "mx-auto w-full max-w-[76rem] px-6 md:px-10";

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-300 ease-out-soft active:scale-[0.98]";

export const buttonPrimary = `${buttonBase} bg-ink px-6 py-3.5 text-bg hover:bg-accent`;

export const buttonSecondary = `${buttonBase} border border-line-strong px-6 py-3.5 text-ink hover:border-ink hover:bg-surface`;

export const chip =
  "inline-flex items-center rounded-full border border-line bg-bg px-3.5 py-1.5 text-[13.5px] text-ink-soft transition-[border-color,color,transform,background-color] duration-300 ease-out-soft";
