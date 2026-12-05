"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { coreServices } from "@/config/services";
import { Badge } from "@/components/ui/badge";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import { ServiceMiniatureVisual } from "@/components/sections/service-visuals";
import { useTheme } from "@/components/providers/theme-provider";

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

// Asymmetric editorial 12-column spans for the 8 services
const BENTO_SPANS = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-12",
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { theme } = useTheme();
  return (
    <section
      id="services"
      className="relative border-b border-white/[0.08] bg-[#050508] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <AnimatedContent distance={32} duration={0.7} threshold={0.1}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <Badge variant="indigo">Services Bento</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl">
                Powerful Technology. Practical Business Results.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                Eight specialized engineering capabilities—each designed around
                speed, reliability, and clear commercial value for growing teams.
              </p>
            </div>
            <p className="font-mono-tech text-xs text-[#A1A1AA]">
              Configurable starting baselines &bull; Custom scoped
            </p>
          </div>
        </AnimatedContent>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {coreServices.map((service, idx) => {
            const colSpan = BENTO_SPANS[idx] ?? "lg:col-span-4";
            const isWideLast = idx === 7;

            return (
              <div key={service.id} className={colSpan}>
                <SpotlightCard
                  theme={theme}
                  spotlightColor={idx % 2 === 0 ? "#8B5CF6" : "#0891B2"}
                  intensity={theme === "light" ? 0.12 : 0.14}
                  spotlightSize={290}
                  borderGlow={0.75}
                  className="h-full rounded-2xl !p-6"
                >
                  <div
                    className={`flex h-full flex-col justify-between gap-5 ${
                      isWideLast ? "lg:flex-row lg:items-center lg:gap-8" : ""
                    }`}
                  >
                    <div className={isWideLast ? "lg:w-5/12" : ""}>
                      <ServiceMiniatureVisual serviceId={service.id} />
                    </div>

                    <div className={`flex flex-1 flex-col justify-between ${isWideLast ? "lg:w-7/12" : ""}`}>
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-xl font-bold text-[#F5F5F7]">
                            {service.title}
                          </h3>
                          <span className="rounded-full border border-white/[0.1] bg-[#050508]/90 px-3 py-1 font-mono-tech text-xs font-medium text-[#67E8F9]">
                            {service.startingPrice}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                          {service.benefit}
                        </p>

                        <ul
                          className={`mt-4 grid gap-2 ${
                            isWideLast ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
                          }`}
                        >
                          {service.capabilities.slice(0, isWideLast ? 5 : 4).map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2 text-xs text-[#F5F5F7]/85"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#67E8F9]"
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-4">
                        <a
                          href="#contact"
                          onClick={() => onSelectService?.(service.title)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6]"
                        >
                          Discuss This Solution
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#67E8F9]"
                        >
                          View service details
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
