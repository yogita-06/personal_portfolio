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
      className="border-b border-slate-800/70 bg-[#080B12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Badge variant="indigo">Service Packages</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Transparent Starting Packages Tailored to Business Stage
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Clear entry points for international clients. Final investment
              depends on your exact workflow scope, integrations, and custom
              requirements.
            </p>
          </div>
          <p className="text-xs text-slate-400">
            {pricingConfig.currencyNote}
          </p>
        </div>

        {/* 3 Core Packages */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingConfig.packages.map((pkg) => (
            <div
              key={pkg.id}
              className={cn(
                "glass-panel flex flex-col justify-between rounded-2xl p-7",
                pkg.highlighted
                  ? "border-[#6366F1]/60 shadow-[0_0_40px_-14px_rgba(99,102,241,0.5)]"
                  : ""
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    {pkg.name}
                  </h3>
                  {pkg.badge && <Badge variant="cyan">{pkg.badge}</Badge>}
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-xs uppercase tracking-wider text-slate-400">
                    Starting at
                  </span>
                  <span className="font-display text-4xl font-bold text-white">
                    {pkg.startingPrice}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {pkg.description}
                </p>

                <p className="mt-3 rounded-lg border border-slate-800/80 bg-[#080B12]/70 px-3 py-2 text-xs text-slate-300">
                  <span className="font-semibold text-indigo-300">Ideal for: </span>
                  {pkg.idealFor}
                </p>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-slate-800/80 pt-5">
                <a
                  href="#contact"
                  onClick={() => onSelectQuote?.(pkg.preselectedService)}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all",
                    pkg.highlighted
                      ? "bg-[#4F46E5] text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.75)] hover:bg-[#4338CA]"
                      : "border border-slate-700 bg-[#111827] text-white hover:border-[#6366F1]"
                  )}
                >
                  {pkg.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-2.5 text-center text-[11px] text-slate-400">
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
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#111827]/70 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-[#6366F1]/50 hover:text-white cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            {showRates
              ? "Hide Detailed Service Starting Rates"
              : "View Detailed Service Starting Rates"}
          </button>

          {showRates && (
            <div className="glass-panel mt-4 overflow-hidden rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-[#0B101B] text-xs uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-6 py-3.5">Service</th>
                      <th className="px-6 py-3.5">Starting Price</th>
                      <th className="px-6 py-3.5">Typical Scope Baseline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {pricingConfig.serviceStartingRates.map((row) => (
                      <tr key={row.service} className="hover:bg-slate-900/40">
                        <td className="px-6 py-3.5 font-medium text-[#F8FAFC]">
                          {row.service}
                        </td>
                        <td className="px-6 py-3.5 font-mono text-xs font-semibold text-[#22D3EE]">
                          {row.startingPrice}
                        </td>
                        <td className="px-6 py-3.5 text-xs text-[#94A3B8]">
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

        {/* Section 15: Dedicated Free AI Automation Consultation Banner */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-[#6366F1]/40 bg-gradient-to-br from-[#111827] via-[#0E1426] to-[#080B12] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#6366F1]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#22D3EE]/10 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Free Initial Automation Audit
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Discover What Your Business Could Automate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
                Book a free initial business automation consultation to walk
                through your existing workflows, identify repetitive manual
                tasks, and map out practical AI or software opportunities—with
                zero obligation.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#contact"
                onClick={() => onSelectQuote?.("AI Automation & AI Agents")}
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-[#4F46E5] px-7 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(99,102,241,0.85)] transition-all hover:bg-[#4338CA] hover:shadow-[0_0_36px_-4px_rgba(99,102,241,0.95)]"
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
