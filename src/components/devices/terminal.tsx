import { terminalLines } from "@/content/site";

const tone = {
  cmd: "text-[#f1ebe0]",
  out: "text-white/50",
  ok: "text-[#94c9a6]",
  warn: "text-[#e8b46d]",
} as const;

export function Terminal() {
  return (
    <div dir="ltr" className="w-[86%] overflow-hidden rounded-2xl bg-[#0a1314] text-start ring-1 ring-white/10 shadow-lifted">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#e0765a]" />
        <span className="size-2.5 rounded-full bg-[#d9b25b]" />
        <span className="size-2.5 rounded-full bg-[#6fa58a]" />
        <span className="mx-auto pe-10 font-mono text-[11px] text-white/35">nodejs-lab — zsh</span>
      </div>
      <pre className="overflow-hidden p-5 font-mono text-[11px] leading-[1.85] sm:text-[12px]">
        {terminalLines.map((line, i) => (
          <div key={i} className={`truncate ${tone[line.kind]} ${line.kind === "cmd" && i > 0 ? "mt-2" : ""}`}>
            {line.kind === "cmd" ? <span className="me-2 text-[#dc8e66]">$</span> : null}
            {line.text}
          </div>
        ))}
        <div className="mt-2 text-[#f1ebe0]">
          <span className="me-2 text-[#dc8e66]">$</span>
          <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-white/70 motion-safe:animate-pulse" />
        </div>
      </pre>
    </div>
  );
}
