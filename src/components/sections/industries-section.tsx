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
      className="border-b border-white/[0.08] bg-[#050508] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Badge variant="cyan">Industry Solutions</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Intelligent Solutions Built for Your Industry
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Select a vertical below to explore common operational bottlenecks,
              tailored AI architectures, and practical workflow improvements.
            </p>
          </div>
          <p className="font-mono-tech text-xs text-[#A1A1AA] lg:max-w-xs lg:text-right">
            Outcomes depend on existing operations and implementation scope.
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
                    ? "border-[#6D28D9] bg-[#6D28D9] text-white shadow-[0_0_24px_-10px_rgba(109,40,217,0.45)] dark:border-[#8B5CF6] dark:bg-[#6D28D9]/25 dark:text-white dark:shadow-[0_0_24px_-10px_rgba(139,92,246,0.7)]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.08] dark:bg-[#11121B]/70 dark:text-[#A1A1AA] dark:hover:border-white/20 dark:hover:text-[#F5F5F7]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    isSelected ? "text-[#67E8F9]" : "text-[#A1A1AA]"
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

        {/* Selected Industry Calm Architectural Panel */}
        <div
          role="tabpanel"
          aria-label={activeIndustry.name}
          className="glass-panel mt-6 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#67E8F9]/35 bg-[#67E8F9]/10 text-[#67E8F9]">
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F5F5F7]">
                  {activeIndustry.name}
                </h3>
                <p className="text-sm text-[#A1A1AA]">
                  {activeIndustry.examples}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/[0.1] bg-[#050508] px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[#A1A1AA]">
                Typical fit: {activeIndustry.recommendedPackage}
              </span>
              <Link
                href="/#contact"
                onClick={() => onSelectIndustry?.("AI Automation & AI Agents")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
              >
                Discuss {activeIndustry.shortName} Solution
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#050508]/80 p-5">
              <div className="flex items-center gap-2 text-amber-300">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Common Business Challenges
                </h4>
              </div>
              <ul className="mt-4 space-y-3">
                {activeIndustry.challenges.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.05] p-5">
              <div className="flex items-center gap-2 text-violet-300">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Proposed AI Solutions
                </h4>
              </div>
              <ul className="mt-4 space-y-3">
                {activeIndustry.aiSolutions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F5F7]/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#67E8F9]/25 bg-[#67E8F9]/[0.04] p-5">
              <div className="flex items-center gap-2 text-[#67E8F9]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Potential Business Benefits
                </h4>
              </div>
              <ul className="mt-4 space-y-3">
                {activeIndustry.potentialBenefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F5F7]/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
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
