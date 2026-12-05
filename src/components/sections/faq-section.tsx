"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-slate-800/70 bg-[#0B101B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Badge variant="cyan">Frequently Asked Questions</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Clear Answers Before We Start
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
            Everything you need to know about timelines, pricing, software
            integrations, and working together internationally.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={faq.question}
                className="glass-panel overflow-hidden rounded-2xl transition-colors"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#F8FAFC] transition-colors hover:text-[#22D3EE] cursor-pointer"
                  >
                    <span className="font-display">{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#94A3B8] transition-transform duration-200",
                        isOpen && "rotate-180 text-[#22D3EE]"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-slate-800/70 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#94A3B8]"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
