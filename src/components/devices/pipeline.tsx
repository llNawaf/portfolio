import { hmsContainers, pipelineStages } from "@/content/site";

/** The stages and job names from the project's .gitlab-ci.yml. No run status is shown: the pipeline has not run yet. */
export function PipelineCard() {
  return (
    <div dir="ltr" className="rounded-2xl border border-line bg-surface/95 p-4 text-start shadow-lifted backdrop-blur-md">
      <p className="font-mono text-[10.5px] text-ink-faint">.gitlab-ci.yml</p>
      <ol className="mt-3 space-y-2">
        {pipelineStages.map((stage) => (
          <li key={stage.stage} className="grid grid-cols-[3.4rem_1fr] items-start gap-2">
            <span className="pt-1 font-mono text-[10px] uppercase tracking-wider text-accent-text">{stage.stage}</span>
            <span className="flex flex-wrap gap-1">
              {stage.jobs.map((job) => (
                <span key={job} className="rounded-md border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-ink-soft">
                  {job}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** `docker compose ps` from the local run the recording was made on. */
export function ContainersCard() {
  return (
    <div dir="ltr" className="rounded-2xl bg-[#0a1314]/95 p-3.5 text-start shadow-lifted ring-1 ring-white/10 backdrop-blur-md">
      <p className="font-mono text-[10px] text-white/60">
        <span className="text-[#dc8e66]">$</span> docker compose ps
      </p>
      <ul className="mt-2 space-y-1">
        {hmsContainers.map((c) => (
          <li key={c.service} className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 rounded-full bg-[#94c9a6] opacity-0 previewing:opacity-60 previewing:motion-safe:animate-ping [animation-duration:2.4s]" />
              <span className="relative size-1.5 rounded-full bg-[#94c9a6]" />
            </span>
            <span className="w-10 text-[#f1ebe0]">{c.service}</span>
            <span className="text-white/50">{c.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
