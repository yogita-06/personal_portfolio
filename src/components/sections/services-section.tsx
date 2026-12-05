"use client";

import Link from "next/link";
import {
  Bot,
  MessageSquareCode,
  PhoneCall,
  Globe,
  ShoppingBag,
  Workflow,
  LayoutDashboard,
  FileSearch,
  ArrowRight,
  Check,
} from "lucide-react";
import { coreServices, type ServiceItem } from "@/config/services";
import { Badge } from "@/components/ui/badge";

const iconMap = {
  Bot,
  MessageSquareCode,
  PhoneCall,
  Globe,
  ShoppingBag,
  Workflow,
  LayoutDashboard,
  FileSearch,
} satisfies Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>>;

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-slate-800/70 bg-[#080B12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge variant="indigo">Services &amp; Capabilities</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            End-to-End AI Automation &amp; Custom Software Engineering
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Practical, conversion-focused systems engineered to eliminate manual
            bottlenecks, capture inbound opportunities, and scale cleanly with your
            business.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {coreServices.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <article
                key={service.id}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#6366F1]/35 bg-[#6366F1]/12 text-[#22D3EE]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-slate-700/80 bg-[#080B12]/80 px-2.5 py-1 text-xs font-medium text-slate-300">
                      {service.startingPrice}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[#F8FAFC]">
                    {service.title}
                  </h3>

                  <ul className="mt-4 space-y-2">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-sm text-[#94A3B8]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-xl border border-slate-800/80 bg-[#080B12]/70 p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                      Business Benefit
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {service.benefit}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2 border-t border-slate-800/70 pt-4">
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(service.title)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#6366F1]/15 px-3.5 py-2.5 text-sm font-medium text-indigo-200 transition-colors hover:bg-[#4F46E5] hover:text-white"
                  >
                    Discuss This Solution
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-1 py-1 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
                  >
                    Explore service page
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
