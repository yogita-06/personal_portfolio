"use client";

import {
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import ScrollStack, {
  ScrollStackItem,
} from "@/components/react-bits/ScrollStack";
import {
  useMediaQuery,
  useReducedMotionPreference,
} from "@/hooks/use-viewport-capability";

const STEP_ICONS = [Compass, Layers, Cpu, ShieldCheck, Rocket];

function ProcessCardBody({
  step,
  index,
}: {
  step: (typeof siteConfig.processSteps)[number];
  index: number;
}) {
  const Icon = STEP_ICONS[index % STEP_ICONS.length];

  return (
    <div className="grid h-full items-center gap-6 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200 bg-violet-100 text-[#0E7490] dark:border-[#8B5CF6]/45 dark:bg-[#6D28D9]/25 dark:text-[#67E8F9]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0E7490] dark:text-[#67E8F9]">
            Step {step.step} &mdash; {step.title}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-[#F5F5F7] sm:text-3xl">
          {step.title}
        </h3>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-[#A1A1AA] sm:text-base">
          {step.summary}
        </p>

        <div className="mt-5 inline-flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/[0.08] dark:bg-[#050508]/85">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490] dark:text-[#67E8F9]"
            aria-hidden="true"
          />
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6D28D9] dark:text-[#8B5CF6]">
              Client Deliverable
            </span>
            <p className="mt-0.5 text-xs text-slate-800 dark:text-[#F5F5F7]/90">
              {step.deliverable}
            </p>
          </div>
        </div>
      </div>

      {/* Large Architectural Step Numeral & Subtle Visual */}
      <div className="hidden items-center justify-end lg:col-span-4 lg:flex">
        <div className="relative flex h-44 w-44 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/90 dark:border-white/[0.08] dark:bg-[#050508]/90">
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full border border-dashed border-[#8B5CF6]/30"
          />
          <span className="font-display text-6xl font-bold tracking-tighter text-slate-300 dark:text-white/15">
            {step.step}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProcessSection() {
  const isCompact = useMediaQuery("(max-width: 1023px)");
  const reducedMotion = useReducedMotionPreference();

  return (
    <section
      id="process"
      className="border-b border-white/[0.08] bg-[#0A0B12] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <Badge variant="indigo">Delivery Process</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
            Five Structured Stages from Discovery to Scale
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Clear milestones, documented architecture, and iterative validation
            at every step—so you always know what is being built and delivered.
          </p>
        </div>

        {!isCompact && !reducedMotion ? (
          <div className="mt-10">
            <ScrollStack
              useWindowScroll
              itemDistance={48}
              itemStackDistance={22}
              stackPosition="14%"
              itemScale={0.035}
              baseScale={0.88}
              dimAmount={0.18}
              holdDistance={140}
            >
              {siteConfig.processSteps.map((step, idx) => (
                <ScrollStackItem
                  key={step.step}
                  itemClassName="min-h-[260px]"
                >
                  <ProcessCardBody step={step} index={idx} />
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        ) : (
          /* Clean Accessible Vertical Timeline on Mobile & Reduced Motion */
          <ol className="mt-10 space-y-5 border-l border-[#8B5CF6]/35 pl-5">
            {siteConfig.processSteps.map((step, idx) => (
              <li
                key={step.step}
                className="glass-panel relative rounded-2xl p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-[#0E7490] bg-white dark:border-[#67E8F9] dark:bg-[#050508]"
                />
                <ProcessCardBody step={step} index={idx} />
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
