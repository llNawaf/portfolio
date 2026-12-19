import { pipelineStages } from "@/content/site";

/** The stages and job names from the project's .gitlab-ci.yml. No run status is shown. */
export function PipelineCard() {
  return (
    <div dir="ltr" className="rounded-2xl border border-line bg-surface/95 p-4 text-start shadow-lifted backdrop-blur-md">
      <p className="font-mono text-[10.5px] text-ink-faint">.gitlab-ci.yml</p>
      <ol className="mt-3 space-y-2">
        {pipelineStages.map((stage) => (
          <li key={stage.stage} className="grid grid-cols-[3.4rem_1fr] items-start gap-2">
            <span className="pt-1 font-mono text-[10px] uppercase tracking-wider text-accent">{stage.stage}</span>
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
