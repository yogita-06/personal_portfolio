import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-slate-800/70 bg-[#0B101B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge variant="indigo">Development Process</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            A Clear Five-Step Path from Strategy to Production
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Every project follows a structured, transparent timeline so you know
            what is being built, what you receive at each milestone, and how we
            launch safely.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {siteConfig.processSteps.map((step) => (
            <li
              key={step.step}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-widest text-[#22D3EE]">
                    STEP {step.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#6366F1]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {step.summary}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-slate-800/80 bg-[#080B12]/75 p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  Client Deliverable
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {step.deliverable}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
