import { sampleEvents } from "@/content/site";

export function EventsPanel({ illustration }: { illustration: string }) {
  return (
    <div dir="ltr" className="w-[88%] overflow-hidden rounded-2xl bg-[#0a1314] text-start ring-1 ring-white/10 shadow-lifted">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
        <span className="font-mono text-[11px] text-white/40">cloudtrail · events</span>
        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10.5px] text-white/45">{illustration}</span>
      </div>
      <div className="p-3 font-mono text-[10.5px] sm:text-[11.5px]">
        <div className="grid grid-cols-[6.4rem_minmax(0,1fr)_4.2rem] gap-3 px-3 pb-2 text-white/30 sm:grid-cols-[7rem_8.6rem_minmax(0,1fr)_4.2rem]">
          <span>eventName</span>
          <span>eventSource</span>
          <span className="hidden truncate sm:block">userIdentity.type</span>
          <span className="text-end">label</span>
        </div>
        {sampleEvents.map((e, i) => (
          <div
            key={i}
            className="grid grid-cols-[6.4rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-3 py-2.5 text-white/75 transition-colors duration-500 odd:bg-white/[0.025] group-hover:even:bg-white/[0.02] sm:grid-cols-[7rem_8.6rem_minmax(0,1fr)_4.2rem]"
          >
            <span className="truncate text-[#f1ebe0]">{e.event}</span>
            <span className="truncate text-white/50">{e.source}.amazonaws.com</span>
            <span className="hidden truncate text-white/50 sm:block">{e.identity}</span>
            <span className="text-end">
              <span
                className={`inline-block rounded-full px-2 py-0.5 text-[10px] ${
                  e.label === "attack" ? "bg-[#dc8e66]/15 text-[#e7a17c]" : "bg-[#8fb3b0]/12 text-[#a9c9c6]"
                }`}
              >
                {e.label}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
