"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { FaqItem } from "@/config/faq";
import GlassSurface from "@/components/react-bits/GlassSurface";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import { CATEGORY_ICONS } from "@/components/faq/knowledge-shared";
import { useReducedMotionPreference } from "@/hooks/use-viewport-capability";
import { useTheme } from "@/components/providers/theme-provider";

interface KnowledgeAnswerPanelProps {
  item: FaqItem;
  relatedItems: FaqItem[];
  onSelectRelated: (item: FaqItem) => void;
  onConsult: (service: string) => void;
  compact?: boolean;
}

export function KnowledgeAnswerPanel({
  item,
  relatedItems,
  onSelectRelated,
  onConsult,
  compact = false,
}: KnowledgeAnswerPanelProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const reducedMotion = useReducedMotionPreference();
  const CategoryIcon = CATEGORY_ICONS[item.categoryId];

  const transitionDuration = reducedMotion ? 0 : 0.3;

  return (
    <GlassSurface
      width="100%"
      height="auto"
      borderRadius={compact ? 18 : 22}
      theme={theme}
      backgroundOpacity={isLight ? 0.28 : 0.16}
      contentClassName="block w-full p-5 sm:p-7"
      className="border border-white/[0.1] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]"
    >
      <div
        id={`knowledge-answer-${item.id}`}
        role="region"
        aria-live="polite"
        aria-labelledby={`faq-card-${item.id}`}
        className={compact ? "" : "min-h-[275px] flex flex-col justify-between"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id}
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 10, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -6, filter: "blur(3px)" }
            }
            transition={{
              duration: transitionDuration,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Top metadata row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3 py-1">
                <CategoryIcon
                  className="h-3.5 w-3.5 text-[#67E8F9]"
                  aria-hidden="true"
                />
                <span className="font-mono-tech text-[11px] font-medium text-[#5B21B6] dark:text-[#C4B5FD]">
                  {item.categoryLabel}
                </span>
              </div>
              <span className="font-mono-tech text-xs text-[#A1A1AA]">
                Brief #{item.index}
              </span>
            </div>

            {/* Question heading + Answer body wrapped in AnimatedContent */}
            <AnimatedContent
              trigger="mount"
              distance={10}
              duration={reducedMotion ? 0 : 0.32}
              blur={reducedMotion ? 0 : 3}
              initialOpacity={0}
              className="mt-4"
            >
              <h3 className="font-display text-lg font-bold tracking-tight text-[#F5F5F7] sm:text-xl">
                {item.question}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                {item.answer}
              </p>

              {/* Key Business Outcomes */}
              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {item.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 py-2.5 text-xs leading-snug text-slate-800 dark:border-white/[0.08] dark:bg-[#0A0B12]/65 dark:text-[#F5F5F7]/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#67E8F9]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </AnimatedContent>
          </motion.div>
        </AnimatePresence>

        {/* Bottom row: Related Questions + Contextual Consultation CTA */}
        <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
          {relatedItems.length > 0 && (
            <div className="min-w-0 flex-1">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                Related Questions
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {relatedItems.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectRelated(rel)}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1.5 text-left text-[11px] font-medium text-slate-700 transition-colors hover:border-[#8B5CF6]/50 hover:text-slate-950 dark:border-white/[0.08] dark:bg-[#0A0B12]/60 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7] cursor-pointer"
                  >
                    <Sparkles
                      className="h-3 w-3 shrink-0 text-[#8B5CF6]"
                      aria-hidden="true"
                    />
                    <span className="truncate max-w-[230px] sm:max-w-[210px]">
                      {rel.question}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => onConsult(item.ctaService)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6] cursor-pointer"
          >
            <span>{item.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </GlassSurface>
  );
}
