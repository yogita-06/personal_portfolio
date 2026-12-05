"use client";

import * as React from "react";
import Link from "next/link";
import {
  Wrench,
  Stethoscope,
  Building2,
  ShoppingCart,
  Sparkles,
  Truck,
  Briefcase,
  GraduationCap,
  AlertCircle,
  Cpu,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import {
  industrySolutions,
  type IndustrySolution,
} from "@/config/industries";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const industryIcons = {
  Wrench,
  Stethoscope,
  Building2,
  ShoppingCart,
  Sparkles,
  Truck,
  Briefcase,
  GraduationCap,
} satisfies Record<
  IndustrySolution["iconName"],
  React.ComponentType<{ className?: string }>
>;

interface IndustriesSectionProps {
  onSelectIndustry?: (packageLabel: string) => void;
}

export function IndustriesSection({ onSelectIndustry }: IndustriesSectionProps) {
  const [selectedId, setSelectedId] = React.useState(industrySolutions[0].id);
  const activeIndustry =
    industrySolutions.find((i) => i.id === selectedId) ?? industrySolutions[0];
  const ActiveIcon = industryIcons[activeIndustry.iconName];

  return (
    <section
      id="solutions"
      className="border-b border-slate-800/70 bg-[#0B101B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Badge variant="cyan">Industry Solutions</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Intelligent Solutions Built for Your Industry
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Select an industry below to explore common operational bottlenecks,
              tailored AI architectures, and practical workflow improvements.
            </p>
          </div>
          <p className="text-xs text-slate-400 lg:max-w-xs lg:text-right">
            Outcomes depend on your team&apos;s workflows, response processes, and
            implementation scope.
          </p>
        </div>

        {/* Industry Selector Tabs */}
        <div
          role="tablist"
          aria-label="Industries"
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8"
        >
          {industrySolutions.map((industry) => {
            const Icon = industryIcons[industry.iconName];
            const isSelected = industry.id === selectedId;
            return (
              <button
                key={industry.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedId(industry.id)}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                  isSelected
                    ? "border-[#6366F1] bg-[#6366F1]/15 text-white shadow-[0_0_24px_-10px_rgba(99,102,241,0.75)]"
                    : "border-slate-800/90 bg-[#111827]/60 text-[#94A3B8] hover:border-slate-700 hover:text-[#F8FAFC]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    isSelected ? "text-[#22D3EE]" : "text-slate-400"
                  )}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold leading-snug">
                  {industry.shortName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Spotlight */}
        <div
          role="tabpanel"
          aria-label={activeIndustry.name}
          className="glass-panel mt-6 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE]">
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  {activeIndustry.name}
                </h3>
                <p className="text-sm text-[#94A3B8]">
                  {activeIndustry.examples}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-slate-700/80 bg-[#080B12] px-3 py-1 text-xs font-medium text-slate-300">
                Typical fit: {activeIndustry.recommendedPackage}
              </span>
              <Link
                href="/#contact"
                onClick={() => onSelectIndustry?.("AI Automation & AI Agents")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4338CA]"
              >
                Discuss {activeIndustry.shortName} Solution
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-800/80 bg-[#080B12]/70 p-5">
              <div className="flex items-center gap-2 text-amber-300">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider">
                  Common Business Challenges
                </h4>
              </div>
              <ul className="mt-4 space-y-3">
                {activeIndustry.challenges.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#6366F1]/25 bg-[#6366F1]/[0.06] p-5">
              <div className="flex items-center gap-2 text-indigo-300">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider">
                  Proposed AI Solutions
                </h4>
              </div>
              <ul className="mt-4 space-y-3">
                {activeIndustry.aiSolutions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366F1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#22D3EE]/25 bg-[#22D3EE]/[0.04] p-5">
              <div className="flex items-center gap-2 text-[#22D3EE]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider">
                  Potential Business Benefits
                </h4>
              </div>
              <ul className="mt-4 space-y-3">
                {activeIndustry.potentialBenefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
