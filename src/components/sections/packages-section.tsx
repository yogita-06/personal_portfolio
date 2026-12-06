"use client";

import * as React from "react";
import { ArrowRight, Check, Sparkles, SlidersHorizontal } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PackagesSectionProps {
  onSelectQuote?: (serviceName: string) => void;
}

export function PackagesSection({ onSelectQuote }: PackagesSectionProps) {
  const [showRates, setShowRates] = React.useState(false);

  return (
    <section
      id="packages"
      className="border-b border-white/[0.08] bg-[#050508] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Badge variant="indigo">Service Packages</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
              Transparent Starting Packages Tailored to Business Stage
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Clear entry points for international clients. Final investment
              depends on your exact workflow scope, integrations, and custom
              requirements.
            </p>
          </div>
          <p className="font-mono-tech text-xs text-[#A1A1AA]">
            {pricingConfig.currencyNote}
          </p>
        </div>

        {/* 3 Core Packages */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingConfig.packages.map((pkg) => (
            <div
              key={pkg.id}
              className={cn(
                "glass-panel flex flex-col justify-between rounded-3xl p-7",
                pkg.highlighted
                  ? "border-[#8B5CF6]/55 shadow-[0_0_48px_-16px_rgba(139,92,246,0.5)]"
                  : ""
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#F5F5F7]">
                    {pkg.name}
                  </h3>
                  {pkg.badge && <Badge variant="cyan">{pkg.badge}</Badge>}
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA]">
                    Starting at
                  </span>
                  <span className="font-display text-4xl font-bold text-slate-950 dark:text-white">
                    {pkg.startingPrice}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                  {pkg.description}
                </p>

                <p className="mt-3 rounded-xl border border-white/[0.08] bg-[#050508]/80 px-3.5 py-2.5 text-xs text-[#F5F5F7]/85">
                  <span className="font-semibold text-violet-300">Ideal for: </span>
                  {pkg.idealFor}
                </p>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#F5F5F7]/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#67E8F9]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-5">
                <a
                  href="#contact"
                  onClick={() => onSelectQuote?.(pkg.preselectedService)}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all",
                    pkg.highlighted
                      ? "bg-[#6D28D9] text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.75)] hover:bg-[#5B21B6]"
                      : "border border-slate-200 bg-slate-100 text-slate-900 hover:border-[#8B5CF6] dark:border-white/[0.12] dark:bg-[#0A0B12] dark:text-white"
                  )}
                >
                  {pkg.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-2.5 text-center font-mono-tech text-[11px] text-[#A1A1AA]">
                  Pricing depends on final project scope
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Toggleable Individual Service Baseline Guide */}
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowRates((prev) => !prev)}
            aria-expanded={showRates}
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#11121B] px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/50 cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#67E8F9]" aria-hidden="true" />
            {showRates
              ? "Hide Detailed Service Starting Rates"
              : "View Detailed Service Starting Rates"}
          </button>

          {showRates && (
            <div className="glass-panel mt-4 overflow-hidden rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/[0.08] bg-[#0A0B12] font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA]">
                    <tr>
                      <th className="px-6 py-3.5">Service</th>
                      <th className="px-6 py-3.5">Starting Price</th>
                      <th className="px-6 py-3.5">Typical Scope Baseline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {pricingConfig.serviceStartingRates.map((row) => (
                      <tr key={row.service} className="hover:bg-white/[0.02]">
                        <td className="px-6 py-3.5 font-medium text-[#F5F5F7]">
                          {row.service}
                        </td>
                        <td className="px-6 py-3.5 font-mono-tech text-xs font-semibold text-[#67E8F9]">
                          {row.startingPrice}
                        </td>
                        <td className="px-6 py-3.5 text-xs text-[#A1A1AA]">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Free AI Automation Consultation Banner */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#11121B] via-[#0E0F1D] to-[#050508] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#67E8F9]/10 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#67E8F9]/35 bg-[#67E8F9]/10 px-3 py-1 font-mono-tech text-xs font-semibold text-[#67E8F9]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Free Initial Automation Audit
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
                Discover What Your Business Could Automate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                Book a free initial business automation consultation to walk
                through your existing workflows, identify repetitive manual
                tasks, and map out practical AI or software opportunities—with
                zero obligation.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#contact"
                onClick={() => onSelectQuote?.("Free AI Automation Audit")}
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-[#6D28D9] px-7 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(139,92,246,0.85)] transition-all hover:bg-[#5B21B6]"
              >
                Request a Free AI Automation Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
