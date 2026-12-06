"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  faqCategories,
  faqItems,
  type FaqCategoryId,
  type FaqItem,
  type ScoredFaqMatch,
} from "@/config/faq";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import BorderGlow from "@/components/react-bits/BorderGlow";
import GlassSurface from "@/components/react-bits/GlassSurface";
import { KnowledgeAnswerPanel } from "@/components/faq/knowledge-answer-panel";
import {
  CATEGORY_ICONS,
  HighlightedText,
} from "@/components/faq/knowledge-shared";
import {
  useMediaQuery,
  useReducedMotionPreference,
} from "@/hooks/use-viewport-capability";
import { useTheme } from "@/components/providers/theme-provider";
import { cn } from "@/lib/utils";

const SUGGESTED_QUERIES = [
  "appointment bookings",
  "project cost",
  "own source code",
  "WhatsApp & CRM",
];

interface KnowledgeExplorerProps {
  query: string;
  onQueryChange: (next: string) => void;
  activeCategoryId: FaqCategoryId;
  onCategoryChange: (next: FaqCategoryId) => void;
  matches: ScoredFaqMatch[];
  selectedItem: FaqItem | null;
  onSelectItem: (item: FaqItem) => void;
  onConsult: (service?: string) => void;
}

export function KnowledgeExplorer({
  query,
  onQueryChange,
  activeCategoryId,
  onCategoryChange,
  matches,
  selectedItem,
  onSelectItem,
  onConsult,
}: KnowledgeExplorerProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useReducedMotionPreference();
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const cardRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const relatedItems = React.useMemo(() => {
    if (!selectedItem) return [];
    const byId = new Map(faqItems.map((entry) => [entry.id, entry]));
    const resolved = selectedItem.relatedIds
      .map((id) => byId.get(id))
      .filter((entry): entry is FaqItem => Boolean(entry));
    if (resolved.length > 0) return resolved.slice(0, 3);
    return faqItems
      .filter(
        (entry) =>
          entry.id !== selectedItem.id &&
          entry.categoryId === selectedItem.categoryId
      )
      .slice(0, 2);
  }, [selectedItem]);

  const handleCardKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (matches.length === 0) return;
    let targetIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      targetIdx = (idx + 1) % matches.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      targetIdx = (idx - 1 + matches.length) % matches.length;
    } else if (e.key === "Home") {
      targetIdx = 0;
    } else if (e.key === "End") {
      targetIdx = matches.length - 1;
    }

    if (targetIdx !== null) {
      e.preventDefault();
      const targetItem = matches[targetIdx].item;
      onSelectItem(targetItem);
      cardRefs.current[targetItem.id]?.focus();
    }
  };

  return (
    <div className="min-w-0 w-full space-y-5">
      {/* Compact Search & Discovery Command Panel */}
      <GlassSurface
        width="100%"
        height="auto"
        borderRadius={20}
        theme={theme}
        backgroundOpacity={isLight ? 0.28 : 0.14}
        contentClassName="block w-full p-4 sm:p-5"
        className="border border-white/[0.1]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass
              className="h-4 w-4 text-[#67E8F9]"
              aria-hidden="true"
            />
            <span className="font-display text-sm font-semibold text-[#F5F5F7]">
              Find the Right Answer.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-slate-600 dark:border-white/[0.1] dark:bg-[#0A0B12]/70 dark:text-[#A1A1AA]">
              Local FAQ Search
            </span>
            <span
              aria-live="polite"
              className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#5B21B6] dark:text-[#C4B5FD]"
            >
              {matches.length} {matches.length === 1 ? "match" : "matches"}
            </span>
          </div>
        </div>

        {/* Search Field */}
        <div className="relative mt-3.5">
          <label htmlFor="faq-knowledge-search" className="sr-only">
            Search the Knowledge Hub
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="faq-knowledge-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="What would you like to know?"
            aria-controls="knowledge-question-list"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white/95 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30 dark:border-white/[0.12] dark:bg-[#050508]/80 dark:text-[#F5F5F7] dark:placeholder:text-[#A1A1AA]/75"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                onQueryChange("");
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-white/[0.08] hover:text-[#F5F5F7] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Quick Topic Prompts */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
            Try:
          </span>
          {SUGGESTED_QUERIES.map((prompt) => {
            const activePrompt = query.toLowerCase() === prompt.toLowerCase();
            return (
              <button
                key={prompt}
                type="button"
                onClick={() => onQueryChange(activePrompt ? "" : prompt)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                  activePrompt
                    ? "border-[#6D28D9] bg-[#6D28D9] text-white dark:border-[#8B5CF6]/60 dark:bg-[#8B5CF6]/20 dark:text-[#F5F5F7]"
                    : "border-slate-200 bg-slate-100/90 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.08] dark:bg-[#0A0B12]/55 dark:text-[#A1A1AA] dark:hover:border-white/[0.18] dark:hover:text-[#F5F5F7]"
                )}
              >
                {prompt}
              </button>
            );
          })}
        </div>

        {/* Interactive Category Filters with Floating Indicator */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="mt-4 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible md:pb-0"
        >
          {faqCategories.map((cat) => {
            const active = activeCategoryId === cat.id;
            const Icon = CATEGORY_ICONS[cat.id];
            const count =
              cat.id === "all"
                ? faqItems.length
                : faqItems.filter((item) => item.categoryId === cat.id).length;

            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onCategoryChange(cat.id)}
                className={cn(
                  "relative inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "text-[#F5F5F7]"
                    : "text-[#A1A1AA] hover:text-[#F5F5F7]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="knowledge-hub-cat-indicator"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/18 shadow-[0_0_20px_-6px_rgba(139,92,246,0.55)]"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  className={cn(
                    "relative z-[1] h-3.5 w-3.5",
                    active ? "text-[#67E8F9]" : "text-[#A1A1AA]"
                  )}
                  aria-hidden="true"
                />
                <span className="relative z-[1]">{cat.label}</span>
                <span
                  className={cn(
                    "relative z-[1] rounded-md px-1.5 py-0.5 font-mono-tech text-[10px]",
                    active
                      ? "bg-[#6D28D9] text-white"
                      : "bg-white/[0.06] text-[#A1A1AA]"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </GlassSurface>

      {/* Question Cards + Empty State */}
      {matches.length === 0 ? (
        <GlassSurface
          width="100%"
          height="auto"
          borderRadius={20}
          theme={theme}
          backgroundOpacity={isLight ? 0.28 : 0.14}
          contentClassName="flex flex-col items-center justify-center p-8 text-center"
          className="border border-white/[0.1]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#67E8F9]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 max-w-md font-display text-lg font-semibold text-[#F5F5F7]">
            Couldn&apos;t find your answer? Let&apos;s talk about your business
            requirements.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onConsult()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5B21B6] cursor-pointer"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                onQueryChange("");
                onCategoryChange("all");
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#11121B]/80 px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/50 cursor-pointer"
            >
              Show All Questions
            </button>
          </div>
        </GlassSurface>
      ) : (
        <>
          {/* Staggered Interactive Question Cards Grid */}
          <div className="relative">
            <div
              id="knowledge-question-list"
              role="listbox"
              aria-label="Knowledge Hub Questions"
              className={cn(
                "grid gap-3 md:grid-cols-2",
                matches.length > 6 &&
                  "md:max-h-[380px] md:overflow-y-auto md:pr-1.5"
              )}
            >
              {matches.map(({ item, matchedTerms }, idx) => {
                const isSelected = selectedItem?.id === item.id;
                const CategoryIcon = CATEGORY_ICONS[item.categoryId];

                return (
                  <motion.div
                    key={item.id}
                    initial={
                      reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.24,
                      delay: reducedMotion ? 0 : Math.min(idx * 0.025, 0.18),
                    }}
                    className="space-y-3"
                  >
                    <BorderGlow
                      active={isSelected}
                      animated={false}
                      borderRadius={18}
                      edgeSensitivity={24}
                      glowRadius={isSelected ? 22 : 12}
                      glowIntensity={isSelected ? 0.52 : 0}
                      coneSpread={28}
                      fillOpacity={isSelected ? 0.22 : 0}
                      glowColor="262 82 72"
                      colors={["#8B5CF6", "#67E8F9", "#6366F1"]}
                      backgroundColor={isLight ? "#ffffff" : "#11121B"}
                      className={cn(
                        "transition-transform duration-200",
                        !isMobile &&
                          !reducedMotion &&
                          "hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(139,92,246,0.4)]"
                      )}
                    >
                      <SpotlightCard
                        theme={theme}
                        spotlightColor={
                          isLight
                            ? "rgba(109, 40, 217, 0.14)"
                            : "rgba(139, 92, 246, 0.22)"
                        }
                        spotlightSize={isMobile ? 0 : 210}
                        intensity={isMobile ? 0 : 0.18}
                        borderGlow={isSelected ? 0 : 0.35}
                        className={cn(
                          "group rounded-[17px] border p-4 transition-colors",
                          isSelected
                            ? "border-[#8B5CF6]/55"
                            : "border-white/[0.08] hover:border-white/[0.18]"
                        )}
                      >
                        <button
                          ref={(el) => {
                            cardRefs.current[item.id] = el;
                          }}
                          id={`faq-card-${item.id}`}
                          role="option"
                          type="button"
                          aria-selected={isSelected}
                          aria-controls={`knowledge-answer-${item.id}`}
                          onClick={() => onSelectItem(item)}
                          onKeyDown={(e) => handleCardKeyDown(e, idx)}
                          className="flex w-full items-start justify-between gap-3 text-left focus:outline-none cursor-pointer"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "font-mono-tech text-[11px] font-semibold transition-colors",
                                  isSelected
                                    ? "text-[#67E8F9]"
                                    : "text-[#A1A1AA]/70 group-hover:text-[#A1A1AA]"
                                )}
                              >
                                {item.index}
                              </span>
                              <CategoryIcon
                                className={cn(
                                  "h-3.5 w-3.5 shrink-0 transition-colors",
                                  isSelected
                                    ? "text-[#8B5CF6]"
                                    : "text-[#A1A1AA]"
                                )}
                                aria-hidden="true"
                              />
                              <span className="truncate font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                                {item.categoryLabel}
                              </span>
                            </div>

                            <p
                              className={cn(
                                "mt-2 text-sm font-semibold leading-snug transition-colors",
                                isSelected
                                  ? "text-[#F5F5F7]"
                                  : "text-[#F5F5F7]/90 group-hover:text-[#F5F5F7]"
                              )}
                            >
                              <HighlightedText
                                text={item.question}
                                terms={matchedTerms}
                              />
                            </p>
                          </div>

                          <span
                            className={cn(
                              "mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200",
                              isSelected
                                ? "border-[#8B5CF6]/55 bg-[#8B5CF6]/20 text-[#67E8F9]"
                                : "border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] group-hover:translate-x-0.5 group-hover:border-[#8B5CF6]/40 group-hover:text-[#F5F5F7]"
                            )}
                            aria-hidden="true"
                          >
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </SpotlightCard>
                    </BorderGlow>

                    {/* Mobile Experience: display selected answer directly beneath its question */}
                    {isSelected && (
                      <div className="md:hidden">
                        <KnowledgeAnswerPanel
                          compact
                          item={item}
                          relatedItems={relatedItems}
                          onSelectRelated={onSelectItem}
                          onConsult={(service) => onConsult(service)}
                        />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Desktop & Tablet Dedicated Glass Answer Experience */}
          {selectedItem && (
            <div className="hidden md:block">
              <KnowledgeAnswerPanel
                item={selectedItem}
                relatedItems={relatedItems}
                onSelectRelated={onSelectItem}
                onConsult={(service) => onConsult(service)}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
